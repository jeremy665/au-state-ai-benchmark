import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  BENCHMARK_URL,
  BENCHMARK_META,
  ABS_NATIONAL_SNAPSHOT,
  AU_STATES_LIST,
  AU_CROSS_SECTOR_SYNTHESIS,
  getStateMetrics,
  getSectorBenchmark,
  evaluateStateReadiness,
  formatCitation,
} from '../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.resolve(__dirname, '../bin/cli.js');

test('ABS 8165.0 national snapshot and all 8 states/territories match exact official counts', () => {
  const national = getStateMetrics('ALL');
  assert.equal(national.scope, 'NATIONAL');
  assert.equal(national.totalActivelyTradingBusinessesJun2026, 2814778);
  assert.equal(national.annualGrowthPct2025_26, 3.1);
  assert.equal(national.nationalFourYearSurvivalRatePct, 61.9);
  assert.equal(national.states.length, 8);

  const expected = {
    NSW: { biz: 942658, share: 33.5, growth: 2.8, surv: 62 },
    VIC: { biz: 773986, share: 27.5, growth: 2.6, surv: 60.1 },
    QLD: { biz: 543277, share: 19.3, growth: 3.7, surv: 62.3 },
    WA:  { biz: 278520, share: 9.9,  growth: 4.6, surv: 63.6 },
    SA:  { biz: 174310, share: 6.2,  growth: 3.3, surv: 64.6 },
    TAS: { biz: 45094,  share: 1.6,  growth: 1.9, surv: 65 },
    ACT: { biz: 37785,  share: 1.3,  growth: 2.1, surv: 59.7 },
    NT:  { biz: 17440,  share: 0.6,  growth: 3.8, surv: 61.8 },
  };

  for (const [code, exp] of Object.entries(expected)) {
    const st = getStateMetrics(code);
    assert.equal(st.code, code);
    assert.equal(st.absBusinessesJun2026, exp.biz);
    assert.equal(st.shareOfAustraliaPct, exp.share);
    assert.equal(st.growthPct2025_26, exp.growth);
    assert.equal(st.fourYearSurvivalRatePct, exp.surv);
    assert.ok(st.publicSectorAiPolicy.title.length > 10);
    assert.ok(st.publicSectorAiPolicy.url.startsWith('https://'));
    assert.equal(st.referenceUrl, BENCHMARK_URL);
  }

  // Case-insensitive & city/name alias resolution
  assert.equal(getStateMetrics('perth').code, 'WA');
  assert.equal(getStateMetrics('New South Wales').code, 'NSW');
  assert.equal(getStateMetrics('hobart').code, 'TAS');
  assert.equal(getStateMetrics('WA').nationalRanks.byYoYGrowth, 1);
  assert.equal(getStateMetrics('TAS').nationalRanks.byFourYearSurvival, 1);
  assert.equal(getStateMetrics('NSW').nationalRanks.byBusinesses, 1);
  assert.throws(() => getStateMetrics('INVALID'), /Unknown Australian state/);
});

test('getSectorBenchmark returns exact audited 7-study 376-org governance metrics', () => {
  const all = getSectorBenchmark('all');
  assert.equal(all.studiesIncludedCount, 7);
  assert.equal(all.totalUrlsChecked, 503);
  assert.equal(all.totalReadableOrganisations, 376);
  assert.equal(all.privacyPolicyCohort.readablePolicies, 160);
  assert.equal(all.privacyPolicyCohort.admDisclosurePct, 52);
  assert.equal(all.privacyPolicyCohort.explicitApp17_19Pct, 1);
  assert.equal(all.operatingIndustriesHomepageCohort.readableSites, 164);
  assert.equal(all.operatingIndustriesHomepageCohort.mentionsAiOrAutoPct, 25);
  assert.equal(all.operatingIndustriesHomepageCohort.mentionsAuPrivacyOrCyberPct, 5);
  assert.equal(all.studies.length, 7);

  const health = getSectorBenchmark('health_ndis');
  assert.equal(health.readableCount, 58);
  assert.equal(health.headlineMetrics.citesApp17_19Pct, 0);
  assert.equal(health.headlineMetrics.commitsZeroTrainingPct, 12);

  const wholesale = getSectorBenchmark('wholesale');
  assert.equal(wholesale.id, 'au-wholesale-ecom-study-2026');
  assert.equal(wholesale.readableCount, 51);
  assert.equal(wholesale.headlineMetrics.mentionsAiOrAutoOrderingPct, 12);
  assert.equal(wholesale.headlineMetrics.mentionsPrivacyActOrCyberSecurityPct, 4);

  const agencies = getSectorBenchmark('au-ai-agencies-study-2026');
  assert.equal(agencies.readableCount, 52);
  assert.equal(agencies.headlineMetrics.explicitCodeOrIpOwnershipPct, 4);

  assert.throws(() => getSectorBenchmark('unknown_sector'), /Unknown sector key/);
});

test('evaluateStateReadiness gives honest <5 staff Native Cloud Tools First verdict', () => {
  const res = evaluateStateReadiness({
    state: 'SA',
    sector: 'legal_accounting',
    headcount: 3,
    regulatedData: true,
    multiSite: false,
  });
  assert.equal(res.verdict, 'START WITH NATIVE CLOUD TOOLS FIRST');
  assert.equal(res.track, 'Native Cloud Tools First');
  assert.equal(res.customBuildRecommended, false);
  assert.equal(res.absSizeBand.sizeRange, '1-4');
  assert.ok(res.riskFlags.includes('UNDER_5_STAFF_CUSTOM_BUILD_OVERKILL'));
  assert.ok(res.requiredGovernanceControls.some((c) => c.code === 'FED-APP-17'));
  assert.ok(res.requiredGovernanceControls.some((c) => c.code === 'STATE-SA-01'));
  assert.ok(res.requiredGovernanceControls.some((c) => c.code === 'REG-APP3-APP8'));

  // Sole trader (0 employees) also receives honest Native Cloud Tools First verdict
  const sole = evaluateStateReadiness({ state: 'TAS', sector: 'construction', headcount: 0 });
  assert.equal(sole.verdict, 'START WITH NATIVE CLOUD TOOLS FIRST');
  assert.equal(sole.absSizeBand.sizeRange, 'Non-employing');
});

test('evaluateStateReadiness distinguishes 6-Week Pilot vs 90-Day Multi-Site builds cleanly', () => {
  const pilot = evaluateStateReadiness({
    state: 'NSW',
    sector: 'privacy_adm',
    headcount: 25,
    regulatedData: true,
    multiSite: false,
  });
  assert.equal(pilot.verdict, '6-WEEK GOVERNED PILOT BUILD');
  assert.equal(pilot.track, 'Track B: 6-Week Pilot Build');
  assert.equal(pilot.customBuildRecommended, true);
  assert.ok(pilot.requiredGovernanceControls.some((c) => c.code === 'OWN-IP-TENANT'));
  assert.ok(pilot.requiredGovernanceControls.some((c) => c.code === 'STATE-NSW-01'));

  const multi = evaluateStateReadiness({
    state: 'WA',
    sector: 'supply_chain_mining',
    headcount: 45,
    regulatedData: true,
    multiSite: true,
  });
  assert.equal(multi.verdict, '90-DAY GOVERNED MULTI-SITE BUILD');
  assert.equal(multi.track, 'Track C: 90-Day Embedded Delivery');
  assert.equal(multi.customBuildRecommended, true);
  assert.ok(multi.requiredGovernanceControls.some((c) => c.code === 'MULTI-SITE-01'));
  assert.ok(multi.requiredGovernanceControls.some((c) => c.code === 'SEC-SCM-01'));
  assert.ok(multi.requiredGovernanceControls.some((c) => c.code === 'STATE-WA-01'));

  assert.throws(() => evaluateStateReadiness({ state: 'ALL', sector: 'privacy_adm', headcount: 20 }));
  assert.throws(() => evaluateStateReadiness({ state: 'NSW', sector: 'all', headcount: 20 }));
  assert.throws(() => evaluateStateReadiness({ state: 'NSW', sector: 'privacy_adm', headcount: -1 }));
});

test('formatCitation outputs valid APA, journalist, BibTeX, and HTML strings without em dashes', () => {
  for (const fmt of ['apa', 'journalist', 'bibtex', 'html']) {
    const out = formatCitation(fmt);
    assert.ok(out.includes(BENCHMARK_URL), `${fmt} must include Asset #9 URL`);
    assert.equal(out.includes('\u2014'), false, `${fmt} must contain zero em dashes`);
  }
  assert.ok(formatCitation('apa').includes('10.5281/zenodo.25075440'));
  assert.ok(formatCitation('journalist').includes('2,814,778'));
  assert.ok(formatCitation('bibtex').startsWith('@dataset{'));
  assert.ok(formatCitation('html').includes('rel="noopener noreferrer"'));
  assert.throws(() => formatCitation('mla'), /Unsupported citation format/);
});

test('CLI executes end-to-end across state, sector, evaluate, citation, and version flags', () => {
  const ver = execFileSync(process.execPath, [CLI_PATH, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, BENCHMARK_META.version);

  const stateJson = JSON.parse(
    execFileSync(process.execPath, [CLI_PATH, '--state', 'WA', '--json'], { encoding: 'utf8' })
  );
  assert.equal(stateJson.code, 'WA');
  assert.equal(stateJson.absBusinessesJun2026, 278520);
  assert.equal(stateJson.growthPct2025_26, 4.6);

  const evalJson = JSON.parse(
    execFileSync(process.execPath, [CLI_PATH, '--evaluate', '--state', 'SA', '--sector', 'legal_accounting', '--headcount', '3', '--json'], { encoding: 'utf8' })
  );
  assert.equal(evalJson.verdict, 'START WITH NATIVE CLOUD TOOLS FIRST');

  const cite = execFileSync(process.execPath, [CLI_PATH, '--citation', 'html'], { encoding: 'utf8' }).trim();
  assert.ok(cite.includes(BENCHMARK_URL));
  assert.equal(ABS_NATIONAL_SNAPSHOT.totalActivelyTradingBusinessesJun2026, 2814778);
  assert.equal(AU_STATES_LIST.length, 8);
  assert.equal(AU_CROSS_SECTOR_SYNTHESIS.totalReadableOrganisations, 376);
});
