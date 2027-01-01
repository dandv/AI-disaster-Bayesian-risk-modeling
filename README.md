# AI disaster Bayesian risk modeling

Open `index.html` locally in a browser; no build, dependencies or server needed. The calculator is self-contained. Git history preserves the exact November 23 original and each later semantic revision. Current central forecast is the November 29 GTIG + provisional biological residual baseline. The December 1/2 LRs, FBI 45%/35% gate sensitivity and standalone Model 7 LR are comparison scenarios, not adopted defaults. See [CHANGELOG.md](CHANGELOG.md) for calculated snapshots, [EVIDENCE.md](EVIDENCE.md) for dated provenance, [STRUCTURAL-PROPOSALS.md](STRUCTURAL-PROPOSALS.md) for unquantified extensions and [AGENTS.md](AGENTS.md) for the recurring research protocol.

## Tests

With Node.js 22+, run `node --test tests/model.test.mjs`. The tests evaluate the numerical functions directly from the HTML and check historical forecasts, posterior updates, conditional survival, boundaries and monotonicity. They do not constitute browser end-to-end testing or empirical validation.

## 🤖 Publishing

The [GitHub Pages workflow](.github/workflows/pages.yml) runs the model tests on each push to `main` and publishes `index.html` to the [live calculator](https://dandv.github.io/AI-disaster-Bayesian-risk-modeling/) if they pass. To redeploy manually, run **Deploy to GitHub Pages** from `main` in the repository’s Actions tab. The publishing source in **Settings → Pages** is **GitHub Actions**.

## Assumption exports

Current export schema is version 3; old exports are rejected rather than silently adding new assumptions. Model defaults are in the HTML (no duplicate parameter file). Reset restores each current preset. Only central ARTEX/GTIG inputs were revised; other presets retain their original non-biological inputs, with the previously specified biological sensitivity endpoints for illustrative low/high scenarios.

## Scope

Forecasts are subjective, conditional scenario estimates, not calibrated confidence intervals. The current model does not quantify every identified harm mechanism. Original outcome definitions and horizons are preserved except that sustained disempowerment reporting stops at November 2029. Evidence and methods may be revised in semantic commits; unadopted structural hypotheses remain separate.

“🤖” = Codex-generated, with limited human review
