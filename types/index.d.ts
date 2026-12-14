export interface PublicSectorAiPolicy {
  title: string;
  agency: string;
  url: string;
  summary: string;
  httpStatus: number | null;
  finalUrl: string;
  liveVerified: boolean;
  note: string | null;
}

export interface StateMetricsResult {
  scope: 'STATE_TERRITORY';
  code: 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA' | 'TAS' | 'ACT' | 'NT';
  name: string;
  capital: string;
  timezones: string;
  absBusinessesJun2026: number;
  shareOfAustraliaPct: number;
  netChange2025_26: number;
  growthPct2025_26: number;
  entriesTotal2025_26: number;
  exitsTotal2025_26: number;
  entryRatePct2025_26: number;
  exitRatePct2025_26: number;
  fourYearSurvivalRatePct: number;
  nationalRanks: {
    byBusinesses: number;
    byYoYGrowth: number;
    byFourYearSurvival: number;
    outOf: number;
  };
  highlights: string[];
  industryStrengths: string[];
  relevantStudies: string[];
  publicSectorAiPolicy: PublicSectorAiPolicy;
  absComparison: {
    release: string;
    releasedDate: string;
    australiaTotalBusinessesJun2026: number;
    australiaAnnualGrowthPct2025_26: number;
    australiaFourYearSurvivalRatePct: number;
    growthVsNationalPctPts: number;
    survivalVsNationalPctPts: number;
  };
  stateConsultingUrl: string;
  referenceUrl: string;
}

export interface NationalMetricsResult {
  scope: 'NATIONAL';
  release: string;
  releasedDate: string;
  sourceUrl: string;
  dataCubeUrl: string;
  totalActivelyTradingBusinessesJun2026: number;
  totalEmployingBusinessesJun2026: number;
  totalNonEmployingBusinessesJun2026: number;
  netChange2025_26: number;
  annualGrowthPct2025_26: number;
  nationalFourYearSurvivalRatePct: number;
  otherTerritoriesUnknownJun2026: number;
  highlights: {
    largestBusinessShare: { code: string; absBusinessesJun2026: number; shareOfAustraliaPct: number };
    fastestYoYGrowth: { code: string; growthPct2025_26: number; netChange2025_26: number };
    highestFourYearSurvival: { code: string; fourYearSurvivalRatePct: number };
    belowFiveStaffSharePct: number;
  };
  states: Array<{
    code: string;
    name: string;
    capital: string;
    absBusinessesJun2026: number;
    shareOfAustraliaPct: number;
    netChange2025_26: number;
    growthPct2025_26: number;
    fourYearSurvivalRatePct: number;
    publicSectorAiPolicy: PublicSectorAiPolicy;
  }>;
  referenceUrl: string;
}

export interface GovernanceControl {
  code: string;
  priority: 'mandatory' | 'high' | 'advisory';
  title: string;
  requirement: string;
  basis: string;
}

export interface StateReadinessInput {
  state?: string;
  sector?: string;
  headcount?: number;
  regulatedData?: boolean;
  multiSite?: boolean;
}

export interface StateReadinessResult {
  verdict:
    | 'START WITH NATIVE CLOUD TOOLS FIRST'
    | '6-WEEK GOVERNED PILOT BUILD'
    | '90-DAY GOVERNED MULTI-SITE BUILD';
  track: string;
  customBuildRecommended: boolean;
  rationale: string;
  inputs: {
    state: string;
    sector: string;
    headcount: number;
    regulatedData: boolean;
    multiSite: boolean;
  };
  absSizeBand: {
    sizeRange: string;
    businessesJun2026: number;
    shareOfAustraliaPct: number;
    pctChange2025_26: number;
    entryRatePct2025_26: number;
    exitRatePct2025_26: number;
  };
  stateSummary: {
    code: string;
    name: string;
    capital: string;
    absBusinessesJun2026: number;
    shareOfAustraliaPct: number;
    growthPct2025_26: number;
    fourYearSurvivalRatePct: number;
    publicSectorAiPolicy: PublicSectorAiPolicy;
  };
  sectorSummary: {
    sectorKey: string;
    studyId: string;
    title: string;
    readableCount: number;
    urlsChecked: number;
    governanceGapSummary: string;
    headlineMetrics: Record<string, number>;
    companionBenchmarkUrl: string;
  };
  requiredGovernanceControls: GovernanceControl[];
  riskFlags: string[];
  nextSteps: string[];
  referenceUrl: string;
  disclaimer: string;
}

export type CitationFormat = 'apa' | 'journalist' | 'bibtex' | 'html';

export declare const BENCHMARK_URL: string;
export declare const HUB_URL: string;
export declare const ZENODO_CONCEPT_DOI: string;
export declare const ZENODO_CONCEPT_DOI_URL: string;
export declare const BENCHMARK_META: Readonly<Record<string, unknown>>;
export declare const ABS_NATIONAL_SNAPSHOT: Record<string, unknown>;
export declare const AU_STATES_LIST: Array<Record<string, unknown>>;
export declare const AU_FEDERAL_SOURCES: Array<Record<string, unknown>>;
export declare const AU_CROSS_SECTOR_SYNTHESIS: Record<string, unknown>;
export declare const AU_SECTOR_STUDIES: Array<Record<string, unknown>>;
export declare const SECTOR_METADATA: Readonly<Record<string, unknown>>;

export declare function getStateMetrics(stateCode: string): StateMetricsResult | NationalMetricsResult;
export declare function getSectorBenchmark(sectorKey: string): Record<string, unknown>;
export declare function evaluateStateReadiness(input?: StateReadinessInput): StateReadinessResult;
export declare function formatCitation(format?: CitationFormat): string;
