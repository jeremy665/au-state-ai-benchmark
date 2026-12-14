// Zero-dependency MIT ES module for the Australian State-by-State AI Adoption,
// Business Demography (ABS 8165.0) & 7-Study (376-Org) Empirical Governance Benchmark.
// Published by The AI Consultancy Australia (https://theaiconsultancy.com.au/).
// Operational engineering & research tool only; not legal, tax, or financial advice.

import {
  STUDY_DATA,
  ABS_NATIONAL_SNAPSHOT,
  AU_STATES_LIST,
  AU_FEDERAL_SOURCES,
  AU_CROSS_SECTOR_SYNTHESIS,
  AU_SECTOR_STUDIES,
} from './data.js';

export {
  STUDY_DATA,
  ABS_NATIONAL_SNAPSHOT,
  AU_STATES_LIST,
  AU_FEDERAL_SOURCES,
  AU_CROSS_SECTOR_SYNTHESIS,
  AU_SECTOR_STUDIES,
};

export const BENCHMARK_URL = 'https://theaiconsultancy.com.au/australia-state-ai-adoption-benchmark-2026/';
export const HUB_URL = 'https://theaiconsultancy.com.au/';
export const ZENODO_CONCEPT_DOI = '10.5281/zenodo.25075440';
export const ZENODO_CONCEPT_DOI_URL = `https://doi.org/${ZENODO_CONCEPT_DOI}`;

export const BENCHMARK_META = Object.freeze({
  packageName: 'au-state-ai-benchmark',
  version: '1.0.0',
  studyTitle: STUDY_DATA.studyTitle,
  checkedDate: STUDY_DATA.checkedDate,
  absRelease: ABS_NATIONAL_SNAPSHOT.release,
  absReleasedDate: ABS_NATIONAL_SNAPSHOT.releasedDate,
  totalBusinessesJun2026: ABS_NATIONAL_SNAPSHOT.totalActivelyTradingBusinessesJun2026,
  studiesIncludedCount: AU_CROSS_SECTOR_SYNTHESIS.studiesIncludedCount,
  totalUrlsChecked: AU_CROSS_SECTOR_SYNTHESIS.totalUrlsChecked,
  totalReadableOrganisations: AU_CROSS_SECTOR_SYNTHESIS.totalReadableOrganisations,
  homepage: BENCHMARK_URL,
  hubUrl: HUB_URL,
  zenodoConceptDoi: ZENODO_CONCEPT_DOI,
  zenodoConceptDoiUrl: ZENODO_CONCEPT_DOI_URL,
});

const STATE_BY_CODE = Object.freeze(
  Object.fromEntries(AU_STATES_LIST.map((st) => [st.code, st]))
);

const STATE_ALIASES = Object.freeze({
  NSW: 'NSW',
  'NEW SOUTH WALES': 'NSW',
  SYDNEY: 'NSW',
  VIC: 'VIC',
  VICTORIA: 'VIC',
  MELBOURNE: 'VIC',
  QLD: 'QLD',
  QUEENSLAND: 'QLD',
  BRISBANE: 'QLD',
  WA: 'WA',
  'WESTERN AUSTRALIA': 'WA',
  PERTH: 'WA',
  SA: 'SA',
  'SOUTH AUSTRALIA': 'SA',
  ADELAIDE: 'SA',
  TAS: 'TAS',
  TASMANIA: 'TAS',
  HOBART: 'TAS',
  ACT: 'ACT',
  'AUSTRALIAN CAPITAL TERRITORY': 'ACT',
  CANBERRA: 'ACT',
  NT: 'NT',
  'NORTHERN TERRITORY': 'NT',
  DARWIN: 'NT',
  ALL: 'ALL',
  AU: 'ALL',
  AUS: 'ALL',
  AUSTRALIA: 'ALL',
  NATIONAL: 'ALL',
});

const STATE_CONSULTING_URLS = Object.freeze({
  NSW: 'https://theaiconsultancy.com.au/ai-consulting-sydney/',
  VIC: 'https://theaiconsultancy.com.au/ai-consulting-melbourne/',
  QLD: 'https://theaiconsultancy.com.au/ai-consulting-brisbane/',
  WA: 'https://theaiconsultancy.com.au/ai-consulting-perth/',
  SA: 'https://theaiconsultancy.com.au/ai-consulting-adelaide/',
  TAS: BENCHMARK_URL,
  ACT: BENCHMARK_URL,
  NT: BENCHMARK_URL,
});

export const SECTOR_METADATA = Object.freeze({
  privacy_adm: {
    sectorKey: 'privacy_adm',
    studyId: 'au-adm-50-verified',
    label: 'Australian Cross-Sector Privacy & APP 1.7-1.9 ADM Disclosure',
    aliases: ['privacy_adm', 'adm', 'app17', 'app_1_7', 'privacy', 'finance', 'au-adm-50-verified'],
    governanceGapSummary: '61% ADM mentions vs 2% explicit APP 1.7-1.9 clause citation',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/',
    sectorControls: [
      {
        code: 'SEC-ADM-01',
        priority: 'mandatory',
        title: 'Privacy Act APP 1.7-1.9 ADM Clause Disclosure',
        requirement: 'Publish plain-English Automated Decision-Making (ADM) disclosures naming the kinds of personal information used, decision types made or substantially assisted by AI, and human review pathways.',
        basis: 'Privacy Act 1988 (Cth) & POLA Act 2024 APP 1.7-1.9 (commenced 10 December 2026)',
      },
      {
        code: 'SEC-ADM-02',
        priority: 'high',
        title: 'Human-in-the-Loop Escalation Log',
        requirement: 'Record deterministic audit trails whenever automated scoring, triage, or eligibility routing affects an individual with legal or similarly significant effect.',
        basis: 'OAIC Guidance on Commercially Available AI Products',
      },
    ],
  },
  ai_agencies: {
    sectorKey: 'ai_agencies',
    studyId: 'au-ai-agencies-study-2026',
    label: 'Australian AI Agencies, Software Studios & Consultancies',
    aliases: ['ai_agencies', 'agencies', 'agency', 'consultancies', 'consulting', 'au-ai-agencies-study-2026'],
    governanceGapSummary: '87% pitch AI/auto vs 4% explicit IP ownership & 15% AU cloud residency',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/ai-automation-agency-tco-lockin-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-AGY-01',
        priority: 'mandatory',
        title: 'Written Code, Prompt & Workflow IP Assignment',
        requirement: 'Require written assignment of all custom code, prompts, orchestration workflows, and fine-tuned artefacts into a client-owned Git repository before production go-live.',
        basis: 'Dec 2026 52-Site AU AI Agency Transparency Study (only 4% state explicit IP ownership)',
      },
      {
        code: 'SEC-AGY-02',
        priority: 'mandatory',
        title: 'Client-Owned Cloud Tenant & Exit Portability',
        requirement: 'Deploy inside client-owned AWS Sydney, Azure Australia East, or GCP Australia-Southeast accounts so vendor offboarding requires zero workflow rebuilds.',
        basis: 'Dec 2026 52-Site AU AI Agency Transparency Study (only 15% state AU cloud/tenant)',
      },
    ],
  },
  health_ndis: {
    sectorKey: 'health_ndis',
    studyId: 'au-health-ndis-study-2026',
    label: 'Australian NDIS, Allied Health & Healthcare',
    aliases: ['health_ndis', 'health', 'healthcare', 'ndis', 'allied_health', 'medical', 'au-health-ndis-study-2026'],
    governanceGapSummary: '72% AI/ADM mentions vs 0% APP 1.7-1.9, 12% zero-training & 22% AU onshore hosting',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-HLT-01',
        priority: 'mandatory',
        title: 'APP 3 Sensitive Health Information Consent & Zero-Training APIs',
        requirement: 'Collect explicit informed participant or patient consent before AI scribing or triage, and route strictly through enterprise zero-data-retention APIs with training disabled contractually.',
        basis: 'Privacy Act 1988 APP 3 & APP 8; NDIS Quality and Safeguards Commission expectations',
      },
      {
        code: 'SEC-HLT-02',
        priority: 'mandatory',
        title: 'Clinician Sign-Off & TGA SaMD Boundary Enforcement',
        requirement: 'Keep AI outputs strictly administrative or assistive draft notes requiring registered clinician verification before clinical action or Medicare/NDIS billing.',
        basis: 'TGA Software as a Medical Device (SaMD) guidance & AHPRA professional duties',
      },
    ],
  },
  legal_accounting: {
    sectorKey: 'legal_accounting',
    studyId: 'au-legal-accounting-study-2026',
    label: 'Australian Legal, Accounting & AFSL Advisory',
    aliases: ['legal_accounting', 'legal', 'law', 'accounting', 'accountants', 'afsl', 'professional_services', 'au-legal-accounting-study-2026'],
    governanceGapSummary: '66% AI/ADM mentions vs 0% APP 1.7-1.9, 9% zero-training & 5% AU onshore hosting',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-LEG-01',
        priority: 'mandatory',
        title: 'Client Legal Privilege & APES 110 Confidentiality Isolation',
        requirement: 'Prohibit consumer AI tiers for privileged matters or tax files; enforce zero-retention enterprise endpoints, matter-level RBAC, and verifiable Australian onshore processing.',
        basis: 'APES 110 Code of Ethics, Legal Profession Uniform Law & Tax Practitioners Board (TPB) rules',
      },
      {
        code: 'SEC-LEG-02',
        priority: 'mandatory',
        title: 'Citation Grounding & Principal Verification Gate',
        requirement: 'Require source-document pinning on every drafted clause, authority, or tax calculation and mandatory practitioner sign-off before client or court dispatch.',
        basis: 'Australian Supreme Court & Federal Court GenAI Practice Notes (2025-2026)',
      },
    ],
  },
  construction_trades: {
    sectorKey: 'construction_trades',
    studyId: 'au-construction-trades-study-2026',
    label: 'Australian Construction, Civil & Trades',
    aliases: ['construction_trades', 'construction', 'trades', 'civil', 'builders', 'quoting', 'au-construction-trades-study-2026'],
    governanceGapSummary: '36% AI/auto mentions vs 10% human sign-off & 7% AU hosting/privacy',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-CON-01',
        priority: 'mandatory',
        title: 'Deterministic BOQ Math & Supplier Price-Drift Quarantine',
        requirement: 'Keep AI strictly on tender/plan extraction while running quantities, GST, margin thresholds, and >2% supplier price-list drift checks in deterministic code before quote release.',
        basis: 'Dec 2026 59-Site AU Construction & Trades AI Benchmark (only 10% cite human sign-off)',
      },
      {
        code: 'SEC-CON-02',
        priority: 'high',
        title: 'Subcontractor ABN, Licence & Insurance Expiry Gate',
        requirement: 'Verify subcontractor 11-digit ATO Mod-89 ABNs, state trade licences, and public-liability / workers-comp expiry dates prior to PO approval or Xero/Simpro/Procore sync.',
        basis: 'ATO No-ABN 47% PAYG withholding & state building licensing compliance',
      },
    ],
  },
  supply_chain_mining: {
    sectorKey: 'supply_chain_mining',
    studyId: 'au-supply-chain-mining-study-2026',
    label: 'Australian Supply Chain, Freight, 3PL & Mining/METS',
    aliases: ['supply_chain_mining', 'supply_chain', 'mining', 'mets', 'freight', '3pl', 'logistics', 'transport', 'au-supply-chain-mining-study-2026'],
    governanceGapSummary: '26% AI/auto mentions vs 15% EDI/ERP & 6% AU privacy/cybersecurity',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/supply-chain-mining-ai-erp-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-SCM-01',
        priority: 'mandatory',
        title: 'HVNL Chain of Responsibility (CoR) & ADG Safety Gate',
        requirement: 'Enforce deterministic mass, dimension, fatigue/VOC expiry, and ADG Dangerous Goods manifest checks outside the LLM with supervisor sign-off on exceptions.',
        basis: 'Heavy Vehicle National Law (HVNL) CoR & Australian Dangerous Goods (ADG) Code',
      },
      {
        code: 'SEC-SCM-02',
        priority: 'mandatory',
        title: 'Offline-Tolerant FIFO Idempotency & Rate-Card Variance Check',
        requirement: 'Hash every docket and POD with idempotent keys so regional/Pilbara connectivity drops never duplicate ERP/WMS dispatches, and quarantine >2.5% carrier rate or weighbridge variances.',
        basis: 'Dec 2026 54-Site AU Supply Chain & Mining AI Study (only 6% cite AU residency/cyber)',
      },
    ],
  },
  wholesale_ecommerce: {
    sectorKey: 'wholesale_ecommerce',
    studyId: 'au-wholesale-ecom-study-2026',
    label: 'Australian B2B Wholesale, Foodservice & E-Commerce',
    aliases: ['wholesale_ecommerce', 'wholesale', 'ecommerce', 'e-commerce', 'foodservice', 'distribution', 'retail', 'au-wholesale-ecom-study-2026'],
    governanceGapSummary: '12% AI/auto ordering vs 6% EDI/ERP sync & 4% GST/ABN/cyber posture',
    companionBenchmarkUrl: 'https://theaiconsultancy.com.au/wholesale-ecommerce-ai-order-benchmark-australia/',
    sectorControls: [
      {
        code: 'SEC-WHO-01',
        priority: 'mandatory',
        title: 'Deterministic ATO Mod-89 ABN, Mixed GST & Draft-Only ERP Posting',
        requirement: 'Validate line-level taxable vs GST-free foodservice items (never naive Total/11), check customer price books and credit limits programmatically, and post strictly as Draft into Cin7, Pronto, MYOB, or Xero.',
        basis: 'ATO GST Act 1999 s 29-70 & Dec 2026 51-Site AU Wholesale & Foodservice Study',
      },
      {
        code: 'SEC-WHO-02',
        priority: 'high',
        title: 'SKU Carton/Each Unit-of-Measure & Credit-Hold Quarantine',
        requirement: 'Block automated order posting whenever extracted SKU UOM (carton vs each) mismatches ERP master records or order totals breach trade credit terms.',
        basis: 'Dec 2026 51-Site AU Wholesale & E-Commerce Benchmark (only 4% cite GST/approval controls)',
      },
    ],
  },
});

const SECTOR_ALIAS_MAP = (() => {
  const map = {};
  for (const [key, meta] of Object.entries(SECTOR_METADATA)) {
    map[key] = key;
    map[meta.studyId.toLowerCase()] = key;
    for (const a of meta.aliases) {
      map[a.toLowerCase()] = key;
    }
  }
  return Object.freeze(map);
})();

const STUDY_BY_ID = Object.freeze(
  Object.fromEntries(AU_SECTOR_STUDIES.map((s) => [s.id, s]))
);

// Precompute deterministic national ranks across all 8 states & territories
const BUSINESS_RANKS = Object.freeze(
  Object.fromEntries(
    [...AU_STATES_LIST]
      .sort((a, b) => b.absBusinessesJun2026 - a.absBusinessesJun2026)
      .map((s, idx) => [s.code, idx + 1])
  )
);
const GROWTH_RANKS = Object.freeze(
  Object.fromEntries(
    [...AU_STATES_LIST]
      .sort((a, b) => b.growthPct2025_26 - a.growthPct2025_26)
      .map((s, idx) => [s.code, idx + 1])
  )
);
const SURVIVAL_RANKS = Object.freeze(
  Object.fromEntries(
    [...AU_STATES_LIST]
      .sort((a, b) => b.fourYearSurvivalRatePct - a.fourYearSurvivalRatePct)
      .map((s, idx) => [s.code, idx + 1])
  )
);

function resolveStateCode(input) {
  if (input === undefined || input === null || String(input).trim() === '') {
    throw new Error('State code is required. Valid codes: NSW, VIC, QLD, WA, SA, TAS, ACT, NT (or ALL).');
  }
  const normalized = String(input).trim().toUpperCase().replace(/\s+/g, ' ');
  const resolved = STATE_ALIASES[normalized];
  if (!resolved) {
    throw new Error(`Unknown Australian state or territory "${input}". Valid codes: NSW, VIC, QLD, WA, SA, TAS, ACT, NT (or ALL).`);
  }
  return resolved;
}

function resolveSectorKey(input) {
  if (input === undefined || input === null || String(input).trim() === '') {
    throw new Error(`Sector key is required. Valid keys: ${Object.keys(SECTOR_METADATA).join(', ')} (or all).`);
  }
  const normalized = String(input).trim().toLowerCase().replace(/[\s/]+/g, '_');
  if (normalized === 'all' || normalized === 'synthesis' || normalized === 'national') {
    return 'all';
  }
  const exact = SECTOR_ALIAS_MAP[normalized] || SECTOR_ALIAS_MAP[String(input).trim().toLowerCase()];
  if (!exact) {
    throw new Error(`Unknown sector key "${input}". Valid keys: ${Object.keys(SECTOR_METADATA).join(', ')} (or all).`);
  }
  return exact;
}

function getAbsSizeBand(headcount) {
  const total = ABS_NATIONAL_SNAPSHOT.totalActivelyTradingBusinessesJun2026;
  const rows = ABS_NATIONAL_SNAPSHOT.employmentSizeBreakdownJun2026;
  let sizeRange = 'Non-employing';
  if (headcount >= 200) sizeRange = '200+';
  else if (headcount >= 20) sizeRange = '20-199';
  else if (headcount >= 5) sizeRange = '5-19';
  else if (headcount >= 1) sizeRange = '1-4';

  const row = rows.find((r) => r.sizeRange === sizeRange);
  const sharePct = Math.round((row.businessesJun2026 / total) * 1000) / 10;
  return {
    sizeRange: row.sizeRange,
    businessesJun2026: row.businessesJun2026,
    shareOfAustraliaPct: sharePct,
    pctChange2025_26: row.pctChange2025_26,
    entryRatePct2025_26: row.entryRatePct2025_26,
    exitRatePct2025_26: row.exitRatePct2025_26,
  };
}

/**
 * Returns exact ABS 8165.0 business demography, YoY growth %, 4-year survival %,
 * and live-verified public-sector AI policy metadata for any of the 8 Australian
 * states/territories (or 'ALL' for the national snapshot).
 */
export function getStateMetrics(stateCode) {
  const code = resolveStateCode(stateCode);

  if (code === 'ALL') {
    return {
      scope: 'NATIONAL',
      release: ABS_NATIONAL_SNAPSHOT.release,
      releasedDate: ABS_NATIONAL_SNAPSHOT.releasedDate,
      sourceUrl: ABS_NATIONAL_SNAPSHOT.sourceUrl,
      dataCubeUrl: ABS_NATIONAL_SNAPSHOT.dataCubeUrl,
      totalActivelyTradingBusinessesJun2026: ABS_NATIONAL_SNAPSHOT.totalActivelyTradingBusinessesJun2026,
      totalEmployingBusinessesJun2026: ABS_NATIONAL_SNAPSHOT.totalEmployingBusinessesJun2026,
      totalNonEmployingBusinessesJun2026: ABS_NATIONAL_SNAPSHOT.totalNonEmployingBusinessesJun2026,
      netChange2025_26: ABS_NATIONAL_SNAPSHOT.netChange2025_26,
      annualGrowthPct2025_26: ABS_NATIONAL_SNAPSHOT.annualGrowthPct2025_26,
      nationalFourYearSurvivalRatePct: ABS_NATIONAL_SNAPSHOT.nationalFourYearSurvivalRatePct,
      otherTerritoriesUnknownJun2026: ABS_NATIONAL_SNAPSHOT.otherTerritoriesUnknownJun2026,
      highlights: {
        largestBusinessShare: { code: 'NSW', absBusinessesJun2026: 942658, shareOfAustraliaPct: 33.5 },
        fastestYoYGrowth: { code: 'WA', growthPct2025_26: 4.6, netChange2025_26: 12248 },
        highestFourYearSurvival: { code: 'TAS', fourYearSurvivalRatePct: 65.0 },
        belowFiveStaffSharePct: 89.1,
      },
      states: AU_STATES_LIST.map((st) => ({
        code: st.code,
        name: st.name,
        capital: st.capital,
        absBusinessesJun2026: st.absBusinessesJun2026,
        shareOfAustraliaPct: st.shareOfAustraliaPct,
        netChange2025_26: st.netChange2025_26,
        growthPct2025_26: st.growthPct2025_26,
        fourYearSurvivalRatePct: st.fourYearSurvivalRatePct,
        publicSectorAiPolicy: { ...st.publicSectorAiPolicy },
      })),
      referenceUrl: BENCHMARK_URL,
    };
  }

  const st = STATE_BY_CODE[code];
  const highlights = [];
  if (BUSINESS_RANKS[code] === 1) highlights.push('Largest share of actively trading Australian businesses (33.5%).');
  if (GROWTH_RANKS[code] === 1) highlights.push('Fastest annual business growth in Australia (+4.6% YoY).');
  if (SURVIVAL_RANKS[code] === 1) highlights.push('Highest 4-year business survival rate in Australia (65.0%).');

  return {
    scope: 'STATE_TERRITORY',
    code: st.code,
    name: st.name,
    capital: st.capital,
    timezones: st.timezones,
    absBusinessesJun2026: st.absBusinessesJun2026,
    shareOfAustraliaPct: st.shareOfAustraliaPct,
    netChange2025_26: st.netChange2025_26,
    growthPct2025_26: st.growthPct2025_26,
    entriesTotal2025_26: st.entriesTotal2025_26,
    exitsTotal2025_26: st.exitsTotal2025_26,
    entryRatePct2025_26: st.entryRatePct2025_26,
    exitRatePct2025_26: st.exitRatePct2025_26,
    fourYearSurvivalRatePct: st.fourYearSurvivalRatePct,
    nationalRanks: {
      byBusinesses: BUSINESS_RANKS[code],
      byYoYGrowth: GROWTH_RANKS[code],
      byFourYearSurvival: SURVIVAL_RANKS[code],
      outOf: AU_STATES_LIST.length,
    },
    highlights,
    industryStrengths: [...st.industryStrengths],
    relevantStudies: [...st.relevantStudies],
    publicSectorAiPolicy: { ...st.publicSectorAiPolicy },
    absComparison: {
      release: ABS_NATIONAL_SNAPSHOT.release,
      releasedDate: ABS_NATIONAL_SNAPSHOT.releasedDate,
      australiaTotalBusinessesJun2026: ABS_NATIONAL_SNAPSHOT.totalActivelyTradingBusinessesJun2026,
      australiaAnnualGrowthPct2025_26: ABS_NATIONAL_SNAPSHOT.annualGrowthPct2025_26,
      australiaFourYearSurvivalRatePct: ABS_NATIONAL_SNAPSHOT.nationalFourYearSurvivalRatePct,
      growthVsNationalPctPts: Math.round((st.growthPct2025_26 - ABS_NATIONAL_SNAPSHOT.annualGrowthPct2025_26) * 10) / 10,
      survivalVsNationalPctPts: Math.round((st.fourYearSurvivalRatePct - ABS_NATIONAL_SNAPSHOT.nationalFourYearSurvivalRatePct) * 10) / 10,
    },
    stateConsultingUrl: STATE_CONSULTING_URLS[code],
    referenceUrl: BENCHMARK_URL,
  };
}

/**
 * Returns exact December 2026 7-study 376-org audited governance metrics for a sector
 * (or 'all' for the complete cross-sector national synthesis).
 */
export function getSectorBenchmark(sectorKey) {
  const key = resolveSectorKey(sectorKey);

  if (key === 'all') {
    return {
      scope: 'ALL_SECTORS_SYNTHESIS',
      studiesIncludedCount: AU_CROSS_SECTOR_SYNTHESIS.studiesIncludedCount,
      totalUrlsChecked: AU_CROSS_SECTOR_SYNTHESIS.totalUrlsChecked,
      totalReadableOrganisations: AU_CROSS_SECTOR_SYNTHESIS.totalReadableOrganisations,
      privacyPolicyCohort: { ...AU_CROSS_SECTOR_SYNTHESIS.privacyPolicyCohort },
      homepageCohortAllFour: { ...AU_CROSS_SECTOR_SYNTHESIS.homepageCohortAllFour },
      operatingIndustriesHomepageCohort: { ...AU_CROSS_SECTOR_SYNTHESIS.operatingIndustriesHomepageCohort },
      studies: Object.values(SECTOR_METADATA).map((meta) => {
        const study = STUDY_BY_ID[meta.studyId];
        return {
          sectorKey: meta.sectorKey,
          id: study.id,
          title: study.title,
          scanType: study.scanType,
          checkedDate: study.checkedDate,
          urlsChecked: study.urlsChecked,
          readableCount: study.readableCount,
          excludedCount: study.excludedCount,
          headlineMetrics: { ...study.headlineMetrics },
          governanceGapSummary: meta.governanceGapSummary,
          companionBenchmarkUrl: meta.companionBenchmarkUrl,
        };
      }),
      referenceUrl: BENCHMARK_URL,
    };
  }

  const meta = SECTOR_METADATA[key];
  const study = STUDY_BY_ID[meta.studyId];
  return {
    scope: 'SECTOR_STUDY',
    sectorKey: meta.sectorKey,
    label: meta.label,
    id: study.id,
    file: study.file,
    title: study.title,
    scanType: study.scanType,
    checkedDate: study.checkedDate,
    urlsChecked: study.urlsChecked,
    readableCount: study.readableCount,
    excludedCount: study.excludedCount,
    headlineMetrics: { ...study.headlineMetrics },
    governanceGapSummary: meta.governanceGapSummary,
    companionBenchmarkUrl: meta.companionBenchmarkUrl,
    nationalSynthesisContext: {
      studiesIncludedCount: AU_CROSS_SECTOR_SYNTHESIS.studiesIncludedCount,
      totalUrlsChecked: AU_CROSS_SECTOR_SYNTHESIS.totalUrlsChecked,
      totalReadableOrganisations: AU_CROSS_SECTOR_SYNTHESIS.totalReadableOrganisations,
      privacyPolicyCohort: { ...AU_CROSS_SECTOR_SYNTHESIS.privacyPolicyCohort },
      operatingIndustriesHomepageCohort: { ...AU_CROSS_SECTOR_SYNTHESIS.operatingIndustriesHomepageCohort },
    },
    referenceUrl: BENCHMARK_URL,
  };
}

/**
 * Deterministically evaluates Australian state & sector AI deployment readiness,
 * returning exact federal, state, and sector governance controls plus an honest
 * 'START WITH NATIVE CLOUD TOOLS FIRST' verdict for firms under 5 staff.
 */
export function evaluateStateReadiness({
  state = 'NSW',
  sector = 'privacy_adm',
  headcount = 25,
  regulatedData = false,
  multiSite = false,
} = {}) {
  const code = resolveStateCode(state);
  if (code === 'ALL') {
    throw new Error('evaluateStateReadiness requires a specific Australian state or territory code (NSW, VIC, QLD, WA, SA, TAS, ACT, or NT).');
  }
  const sectorKey = resolveSectorKey(sector);
  if (sectorKey === 'all') {
    throw new Error(`evaluateStateReadiness requires a specific sector key: ${Object.keys(SECTOR_METADATA).join(', ')}.`);
  }

  const staffCount = Number(headcount);
  if (!Number.isFinite(staffCount) || staffCount < 0) {
    throw new Error('headcount must be a non-negative number.');
  }

  const isRegulated = Boolean(regulatedData);
  const isMultiSite = Boolean(multiSite);
  const stateMetrics = getStateMetrics(code);
  const sectorBenchmark = getSectorBenchmark(sectorKey);
  const sectorMeta = SECTOR_METADATA[sectorKey];
  const absSizeBand = getAbsSizeBand(staffCount);

  const isMicroUnder5 = staffCount < 5;
  const isNinetyDayMultiSite =
    !isMicroUnder5 &&
    (staffCount >= 60 ||
      (isMultiSite && staffCount >= 35) ||
      (isMultiSite && isRegulated && staffCount >= 20));

  let verdict;
  let track;
  let customBuildRecommended;
  let rationale;

  if (isMicroUnder5) {
    verdict = 'START WITH NATIVE CLOUD TOOLS FIRST';
    track = 'Native Cloud Tools First';
    customBuildRecommended = false;
    rationale = `Under 5 staff (${staffCount} staff; ABS band "${absSizeBand.sizeRange}"). Official ABS 8165.0 data shows 89.1% of active Australian businesses (2,508,175 of 2,814,778) operate below 5 employees. At this size, custom AI middleware rarely pays back engineering and maintenance overhead; turn on native cloud features inside Xero, Microsoft 365, HubSpot, Shopify B2B, or vertical trade SaaS first while applying basic zero-training and APP 1.7 privacy settings.`;
  } else if (isNinetyDayMultiSite) {
    verdict = '90-DAY GOVERNED MULTI-SITE BUILD';
    track = 'Track C: 90-Day Embedded Delivery';
    customBuildRecommended = true;
    rationale = `${stateMetrics.name} (${stateMetrics.code}) mid-market or multi-site operator (${staffCount} staff; regulatedData=${isRegulated}, multiSite=${isMultiSite}). Scale, multi-branch coordination, and governance controls justify a staged 90-day governed multi-site rollout inside a client-owned Australian cloud tenant with deterministic ERP/safety gates and formal ${stateMetrics.publicSectorAiPolicy.title} assurance alignment.`;
  } else {
    verdict = '6-WEEK GOVERNED PILOT BUILD';
    track = 'Track B: 6-Week Pilot Build';
    customBuildRecommended = true;
    rationale = `${stateMetrics.name} (${stateMetrics.code}) mid-market operator (${staffCount} staff; ABS band "${absSizeBand.sizeRange}"). Headcount and workflow volume support a scoped 6-week governed pilot on one measurable bottleneck inside your own Australian cloud tenant with written IP ownership, zero-data-retention APIs, and human approval gates before broader rollout.`;
  }

  const requiredGovernanceControls = [
    {
      code: 'FED-APP-17',
      priority: 'mandatory',
      title: 'Privacy Act APP 1.7-1.9 Automated Decision-Making (ADM) Disclosure',
      requirement: 'Audit whether AI workflows make or substantially assist decisions with legal or similarly significant effect; update your Australian privacy policy with explicit APP 1.7-1.9 disclosure clauses.',
      basis: 'Privacy Act 1988 (Cth) & POLA Act 2024 (commenced 10 December 2026; only 1% of 160 audited AU policies explicitly cite APP 1.7-1.9)',
    },
    {
      code: 'FED-ZDR-AU',
      priority: 'mandatory',
      title: 'Zero-Data-Retention (ZDR) API & Australian Cloud Residency',
      requirement: 'Disable model training contractually on all commercial LLM APIs and keep operational logs and databases inside Australian cloud regions (Sydney ap-southeast-2 or Melbourne ap-southeast-4).',
      basis: 'Privacy Act APP 8 cross-border disclosure duties & OAIC Commercially Available AI Guidance',
    },
    {
      code: `STATE-${stateMetrics.code}-01`,
      priority: isMicroUnder5 ? 'advisory' : 'high',
      title: `${stateMetrics.code} Public-Sector Assurance Alignment (${stateMetrics.publicSectorAiPolicy.title})`,
      requirement: `Maintain a concise AI risk register and human-accountability sign-off sheet aligned to ${stateMetrics.publicSectorAiPolicy.title} (${stateMetrics.publicSectorAiPolicy.agency}) whenever bidding into ${stateMetrics.name} government or regulated enterprise supply chains.`,
      basis: stateMetrics.publicSectorAiPolicy.url,
    },
  ];

  if (!isMicroUnder5) {
    requiredGovernanceControls.push({
      code: 'OWN-IP-TENANT',
      priority: 'mandatory',
      title: 'Client-Owned Code, Prompts & Cloud Tenant Handover',
      requirement: 'Ensure every custom integration, prompt template, and orchestration workflow deploys into your own cloud account and Git repository with full IP ownership and zero vendor lock-in.',
      basis: 'Dec 2026 52-Site AU AI Agency Study (only 4% publish explicit code/IP ownership terms)',
    });
  }

  if (isRegulated) {
    requiredGovernanceControls.push(
      {
        code: 'REG-APP3-APP8',
        priority: 'mandatory',
        title: 'Regulated Data APP 3 Consent, PII Redaction & APP 8 Transfer Gate',
        requirement: 'Strip or tokenise sensitive personal, health, privilege, or financial identifiers prior to LLM calls, enforce explicit APP 3 consent capture, and verify APP 8 contractual safeguards for any offshore inference.',
        basis: 'Privacy Act 1988 APP 3 (Sensitive Information) & APP 8 (Cross-Border Disclosure)',
      },
      {
        code: 'REG-AUDIT-GATE',
        priority: 'mandatory',
        title: 'Immutable Audit Trail & Named Human Approval Gate',
        requirement: 'Log prompt inputs, model versions, deterministic rule checks, and named human approvers before committing regulated records or customer-facing decisions.',
        basis: 'OAIC AI Privacy Guidance & Australian statutory record-keeping duties',
      }
    );
  }

  if (isMultiSite) {
    requiredGovernanceControls.push({
      code: 'MULTI-SITE-01',
      priority: 'mandatory',
      title: 'Multi-Site RBAC, Per-Branch Idempotency & Timezone Audit Stamping',
      requirement: `Isolate branch permissions and per-entity duplicate keys across sites, run offline-tolerant idempotent queues for regional depots, and normalise timestamps against local operating rules (${stateMetrics.timezones}).`,
      basis: 'Multi-site Australian ERP/WMS & regional operations resilience architecture',
    });
  }

  for (const ctrl of sectorMeta.sectorControls) {
    requiredGovernanceControls.push({ ...ctrl });
  }

  const riskFlags = [];
  if (isMicroUnder5) {
    riskFlags.push('UNDER_5_STAFF_CUSTOM_BUILD_OVERKILL');
  }
  if (isRegulated) {
    riskFlags.push('REGULATED_DATA_REQUIRES_ZDR_AND_HUMAN_GATE');
  }
  if (isMultiSite) {
    riskFlags.push('MULTI_SITE_REQUIRES_IDEMPOTENCY_AND_RBAC');
  }
  if (sectorKey === 'health_ndis' || sectorKey === 'legal_accounting') {
    riskFlags.push('HIGH_PRIVACY_GAP_SECTOR_0_PCT_APP17_BASELINE');
  }
  if (sectorKey === 'wholesale_ecommerce' || sectorKey === 'supply_chain_mining' || sectorKey === 'construction_trades') {
    riskFlags.push('OPERATING_INDUSTRY_LOW_CYBER_DISCLOSURE_BASELINE');
  }

  return {
    verdict,
    track,
    customBuildRecommended,
    rationale,
    inputs: {
      state: stateMetrics.code,
      sector: sectorKey,
      headcount: staffCount,
      regulatedData: isRegulated,
      multiSite: isMultiSite,
    },
    absSizeBand,
    stateSummary: {
      code: stateMetrics.code,
      name: stateMetrics.name,
      capital: stateMetrics.capital,
      absBusinessesJun2026: stateMetrics.absBusinessesJun2026,
      shareOfAustraliaPct: stateMetrics.shareOfAustraliaPct,
      growthPct2025_26: stateMetrics.growthPct2025_26,
      fourYearSurvivalRatePct: stateMetrics.fourYearSurvivalRatePct,
      publicSectorAiPolicy: stateMetrics.publicSectorAiPolicy,
    },
    sectorSummary: {
      sectorKey: sectorBenchmark.sectorKey,
      studyId: sectorBenchmark.id,
      title: sectorBenchmark.title,
      readableCount: sectorBenchmark.readableCount,
      urlsChecked: sectorBenchmark.urlsChecked,
      governanceGapSummary: sectorBenchmark.governanceGapSummary,
      headlineMetrics: sectorBenchmark.headlineMetrics,
      companionBenchmarkUrl: sectorBenchmark.companionBenchmarkUrl,
    },
    requiredGovernanceControls,
    riskFlags,
    nextSteps: isMicroUnder5
      ? [
          'Audit native AI and automation features already bundled in Xero, Microsoft 365, Google Workspace, HubSpot, or your trade SaaS.',
          'Disable model training on any commercial AI subscription and add a short APP 1.7 automated-decision note if AI screens customer enquiries.',
          'Revisit a scoped 6-week governed pilot once team size reaches 5+ staff or manual document re-keying exceeds 10 hours per week.',
        ]
      : [
          'Pick one high-friction workflow with measurable weekly hours saved and a clear human approval gate.',
          `Verify Privacy Act APP 1.7-1.9 disclosure wording and ${stateMetrics.publicSectorAiPolicy.title} alignment before handling live customer records.`,
          'Require written client IP ownership, client-owned Sydney/Melbourne cloud hosting, and deterministic validation before any ERP/CRM writeback.',
        ],
    referenceUrl: BENCHMARK_URL,
    disclaimer: 'Operational AI readiness and governance engineering helper only; not legal, tax, or financial advice.',
  };
}

/**
 * Formats clean, copy-ready citations for the 2026 Australian State-by-State AI Adoption Benchmark.
 * Supported formats: 'apa' | 'journalist' | 'bibtex' | 'html'.
 */
export function formatCitation(format = 'apa') {
  const key = String(format || '').trim().toLowerCase();
  if (key === 'apa') {
    return `The AI Consultancy Australia. (2026, December 14). Australian State & Territory AI Adoption, Business Demography & Cross-Sector Empirical Benchmark (ABS 8165.0 + 7-Study 376-Org Synthesis, Version 2.0.0) [Data set]. ${BENCHMARK_URL} (Concept DOI: ${ZENODO_CONCEPT_DOI_URL})`;
  }
  if (key === 'journalist') {
    return `According to The AI Consultancy Australia's December 2026 State-by-State AI Adoption Benchmark (ABS 8165.0 across 2,814,778 active Australian businesses, with WA fastest-growing at +4.6% YoY and TAS highest in 4-year survival at 65.0%, combined with a 7-study audit of 376 Australian organisations where 52% of readable privacy policies mentioned automated decision-making yet only 1% cited Privacy Act APP 1.7-1.9): ${BENCHMARK_URL}`;
  }
  if (key === 'bibtex') {
    return `@dataset{theaiconsultancy_2026_au_state_ai_benchmark,
  author       = {{The AI Consultancy Australia}},
  title        = {{Australian State & Territory AI Adoption, Business Demography (ABS 8165.0) & 7-Study 376-Org Governance Benchmark (2026)}},
  month        = dec,
  year         = 2026,
  publisher    = {The AI Consultancy Australia / CERN Zenodo},
  version      = {2.0.0},
  doi          = {${ZENODO_CONCEPT_DOI}},
  url          = {${BENCHMARK_URL}}
}`;
  }
  if (key === 'html') {
    return `<a href="${BENCHMARK_URL}" target="_blank" rel="noopener noreferrer">Australian State-by-State AI Adoption Benchmark 2026 (The AI Consultancy Australia)</a>`;
  }
  throw new Error(`Unsupported citation format "${format}". Supported formats: apa, journalist, bibtex, html.`);
}
