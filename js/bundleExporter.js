/**
 * OpenNeuroScores — Active Patient Case Bundle Manager & Multi-Format Exporter
 * Supports 6 One-Click On-Call Bundle Presets and Zero-PHI Markdown, Plain Text,
 * CSV, JSON, and B&W Printable Admission Handover exports (#printable-report).
 */

import { SUBSPECIALTY_DOMAINS, getScoreById } from './scoresCatalog.js';
import { computeScore } from './scoreEngines.js';

export const ON_CALL_BUNDLE_PRESETS = Object.freeze([
  {
    id: 'severe-tbi-call',
    name: 'Severe TBI Call',
    caseIdDefault: 'TBI-CALL-01',
    subtitle: 'GCS-P · Rotterdam CT · Marshall CT · IMPACT Core · Denver BCVI',
    scenarioNote: 'High-velocity polytrauma with acute subdural/cisternal effacement & carotid intimal irregularity.',
    items: [
      { scoreId: 'gcs-p', inputs: { eye: '2', verbal: '1T', motor: '4', pupilsUnreactive: '1' } },
      { scoreId: 'rotterdam-ct', inputs: { cisterns: '1', shiftOver5: '1', edhAbsent: '1', tsahOrIvh: '1' } },
      { scoreId: 'marshall-ct', inputs: { pathologyAbsent: false, evacuatedMass: false, massOver25ml: true, cisterns: 'compressed', midlineShiftMm: 8 } },
      { scoreId: 'impact-core', inputs: { ageYears: 42, gcsMotor: '4', pupilsUnreactive: '1' } },
      { scoreId: 'denver-bcvi', inputs: { grade: 'II', vessel: 'carotid' } }
    ]
  },
  {
    id: 'asah-admission',
    name: 'aSAH Admission',
    caseIdDefault: 'SAH-ADMIT-02',
    subtitle: 'Hunt & Hess · WFNS · Fisher/mFisher · PHASES',
    scenarioNote: 'Aneurysmal subarachnoid hemorrhage admission workup with thick cisternal clot & IVH.',
    items: [
      { scoreId: 'hunt-hess', inputs: { grade: '3', seriousSystemicOrVasospasm: false } },
      { scoreId: 'wfns-sah', inputs: { gcs: 13, motorDeficit: true } },
      { scoreId: 'fisher-mfisher', inputs: { bloodLoad: 'thick', ivhPresent: true, ichPresent: false } },
      { scoreId: 'phases-aneurysm', inputs: { population: '0', hypertension: '1', ageGe70: '0', sizeBand: '3', earlierSah: '0', site: '4' } }
    ]
  },
  {
    id: 'acute-lvo-stroke',
    name: 'Acute LVO Stroke',
    caseIdDefault: 'STROKE-LVO-03',
    subtitle: 'NIHSS (15-Item) · ASPECTS · Expanded eTICI · mRS · ABCD2',
    scenarioNote: 'Left M1 LVO mechanical thrombectomy pathway from baseline NCCT to post-EVT reperfusion.',
    items: [
      { scoreId: 'nihss', inputs: { i1a: '0', i1b: '1', i1c: '0', i2: '1', i3: '1', i4: '2', i5a: '0', i5b: '4', i6a: '0', i6b: '3', i7: '0', i8: '1', i9: '2', i10: '1', i11: '0' } },
      { scoreId: 'aspects', inputs: { c: true, l: true, ic: false, i: true, m1: false, m2: false, m3: false, m4: false, m5: false, m6: false } },
      { scoreId: 'etici', inputs: { grade: '2c' } },
      { scoreId: 'mrs', inputs: { grade: '2' } },
      { scoreId: 'abcd2', inputs: { ageGe60: '1', bpGe140_90: '1', clinicalFeatures: '2', duration: '2', diabetes: '0' } }
    ]
  },
  {
    id: 'spinal-cord-trauma',
    name: 'Spinal Cord Trauma',
    caseIdDefault: 'SCI-TRAUMA-04',
    subtitle: 'ASIA/ISNCSCI · SLIC · TLICS · mJOA & Nurick',
    scenarioNote: 'Subaxial cervical flexion-distraction spinal cord injury with central/incomplete sparing.',
    items: [
      {
        scoreId: 'asia-isncsci',
        inputs: {
          c5R: '5', c5L: '5', c6R: '4', c6L: '4', c7R: '3', c7L: '3', c8R: '2', c8L: '2', t1R: '2', t1L: '2',
          l2R: '3', l2L: '3', l3R: '3', l3L: '3', l4R: '3', l4L: '3', l5R: '2', l5L: '2', s1R: '3', s1L: '3',
          sensoryIntactAll: false, sacralSensorySparing: true, vacPresent: true, motorSparingOver3Levels: true, halfKeyMusclesGe3: true
        }
      },
      { scoreId: 'slic', inputs: { morphology: '3', dlc: '2', neuro: '4' } },
      { scoreId: 'tlics', inputs: { morphology: '2', plc: '0', neuro: '0' } },
      { scoreId: 'mjoa-nurick', inputs: { ueMotor: '3', leMotor: '4', ueSensory: '2', sphincter: '2', nurickGrade: '3' } }
    ]
  },
  {
    id: 'spine-oncology-mdt',
    name: 'Spine Oncology MDT',
    caseIdDefault: 'SPINE-ONC-05',
    subtitle: 'SINS + Bilsky ESCC · KPS <-> ECOG · Molecular DS-GPA · SRS-Schwab',
    scenarioNote: 'Thoracic junctional metastasis with high-grade epidural compression & mechanical pain.',
    items: [
      { scoreId: 'sins-bilsky', inputs: { location: '3', pain: '3', boneLesion: '2', alignment: '2', collapse: '2', posterolateral: '1', bilsky: '2' } },
      { scoreId: 'kps-ecog', inputs: { direction: 'kps-to-ecog', kps: '80', ecog: '1' } },
      { scoreId: 'ds-gpa', inputs: { primaryType: 'nsclc-adeno', kpsBand: '70-80', ageBand: '<70', ecmPresent: true, bmCount: '1-4', molecularProfile: 'favorable' } },
      { scoreId: 'srs-schwab', inputs: { piDeg: 55, llDeg: 38, svaMm: 52, ptDeg: 23 } }
    ]
  },
  {
    id: 'pediatric-hydrocephalus',
    name: 'Pediatric Hydrocephalus',
    caseIdDefault: 'PED-HYDRO-06',
    subtitle: 'Kulkarni ETVSS · Evans & FOHR · Rotterdam pCMS',
    scenarioNote: 'Pediatric posterior fossa tumor causing obstructive triventricular hydrocephalus.',
    items: [
      { scoreId: 'kulkarni-etvss', inputs: { agePoints: '40', etiologyPoints: '30', prevShuntPoints: '10' } },
      { scoreId: 'evans-fohr', inputs: { frontalHornMm: 46, innerSkullMm: 124, occipitalHornMm: 68, biparietalInnerMm: 120 } },
      { scoreId: 'rotterdam-pcms', inputs: { brainstemInvasion: '35', mcpInvolvement: '20', scpInvasion: '10', sagittalDistGe058: '20' } }
    ]
  }
]);

const DOMAIN_NAME_MAP = new Map(SUBSPECIALTY_DOMAINS.map((d) => [d.id, d.name]));

export function buildBundleEntry(scoreId, rawInputs) {
  const scoreDef = getScoreById(scoreId);
  if (!scoreDef) return null;
  const result = computeScore(scoreId, rawInputs);
  return {
    scoreId: scoreDef.id,
    scoreName: scoreDef.name,
    domainId: scoreDef.domainId,
    domainName: DOMAIN_NAME_MAP.get(scoreDef.domainId) || scoreDef.domainId,
    total: result.total,
    gradeLabel: result.gradeLabel,
    severity: result.severity,
    mortalityOrOutcome: result.mortalityOrOutcome,
    actionSummary: result.actionSummary,
    inputsSummary: result.inputsSummary,
    reference: scoreDef.reference,
    timestampUtc: new Date().toISOString()
  };
}

export function buildPresetBundle(presetId) {
  const preset = ON_CALL_BUNDLE_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;
  const entries = preset.items
    .map((item) => buildBundleEntry(item.scoreId, item.inputs))
    .filter(Boolean);
  return {
    preset,
    entries
  };
}

export function formatBundleMarkdown(caseId, entries = [], activePresetName = '') {
  const safeId = caseId || 'UNASSIGNED-ZERO-PHI';
  const lines = [
    `# OpenNeuroScores — De-Identified Admission Bundle`,
    `- **De-Identified Case ID:** ${safeId}`,
    `- **Protocol / Preset:** ${activePresetName || 'Custom Clinical Bundle'}`,
    `- **Generated (UTC):** ${new Date().toISOString()}`,
    `- **Governance:** Non-SaMD Educational & Clinical Reference · Zero-PHI (no patient identity stored)`,
    ``,
    `| Domain | Score | Result | Grade / Classification | Outcome Benchmark | Action Summary |`,
    `| :--- | :--- | :--- | :--- | :--- | :--- |`
  ];

  if (entries.length === 0) {
    lines.push(`| — | *No scores pinned yet* | — | Pin any score from the 42-score workbench | — | — |`);
  } else {
    for (const e of entries) {
      lines.push(
        `| ${e.domainName} | **${e.scoreName}** | \`${e.total}\` | ${e.gradeLabel} | ${e.mortalityOrOutcome} | ${e.actionSummary} |`
      );
    }
  }

  return lines.join('\n');
}

export function formatBundlePlainText(caseId, entries = [], activePresetName = '') {
  const safeId = caseId || 'UNASSIGNED-ZERO-PHI';
  const lines = [
    `OPENNEUROSCORES DE-IDENTIFIED ADMISSION NOTE (NON-SAMD / ZERO-PHI)`,
    `Case ID: ${safeId}`,
    `Bundle Context: ${activePresetName || 'Custom Bundle'}`,
    `Timestamp (UTC): ${new Date().toISOString()}`,
    `------------------------------------------------------------------------`
  ];

  if (entries.length === 0) {
    lines.push('No scores pinned in active case bundle.');
  } else {
    entries.forEach((e, idx) => {
      lines.push(`${idx + 1}. ${e.scoreName} [${e.domainName}]`);
      lines.push(`   Result: ${e.total} | ${e.gradeLabel} (Severity: ${e.severity.toUpperCase()})`);
      lines.push(`   Outcome: ${e.mortalityOrOutcome}`);
      lines.push(`   Action: ${e.actionSummary}`);
      if (e.inputsSummary) lines.push(`   Inputs: ${e.inputsSummary}`);
    });
  }

  return lines.join('\n');
}

export function formatBundleCsv(caseId, entries = [], activePresetName = '') {
  const safeId = caseId || 'UNASSIGNED-ZERO-PHI';
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const header = 'DeIdentified_Case_ID,Bundle_Context,Domain,Score_ID,Score_Name,Total,Grade_Label,Severity,Outcome_Benchmark,Action_Summary,Inputs,Timestamp_UTC';
  const rows = entries.map((e) =>
    [
      safeId,
      activePresetName || 'Custom',
      e.domainName,
      e.scoreId,
      e.scoreName,
      e.total,
      e.gradeLabel,
      e.severity,
      e.mortalityOrOutcome,
      e.actionSummary,
      e.inputsSummary,
      e.timestampUtc
    ]
      .map(esc)
      .join(',')
  );
  return [header, ...rows].join('\n');
}

export function formatBundleJson(caseId, entries = [], activePresetName = '') {
  return JSON.stringify(
    {
      schema: 'open-neuroscores.v1',
      nonSaMD: true,
      zeroPhiVerified: true,
      caseId: caseId || 'UNASSIGNED-ZERO-PHI',
      bundleContext: activePresetName || 'Custom',
      exportedAtUtc: new Date().toISOString(),
      scoresCount: entries.length,
      scores: entries
    },
    null,
    2
  );
}

export function formatPrintableBundleHtml(caseId, entries = [], activePresetName = '') {
  const esc = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');

  const rowsHtml =
    entries.length > 0
      ? entries
          .map(
            (e, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${esc(e.scoreName)}</strong><br/><span style="font-size:8.5pt;">${esc(e.domainName)}</span></td>
            <td><strong>${esc(e.total)}</strong><br/>${esc(e.gradeLabel)}</td>
            <td>${esc(e.mortalityOrOutcome)}</td>
            <td>${esc(e.actionSummary)}</td>
          </tr>`
          )
          .join('')
      : '<tr><td colspan="5">No scores pinned in active case bundle. Pin scores or select an On-Call Preset before printing.</td></tr>';

  return `
    <div style="font-family: Georgia, 'Times New Roman', serif; color: #000000;">
      <h1 style="margin:0 0 4pt; font-size:16pt;">OpenNeuroScores — De-Identified Clinical Score Admission Bundle</h1>
      <p style="margin:0 0 8pt; font-size:9pt;">
        <strong>Non-SaMD Educational &amp; Clinical Reference Record · Zero-PHI (No Patient Identity Stored)</strong>
      </p>
      <p style="margin:0 0 8pt; font-size:10pt;">
        <strong>De-Identified Case ID:</strong> ${esc(caseId || 'UNASSIGNED')} &nbsp;|&nbsp;
        <strong>Bundle Protocol:</strong> ${esc(activePresetName || 'Custom')} &nbsp;|&nbsp;
        <strong>Generated (UTC):</strong> ${esc(new Date().toISOString())}
      </p>
      <table>
        <thead>
          <tr>
            <th style="width:28pt;">#</th>
            <th style="width:155pt;">Score &amp; Domain</th>
            <th style="width:130pt;">Result &amp; Grade</th>
            <th style="width:150pt;">Outcome / Risk Benchmark</th>
            <th>Clinical Action Summary</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <p style="margin:12pt 0 0; font-size:8.5pt;">
        Generated locally offline via OpenNeuroScores (https://prazg.github.io/open-neuroscores/ · MIT License © 2026 Dr Prajwal Ghimire).
      </p>
    </div>
  `;
}

/**
 * Exports active de-identified score bundle as an HL7 FHIR R4 Bundle (type: collection)
 * containing one Observation resource per pinned clinical score (Zero-PHI).
 */
export function formatBundleFhirR4(caseId, entries = [], activePresetName = '') {
  const safeCase = String(caseId || 'DEIDENTIFIED-CASE').trim();
  const timestamp = new Date().toISOString();
  const severityCodeMap = {
    ok: { code: 'N', display: 'Normal / Low Risk' },
    warn: { code: 'A', display: 'Abnormal / Intermediate Risk' },
    danger: { code: 'HH', display: 'Critical / High Risk' }
  };

  const bundle = {
    resourceType: 'Bundle',
    id: `open-neuroscores-${safeCase.toLowerCase().replace(/[^a-z0-9-]+/g, '-')}`,
    type: 'collection',
    timestamp,
    meta: {
      tag: [
        { system: 'https://prazg.github.io/open-neuroscores/', code: 'non-samd', display: 'Non-SaMD Educational & Reference Output' },
        { system: 'https://prazg.github.io/open-neuroscores/', code: 'zero-phi', display: 'De-Identified Zero-PHI Case Bundle' }
      ]
    },
    entry: entries.map((e, idx) => {
      const interp = severityCodeMap[e.severity] || severityCodeMap.warn;
      return {
        fullUrl: `urn:uuid:open-neuroscores-obs-${idx + 1}`,
        resource: {
          resourceType: 'Observation',
          id: `obs-${idx + 1}-${e.scoreId}`,
          status: 'final',
          category: [
            {
              coding: [
                {
                  system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                  code: 'survey',
                  display: 'Clinical Neurosurgical Score'
                }
              ]
            }
          ],
          code: {
            coding: [
              {
                system: 'https://prazg.github.io/open-neuroscores/scores',
                code: e.scoreId,
                display: e.scoreName
              }
            ],
            text: `${e.scoreName} (${e.domainName})`
          },
          subject: { display: safeCase },
          effectiveDateTime: timestamp,
          valueString: `${e.total} — ${e.gradeLabel}`,
          interpretation: [
            {
              coding: [
                {
                  system: 'http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',
                  code: interp.code,
                  display: interp.display
                }
              ]
            }
          ],
          note: [
            { text: `Inputs: ${e.inputsSummary || 'Default'}` },
            { text: `Outcome Benchmark: ${e.mortalityOrOutcome}` },
            { text: `Action Summary: ${e.actionSummary}` },
            ...(activePresetName ? [{ text: `Bundle Protocol: ${activePresetName}` }] : []),
            ...(e.pmid ? [{ text: `Evidence: https://pubmed.ncbi.nlm.nih.gov/${e.pmid}/` }] : [])
          ]
        }
      };
    })
  };
  return JSON.stringify(bundle, null, 2);
}

/**
 * Encodes a compact, zero-PHI de-identified handover state into URL-safe Base64 for #handover=<token>.
 */
export function encodeHandoverPayload({ caseId = 'NEURO-CALL-01', activeScoreId = '', activePresetName = '', entries = [] } = {}) {
  const compact = {
    v: 1,
    c: String(caseId || 'NEURO-CALL-01').slice(0, 40),
    s: String(activeScoreId || ''),
    p: String(activePresetName || '').slice(0, 60),
    e: entries.slice(0, 20).map((item) => [item.scoreId, item.inputs || {}])
  };
  const jsonStr = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(jsonStr);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/**
 * Decodes a URL-safe Base64 #handover=<token> payload safely; returns null if malformed.
 */
export function decodeHandoverPayload(token) {
  if (!token || typeof token !== 'string' || token.length > 16000) return null;
  try {
    const padded = token.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat((4 - (token.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) return null;
    return {
      caseId: typeof parsed.c === 'string' && parsed.c.trim() ? parsed.c.trim().slice(0, 40) : 'NEURO-CALL-01',
      activeScoreId: typeof parsed.s === 'string' ? parsed.s : '',
      activePresetName: typeof parsed.p === 'string' ? parsed.p.slice(0, 60) : '',
      entries: Array.isArray(parsed.e) ? parsed.e.slice(0, 20) : []
    };
  } catch {
    return null;
  }
}
