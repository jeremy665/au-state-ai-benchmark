# au-state-ai-benchmark (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and ES module backed by live-parsed official **ABS 8165.0** *Counts of Australian Businesses, including Entries and Exits (July 2022 to June 2026, released 18 August 2026)* across all 8 Australian states and territories plus our **7-study December 2026 empirical audit of 376 unique readable Australian organisations** (503 URLs checked).

- Flagship Interactive Browser Benchmark & Readiness Evaluator: [theaiconsultancy.com.au/australia-state-ai-adoption-benchmark-2026/](https://theaiconsultancy.com.au/australia-state-ai-adoption-benchmark-2026/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- Permanent CERN Zenodo Concept DOI: [10.5281/zenodo.25075440](https://doi.org/10.5281/zenodo.25075440)
- npm Package: [npmjs.com/package/au-state-ai-benchmark](https://www.npmjs.com/package/au-state-ai-benchmark)
- Live Browser Explorer (GitHub Pages): [jeremy665.github.io/au-state-ai-benchmark/](https://jeremy665.github.io/au-state-ai-benchmark/)

## Key National Findings (ABS 8165.0 + 376-Org Synthesis)

- **2,814,778 actively trading Australian businesses** (+85,130 net, **+3.1% YoY**, **61.9%** 4-year survival; **89.1%** below 5 employees).
- **NSW** holds the largest share (**942,658**; 33.5%), **WA** leads annual growth (**+4.6% YoY** to 278,520), and **TAS** leads 4-year survival (**65.0%**).
- **Privacy Policy Cohort (160 readable policies):** **52% (83 / 160)** mention automated decision-making (ADM), yet only **1% (1 / 160)** explicitly cites **Privacy Act APP 1.7-1.9**.
- **Operating-Industry Homepages (164 readable sites):** **25% (41 / 164)** mention AI or automation and **16% (26 / 164)** cite ERP/EDI integration, yet only **5% (9 / 164)** publish Australian privacy or cybersecurity safeguards.

## API & CLI Quick Start

```bash
npx au-state-ai-benchmark --state WA
npx au-state-ai-benchmark --sector health_ndis
npx au-state-ai-benchmark --evaluate --state WA --sector supply_chain_mining --headcount 45 --regulated-data --multi-site
npx au-state-ai-benchmark --evaluate --state SA --sector legal_accounting --headcount 3
npx au-state-ai-benchmark --citation apa
```

Exported ESM functions:

- `getStateMetrics(stateCode)`
- `getSectorBenchmark(sectorKey)`
- `evaluateStateReadiness({ state, sector, headcount, regulatedData, multiSite })`
- `formatCitation(format)` (`apa` | `journalist` | `bibtex` | `html`)
