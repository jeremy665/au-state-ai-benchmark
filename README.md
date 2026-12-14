# au-state-ai-benchmark

Zero-dependency MIT CLI and Node.js 18+ ES module providing exact **Australian state-by-state AI adoption, official ABS 8165.0 business counts (2,814,778 actively trading Australian businesses across all 8 states and territories)**, **7-study (376-organisation) empirical AI governance benchmarks**, deterministic state readiness evaluation (including honest `<5` staff `START WITH NATIVE CLOUD TOOLS FIRST` guidance), and 1-click citations.

- Flagship Interactive Browser Benchmark & Readiness Tool: [theaiconsultancy.com.au/australia-state-ai-adoption-benchmark-2026/](https://theaiconsultancy.com.au/australia-state-ai-adoption-benchmark-2026/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- Open Dataset Repository & Permanent Concept DOI: [doi.org/10.5281/zenodo.25075440](https://doi.org/10.5281/zenodo.25075440)
- State AI Consulting Guides: [Sydney (NSW)](https://theaiconsultancy.com.au/ai-consulting-sydney/) | [Melbourne (VIC)](https://theaiconsultancy.com.au/ai-consulting-melbourne/) | [Brisbane (QLD)](https://theaiconsultancy.com.au/ai-consulting-brisbane/) | [Perth (WA)](https://theaiconsultancy.com.au/ai-consulting-perth/) | [Adelaide (SA)](https://theaiconsultancy.com.au/ai-consulting-adelaide/)

## Official ABS 8165.0 Business Demography (July 2022 to June 2026)

Live-parsed directly from ABS 8165.0 (*Counts of Australian Businesses, including Entries and Exits*, released 18 August 2026): **2,814,778 actively trading businesses** nationally (**+85,130 net**, **+3.1% YoY**, **61.9%** 4-year survival rate; **89.1%** operate below 5 employees).

| State / Territory | Capital | Active Businesses (Jun 2026) | AU Share | YoY Growth | 4-Yr Survival | Public-Sector AI Policy Baseline |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| NSW | Sydney | 942,658 | 33.5% | +2.8% | 62.0% | NSW AI Assessment Framework (AIAF) |
| VIC | Melbourne | 773,986 | 27.5% | +2.6% | 60.1% | Victorian Public Sector Generative AI Guideline |
| QLD | Brisbane | 543,277 | 19.3% | +3.7% | 62.3% | Queensland QGEA AI Governance Policy (FAIRA) |
| WA | Perth | 278,520 | 9.9% | **+4.6% (Fastest)** | 63.6% | AI in the Western Australian Public Sector |
| SA | Adelaide | 174,310 | 6.2% | +3.3% | 64.6% | SA Office for AI Policies & Ethics (DTF/P9.1) |
| TAS | Hobart | 45,094 | 1.6% | +1.9% | **65.0% (Highest)** | TAS Government Responsible AI Policy |
| ACT | Canberra | 37,785 | 1.3% | +2.1% | 59.7% | ACT Government AI Policy & NAIAF Assurance |
| NT | Darwin | 17,440 | 0.6% | +3.8% | 61.8% | NT Government AI Assurance Framework (DCDD) |

*(1,708 additional businesses sit in ABS Other Territories / Unknown.)*

## 7-Study Cross-Sector Empirical Audit (376 Unique Readable AU Organisations)

Across **503 Australian URLs checked** on 13-14 December 2026 (**376 unique readable organisations**):

- **Privacy Policy Cohort (3 studies, 160 readable policies):** **52% (83 / 160)** mention automated decision-making (ADM), yet only **1% (1 / 160)** explicitly cites **Privacy Act APP 1.7-1.9** by clause number after commencement on 10 December 2026.
- **Operating-Industry Homepage Cohort (3 studies, 164 readable sites):** **25% (41 / 164)** mention AI or automation and **16% (26 / 164)** cite ERP or EDI integration, yet only **5% (9 / 164)** publish Australian privacy or cybersecurity safeguards.
- **AI Agencies Cohort (52 readable sites):** **87%** pitch AI or automation and **31%** mention no-code platforms, yet only **4%** publish explicit client code/IP ownership terms and **15%** state Australian cloud residency.

## Installation

```bash
npm install au-state-ai-benchmark
```

Or run directly with `npx`:

```bash
npx au-state-ai-benchmark --state WA
npx au-state-ai-benchmark --sector health_ndis
npx au-state-ai-benchmark --evaluate --state WA --sector supply_chain_mining --headcount 45 --regulated-data --multi-site
npx au-state-ai-benchmark --evaluate --state SA --sector legal_accounting --headcount 3
npx au-state-ai-benchmark --citation apa
```

## JavaScript / ESM API

```js
import {
  getStateMetrics,
  getSectorBenchmark,
  evaluateStateReadiness,
  formatCitation,
} from 'au-state-ai-benchmark';

// 1. Exact ABS 8165.0 state metrics + public-sector AI policy metadata
const wa = getStateMetrics('WA');
console.log(wa.absBusinessesJun2026, wa.growthPct2025_26, wa.publicSectorAiPolicy.title);
// 278520, 4.6, "Artificial Intelligence in the Western Australian Public Sector"

// 2. Exact Dec 2026 7-study audited sector metrics (or 'all' for full 376-org synthesis)
const health = getSectorBenchmark('health_ndis');
console.log(health.readableCount, health.headlineMetrics.citesApp17_19Pct);
// 58, 0

// 3. Deterministic state & sector readiness evaluation
const micro = evaluateStateReadiness({
  state: 'SA',
  sector: 'legal_accounting',
  headcount: 3,
  regulatedData: true,
  multiSite: false,
});
console.log(micro.verdict);
// "START WITH NATIVE CLOUD TOOLS FIRST"

const multiSite = evaluateStateReadiness({
  state: 'WA',
  sector: 'supply_chain_mining',
  headcount: 45,
  regulatedData: true,
  multiSite: true,
});
console.log(multiSite.verdict, multiSite.requiredGovernanceControls.length);
// "90-DAY GOVERNED MULTI-SITE BUILD"

// 4. Copy-ready citations ('apa' | 'journalist' | 'bibtex' | 'html')
console.log(formatCitation('apa'));
console.log(formatCitation('bibtex'));
```

## Supported Sector Keys

- `privacy_adm` (`au-adm-50-verified`, 44 readable policies)
- `ai_agencies` (`au-ai-agencies-study-2026`, 52 readable sites)
- `health_ndis` (`au-health-ndis-study-2026`, 58 readable policies)
- `legal_accounting` (`au-legal-accounting-study-2026`, 58 readable policies)
- `construction_trades` (`au-construction-trades-study-2026`, 59 readable sites)
- `supply_chain_mining` (`au-supply-chain-mining-study-2026`, 54 readable sites)
- `wholesale_ecommerce` (`au-wholesale-ecom-study-2026`, 51 readable sites)
- `all` (full 7-study 376-organisation synthesis)

## Disclaimer

Operational AI readiness and research tool only; not legal, tax, or financial advice. Published under the MIT License by [The AI Consultancy Australia](https://theaiconsultancy.com.au/).
