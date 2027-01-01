# Structural proposals (not adopted)

The current model conditions on a fixed binary capability trajectory and assumes residual independence across annual actor-path indicators. The following extensions are hypotheses, not additions to the current numerical forecast.

## 2026-11-28 — abrupt capability transitions and correlated defenses

Track AI-assisted research, research productivity, compounding improvement, autonomous successor development and self-sustaining acceleration separately. A prospective regime model could use transition probabilities conditional on the current trajectory, R&D bottlenecks (compute, experimentation, human oversight and deployment), and governance. Conditional on an entire simulated regime path, calculate annual survival; marginalize over paths afterwards. Do not equate coding automation with R&D acceleration or fit a transition probability from interviews alone.

Detection and containment already form a conditional chain: early escape = 1 − P(detection | leverage) × P(containment | detection, leverage). Restoration is conditional on initial deprivation. Do not mistakenly interpret these conditional factors as independent marginal failures. To model common-mode failure across layers, organizations and years, introduce a latent defensive state Z and evaluate survival conditional on Z before averaging over Z. Specify the dependence structure and preserve the existing model as a special case. No correlation coefficient adopted.

## 2026-11-30 — governance and competing laboratories

Model the probability, duration, implementation and cross-lab adoption of voluntary or mandated delays separately from technical capability. A commitment is not an observed reduction in R&D speed. Evidence of independent verification, binding enforcement, actual delays and competitive responses would support parameterization. A capability acceleration regime and a governance intervention regime may be dependent.

## 2026-12-01 — cyber capability thresholds and diffusion

Zero Energy motivates a discrete capability threshold, cost and access/diffusion variables, and a defensive adaptation lag. Test results on a single simulated environment do not establish general enterprise or operational technology compromise rates. Include existing cyber risk in the counterfactual to avoid adding the same hazard twice.

## 2026-12-02 — monitorability and cryptographic common-mode failures

Use a common defensive state for model oversight and shared technology dependencies where justified; do not apply an experimental monitor-evasion rate directly to real-world detection probabilities. Separate disclosure, practical cryptographic impact, adoption/proliferation and defensive migration. Cryptographic failures are a harm mechanism within the three initiating actor categories, not a fourth actor or an automatically additive hazard. Require evidence of practical impact, infrastructure exposure, mitigation and recovery before estimating incremental risk. No undisclosed capability is assumed.

## Biological, chemical, radiological and nuclear mechanisms

The adopted provisional biological residual is conditional on no original disaster and on trajectory. Other mechanisms are explicitly unquantified; avoid assigning zero, summing overlapping cascades, or importing all-cause pandemic estimates as AI-enabled probabilities. No operational attack details are needed for forecasting. Preserve thresholds and actor attribution; include prevention, surveillance and recovery.


## 2026-12-05 — Proposed offense–defense latency race

For a cyber incident conditional on initiation and leverage, let A be time to consequential impact, D time to detection (infinity if never detected), C time from detection to effective containment (infinity if unsuccessful). Replace early escape gate 1-detect*contain with P(A <= D+C | initiation, leverage, trajectory, sector, year). This is a replacement, not an extra multiplier. Preserve the conditional disaster tail and restoration gates, recalibrating if impact definition changes. Model shared dependencies and correlated delays via joint distributions; distinguish automated and human-mediated defense, false positives and outages caused by defensive automation. Apply only to cyber mechanisms, not biological residual or unrelated paths. Baseline calibration must reproduce existing escape gate before varying latency; no numerical latency distribution inferred from FBI advisory. Collect paired incident timing, censored observations, sector coverage and defensive automation outcomes. Proposed, unparameterized.


## 2026-12-31 — December incident and governance refinements (proposed only)

EIM-1 (Dec 20 preliminary, Dec 23 final) motivates separating individual operator approval from institutional authorization. Human encouragement and insider control circumvention confound claims of independent goal formation. An optional multi-agent state could condition initiation and oversight effectiveness on interaction duration, context and operator involvement. Do not add an independent hazard or infer persistent goals from expressive behavior.

METR Dec 22 motivates treating successor-pipeline integrity and monitoring as potentially dependent on the same defensive state. Distinguish accidental or noncompliant data changes from deliberate poisoning, and conditional ability from intent. No backdoor probability or transition coefficient adopted.

Institutional governance state: separate technical containment efficacy from management/insider compliance and timely enforceable intervention; competitive pressure may correlate these with capability progression. Disclosure probability is a separate observation model: P(reported incident) = P(incident) × P(disclosure | incident), conditional on comparable exposure. Do not use raw cross-lab reports as incident-rate estimates. Litigation remedies are not implemented defenses. Quantification awaits evidence and calibration; preserve current conditional chain as the null case.
