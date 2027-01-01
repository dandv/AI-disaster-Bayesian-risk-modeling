import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Test the actual self-contained browser calculator, not a parallel implementation.
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const source = html.split('<script>')[1].split('function tableCell')[0];
const model = runInNewContext(source + '\n({ defaults, updates, oddsScale, trajectoryRisk, risk, proposalCases });', { structuredClone });
const central = model.defaults.central;
function close(actual, expected) {
   assert.ok(Math.abs(actual - expected) < 1e-12, `${actual} != ${expected}`);
}
function forecasts(scenario, lr = 1) {
   const weight = model.oddsScale(model.updates(scenario).at(-1).probability, lr);
   return [weight, ...[1, 3, 10].map(function (h) { return model.risk(scenario, h, 'd', weight); }), ...[1, 3].map(function (h) { return model.risk(scenario, h, 'u', weight); })];
}
const noBio = { bioLow: 0, bioHigh: 0 };
for (const [name, overrides, lr, expected] of [
   ['original', { ...noBio, hinit: 25, haccess: 20, extraLR: 1 }, 1, [0.43556515478761704, 0.005286277342706392, 0.0168957371555545, 0.06714988489155357, 0.0019581839139430485, 0.006121831606112207]],
   ['ARTEX', { ...noBio, hinit: 35, haccess: 25 }, 1, [0.480794701986755, 0.007242184966186515, 0.022768635896773144, 0.08553916712139839, 0.0025621723319362065, 0.007881595904640886]],
   ['GTIG', noBio, 1, [0.480794701986755, 0.008824228059696904, 0.0274724741389733, 0.09991717827865258, 0.003037524932090786, 0.009253939926924273]],
   ['bio adopted', {}, 1, [0.480794701986755, 0.01124272833264724, 0.03455354999760086, 0.12136679678480347, 0.003037524932090786, 0.009253939926924273]],
   ['Zero Energy proposed', {}, 1.5, [0.5814201815269621, 0.011854436924251152, 0.03636138291748592, 0.12676440322450097, 0.0031679875629883033, 0.00964155584342964]],
   ['combined proposed', {}, 1.8, [0.6250239142911804, 0.012119506746325547, 0.03714476565395802, 0.12910333159372134, 0.0032245205377315358, 0.009809520268699327]],
]) {
   test(name + ' forecast regression', function () {
      forecasts({ ...central, ...overrides }, lr).forEach(function (value, i) { close(value, expected[i]); });
   });
}
test('biological residual combines conditional survival and does not affect disempowerment', function () {
   const h = 10;
   for (const high of [false, true]) {
      const baseline = model.trajectoryRisk({ ...central, ...noBio }, high, h, 'd');
      const hazard = (high ? central.bioHigh : central.bioLow) / 100;
      close(model.trajectoryRisk(central, high, h, 'd'), 1 - (1 - baseline) * (1 - hazard) ** h);
      close(model.trajectoryRisk(central, high, 3, 'u'), model.trajectoryRisk({ ...central, ...noBio }, high, 3, 'u'));
   }
});
test('odds update boundaries and trajectory mixture', function () {
   close(model.oddsScale(0, 1.5), 0);
   close(model.oddsScale(1, 1.5), 1);
   close(model.oddsScale(0.5, 2), 2 / 3);
   const weight = model.updates(central).at(-1).probability;
   close(model.risk(central, 3, 'd'), weight * model.trajectoryRisk(central, true, 3, 'd') + (1 - weight) * model.trajectoryRisk(central, false, 3, 'd'));
});
test('all presets finite, bounded, nondecreasing across allowed horizons', function () {
   for (const preset of Object.values(model.defaults)) {
      for (const outcome of ['d', 'u']) {
         let previous = 0;
         for (const h of outcome === 'd' ? [1, 3, 10] : [1, 3]) {
            const p = model.risk(preset, h, outcome);
            assert.ok(Number.isFinite(p) && p >= previous && p <= 1);
            previous = p;
         }
      }
   }
});


test('FBI and Model 7 proposal cases are isolated, do not mutate defaults, and reproduce forecasts', function () {
   const original = JSON.stringify(central);
   const cases = model.proposalCases(central);
   assert.equal(cases.length, 5);
   const fbi = cases.find(function (item) { return item.label === 'FBI gate sensitivity only'; });
   const model7 = cases.find(function (item) { return item.label === 'Model 7 alone (alternative)'; });
   assert.equal(fbi.lr, 1);
   assert.equal(fbi.scenario.hinit, 45);
   assert.equal(fbi.scenario.haccess, 35);
   assert.equal(model7.lr, 1.5);
   assert.equal(model7.scenario.hinit, 40);
   assert.equal(model7.scenario.haccess, 30);
   forecasts(fbi.scenario, fbi.lr).forEach(function (value, i) {
      close(value, [0.480794701986755, 0.01302567339451718, 0.03976745348330472, 0.13646375907360261, 0.003574616501818514, 0.010790812344413602][i]);
   });
   forecasts(model7.scenario, model7.lr).forEach(function (value, i) {
      close(value, [0.5814201815269621, 0.011854436924251152, 0.03636138291748592, 0.12676440322450097, 0.0031679875629883033, 0.00964155584342964][i]);
   });
   assert.equal(JSON.stringify(central), original);
});
