#!/usr/bin/env node
import {
  BENCHMARK_META,
  SECTOR_METADATA,
  AU_STATES_LIST,
  getStateMetrics,
  getSectorBenchmark,
  evaluateStateReadiness,
  formatCitation,
} from '../src/index.js';

const args = process.argv.slice(2);

function getFlag(name, fallback = undefined) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = args[idx + 1];
  if (!next || next.startsWith('--')) return true;
  return next;
}

const hasFlag = (name) => args.includes(`--${name}`);

if (hasFlag('help') || hasFlag('h') || args.length === 0) {
  console.log(`au-state-ai-benchmark v${BENCHMARK_META.version}
Zero-dependency MIT CLI for Australian state-by-state AI adoption, official ABS 8165.0
business counts (2,814,778 active AU businesses across 8 states & territories),
7-study 376-org empirical governance benchmarks, readiness evaluation, and citations.
Interactive browser version: ${BENCHMARK_META.homepage}

Usage:
  au-state-ai-benchmark --state WA
  au-state-ai-benchmark --state ALL --json
  au-state-ai-benchmark --sector health_ndis
  au-state-ai-benchmark --sector all
  au-state-ai-benchmark --evaluate --state WA --sector supply_chain_mining --headcount 45 --regulated-data --multi-site
  au-state-ai-benchmark --evaluate --state SA --sector legal_accounting --headcount 3
  au-state-ai-benchmark --citation apa|journalist|bibtex|html

Options:
  --state <code>            State/territory code (${AU_STATES_LIST.map((s) => s.code).join(' | ')} | ALL)
  --sector <key>            Sector benchmark (${Object.keys(SECTOR_METADATA).join(' | ')} | all)
  --evaluate                Run deterministic state & sector AI readiness evaluation
    --headcount <n>         Organisation headcount (default: 25; <5 yields Native Cloud Tools First)
    --regulated-data        Flag handling of regulated health, legal, financial, or sensitive PII
    --multi-site            Flag multi-site / regional branch operations
  --citation <format>       Print copy-ready citation (apa | journalist | bibtex | html)
  --list-states             List all 8 Australian states & territories with ABS 8165.0 headline metrics
  --list-sectors            List all 7 audited Dec 2026 Australian sector benchmark keys
  --json                    Output structured JSON
  --version                 Print package version
  --help                    Show this help message
`);
  process.exit(0);
}

if (hasFlag('version') || hasFlag('v')) {
  console.log(BENCHMARK_META.version);
  process.exit(0);
}

const asJson = hasFlag('json');

try {
  if (hasFlag('citation')) {
    const fmt = typeof getFlag('citation') === 'string' ? getFlag('citation') : 'apa';
    const text = formatCitation(fmt);
    if (asJson) {
      console.log(JSON.stringify({ format: fmt.toLowerCase(), citation: text }, null, 2));
    } else {
      console.log(text);
    }
    process.exit(0);
  }

  if (hasFlag('list-states')) {
    const nat = getStateMetrics('ALL');
    if (asJson) {
      console.log(JSON.stringify(nat, null, 2));
    } else {
      console.log(`ABS 8165.0 Australian States & Territories (${nat.totalActivelyTradingBusinessesJun2026.toLocaleString('en-AU')} active businesses, +${nat.annualGrowthPct2025_26}% YoY, ${nat.nationalFourYearSurvivalRatePct}% 4-yr survival)`);
      for (const s of nat.states) {
        console.log(`  ${s.code.padEnd(3)} | ${s.name.padEnd(28)} | ${String(s.absBusinessesJun2026.toLocaleString('en-AU')).padStart(9)} (${String(s.shareOfAustraliaPct).padStart(4)}%) | YoY +${s.growthPct2025_26}% | 4-yr ${s.fourYearSurvivalRatePct}%`);
      }
    }
    process.exit(0);
  }

  if (hasFlag('list-sectors')) {
    const all = getSectorBenchmark('all');
    if (asJson) {
      console.log(JSON.stringify(all, null, 2));
    } else {
      console.log(`Dec 2026 Audited Australian AI Studies (${all.studiesIncludedCount} studies, ${all.totalReadableOrganisations} readable orgs / ${all.totalUrlsChecked} URLs checked)`);
      for (const st of all.studies) {
        console.log(`  ${st.sectorKey.padEnd(20)} | ${String(st.readableCount).padStart(2)}/${st.urlsChecked} readable | ${st.governanceGapSummary}`);
      }
    }
    process.exit(0);
  }

  if (hasFlag('evaluate')) {
    const state = typeof getFlag('state') === 'string' ? getFlag('state') : 'NSW';
    const sector = typeof getFlag('sector') === 'string' ? getFlag('sector') : 'privacy_adm';
    const headcount = hasFlag('headcount') ? Number(getFlag('headcount')) : 25;
    const regulatedData = hasFlag('regulated-data');
    const multiSite = hasFlag('multi-site');
    const res = evaluateStateReadiness({ state, sector, headcount, regulatedData, multiSite });
    if (asJson) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log(`Verdict:          ${res.verdict}`);
      console.log(`Delivery Track:   ${res.track}`);
      console.log(`State (ABS 8165): ${res.stateSummary.name} (${res.stateSummary.code}) - ${res.stateSummary.absBusinessesJun2026.toLocaleString('en-AU')} businesses (+${res.stateSummary.growthPct2025_26}% YoY, ${res.stateSummary.fourYearSurvivalRatePct}% 4-yr survival)`);
      console.log(`Sector Baseline:  ${res.sectorSummary.governanceGapSummary}`);
      console.log(`ABS Size Band:    ${res.absSizeBand.sizeRange} (${res.absSizeBand.businessesJun2026.toLocaleString('en-AU')} AU businesses, ${res.absSizeBand.shareOfAustraliaPct}% share)`);
      console.log(`Rationale:        ${res.rationale}`);
      console.log(`Required Controls (${res.requiredGovernanceControls.length}):`);
      for (const c of res.requiredGovernanceControls) {
        console.log(`  - [${c.code}] (${c.priority.toUpperCase()}) ${c.title}: ${c.requirement}`);
      }
      console.log(`Interactive tool: ${res.referenceUrl}`);
    }
    process.exit(0);
  }

  if (hasFlag('state')) {
    const code = typeof getFlag('state') === 'string' ? getFlag('state') : 'ALL';
    const res = getStateMetrics(code);
    if (asJson) {
      console.log(JSON.stringify(res, null, 2));
    } else if (res.scope === 'NATIONAL') {
      console.log(`Australia National ABS 8165.0 Snapshot (${res.releasedDate}): ${res.totalActivelyTradingBusinessesJun2026.toLocaleString('en-AU')} active businesses (+${res.annualGrowthPct2025_26}% YoY, ${res.nationalFourYearSurvivalRatePct}% 4-yr survival)`);
      console.log(`Fastest growth: WA (+4.6%) | Highest 4-yr survival: TAS (65.0%) | Largest share: NSW (33.5%)`);
    } else {
      console.log(`${res.name} (${res.code}) - Capital: ${res.capital}`);
      console.log(`Active Businesses (Jun 2026): ${res.absBusinessesJun2026.toLocaleString('en-AU')} (${res.shareOfAustraliaPct}% of Australia, rank #${res.nationalRanks.byBusinesses}/8)`);
      console.log(`Annual Growth (2025-26):      +${res.growthPct2025_26}% (+${res.netChange2025_26.toLocaleString('en-AU')} net, rank #${res.nationalRanks.byYoYGrowth}/8)`);
      console.log(`4-Year Survival Rate:         ${res.fourYearSurvivalRatePct}% (rank #${res.nationalRanks.byFourYearSurvival}/8)`);
      console.log(`Public-Sector AI Policy:      ${res.publicSectorAiPolicy.title} (${res.publicSectorAiPolicy.agency})`);
      console.log(`Policy URL:                   ${res.publicSectorAiPolicy.url}`);
      console.log(`Benchmark URL:                ${res.referenceUrl}`);
    }
    process.exit(0);
  }

  if (hasFlag('sector')) {
    const key = typeof getFlag('sector') === 'string' ? getFlag('sector') : 'all';
    const res = getSectorBenchmark(key);
    if (asJson) {
      console.log(JSON.stringify(res, null, 2));
    } else if (res.scope === 'ALL_SECTORS_SYNTHESIS') {
      console.log(`Cross-Sector Empirical Synthesis: ${res.studiesIncludedCount} studies, ${res.totalReadableOrganisations} readable AU orgs (${res.totalUrlsChecked} URLs checked)`);
      console.log(`Privacy Policy Cohort (${res.privacyPolicyCohort.readablePolicies} readable): ${res.privacyPolicyCohort.admDisclosurePct}% ADM mentions vs ${res.privacyPolicyCohort.explicitApp17_19Pct}% explicit APP 1.7-1.9`);
      console.log(`Operating-Industry Homepages (${res.operatingIndustriesHomepageCohort.readableSites} readable): ${res.operatingIndustriesHomepageCohort.mentionsAiOrAutoPct}% AI/auto vs ${res.operatingIndustriesHomepageCohort.mentionsAuPrivacyOrCyberPct}% AU privacy/cyber`);
    } else {
      console.log(`${res.title} (${res.checkedDate})`);
      console.log(`Sample:         ${res.readableCount} readable / ${res.urlsChecked} checked (${res.excludedCount} excluded)`);
      console.log(`Governance Gap: ${res.governanceGapSummary}`);
      console.log(`Metrics:        ${JSON.stringify(res.headlineMetrics)}`);
      console.log(`Interactive:    ${res.companionBenchmarkUrl}`);
    }
    process.exit(0);
  }

  console.error('No command specified. Run "au-state-ai-benchmark --help" for usage.');
  process.exit(1);
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
