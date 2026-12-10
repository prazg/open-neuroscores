/**
 * OpenNeuroScores — Deterministic Computation Engines for All 42 Clinical Calculators
 * Returns strictly { total, gradeLabel, severity, mortalityOrOutcome, actionSummary, inputsSummary }
 * where severity is 'ok' | 'warn' | 'danger'. Zero stubs.
 */

import { getDefaultInputs, getScoreById } from './scoresCatalog.js';

function num(val, fallback = 0) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function intVal(val, fallback = 0) {
  const n = parseInt(String(val), 10);
  return Number.isFinite(n) ? n : fallback;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmtInputsSummary(scoreDef, merged) {
  if (!scoreDef || !Array.isArray(scoreDef.inputs)) return '';
  const parts = [];
  for (const inp of scoreDef.inputs.slice(0, 6)) {
    const raw = merged[inp.id];
    if (inp.type === 'checkbox') {
      if (raw) parts.push(`${inp.label.split('(')[0].trim()}: Yes`);
    } else {
      parts.push(`${inp.label.split('(')[0].trim()}=${raw}`);
    }
  }
  if (scoreDef.inputs.length > 6) {
    parts.push(`+${scoreDef.inputs.length - 6} fields`);
  }
  return parts.join('; ');
}

const SCORE_ENGINE_MAP = {
  // 1. TRAUMA & NEURO-ICU (7)
  'gcs-p': (inp) => {
    const e = clamp(intVal(inp.eye, 4), 1, 4);
    const isIntubated = String(inp.verbal) === '1T';
    const vNum = isIntubated ? 1 : clamp(intVal(inp.verbal, 5), 1, 5);
    const m = clamp(intVal(inp.motor, 6), 1, 6);
    const prs = clamp(intVal(inp.pupilsUnreactive, 0), 0, 2);
    const gcs = e + vNum + m;
    const gcsp = clamp(gcs - prs, 1, 15);
    const vText = isIntubated ? '1T' : String(vNum);
    let severity = 'ok';
    let band = 'Mild TBI Range (GCS-P 13–15)';
    let outcome = 'Low acute neurological mortality (~2%–5%)';
    let action = 'Serial neuro checks; apply Canadian CT Head Rule / local mild TBI observation protocol.';
    if (gcsp <= 8) {
      severity = 'danger';
      band = 'Severe TBI / Coma (GCS-P <= 8)';
      outcome = gcsp <= 3 ? 'High 6-month mortality (~50%–75%) per CRASH/IMPACT' : 'Substantial morbidity & ICP risk (~25%–45% mortality)';
      action = 'Immediate airway protection (if not intubated), head-of-bed 30°, normocapnia, urgent CT, and neurosurgical ICP/evacuation evaluation.';
    } else if (gcsp <= 12) {
      severity = 'warn';
      band = 'Moderate TBI Range (GCS-P 9–12)';
      outcome = 'Intermediate 6-month risk (~10%–20% unfavorable)';
      action = 'Urgent non-contrast head CT, ICU/HDU admission, Q1h neuro observations, and neurosurgical review.';
    }
    return {
      total: `${gcsp} (GCS ${gcs}${isIntubated ? 'T' : ''} - PRS ${prs})`,
      gradeLabel: `E${e} V${vText} M${m} · ${band}`,
      severity,
      mortalityOrOutcome: outcome,
      actionSummary: action
    };
  },

  'marshall-ct': (inp) => {
    const noPath = Boolean(inp.pathologyAbsent);
    const evac = Boolean(inp.evacuatedMass);
    const mass25 = Boolean(inp.massOver25ml);
    const cisterns = String(inp.cisterns || 'normal');
    const shift = Math.max(0, num(inp.midlineShiftMm, 0));

    let cls = 'II';
    let desc = 'Diffuse Injury II (Cisterns present, shift <= 5 mm, no lesion > 25 mL)';
    let mort = '~13.5% TCDB mortality';
    let severity = 'warn';
    let action = 'Close neuro-ICU monitoring, repeat CT at 6–24 h, avoid hypotension/hypoxia.';

    if (evac) {
      cls = 'V';
      desc = 'Evacuated Mass Lesion V (Surgically evacuated lesion)';
      mort = '~38.8% TCDB mortality';
      severity = 'warn';
      action = 'Postoperative ICP/CPP targeting (CPP 60–70 mmHg), coagulopathy reversal, and early post-op CT.';
    } else if (mass25) {
      cls = 'VI';
      desc = 'Non-Evacuated Mass Lesion VI (High/mixed density lesion > 25 mL)';
      mort = '~52.8% TCDB mortality';
      severity = 'danger';
      action = 'Urgent neurosurgical evaluation for craniotomy / craniectomy evacuation.';
    } else if (shift > 5) {
      cls = 'IV';
      desc = 'Diffuse Injury IV (Midline shift > 5 mm, no lesion > 25 mL)';
      mort = '~56.2% TCDB mortality';
      severity = 'danger';
      action = 'High herniation risk; urgent hyperosmolar therapy, ICP control, and surgical decompression assessment.';
    } else if (cisterns === 'compressed' || cisterns === 'absent') {
      cls = 'III';
      desc = 'Diffuse Injury III (Swelling — cisterns compressed/absent, shift <= 5 mm)';
      mort = '~34.0% TCDB mortality';
      severity = 'danger';
      action = 'Aggressive Tier 1–2 ICP therapy; monitor for malignant brain swelling.';
    } else if (noPath) {
      cls = 'I';
      desc = 'Diffuse Injury I (No visible intracranial pathology on CT)';
      mort = '~9.6% TCDB mortality';
      severity = 'ok';
      action = 'Observe clinically; correlate with GCS and extracranial injury burden.';
    }
    return {
      total: `Class ${cls}`,
      gradeLabel: desc,
      severity,
      mortalityOrOutcome: mort,
      actionSummary: action
    };
  },

  'rotterdam-ct': (inp) => {
    const score = 1 + intVal(inp.cisterns, 0) + intVal(inp.shiftOver5, 0) + intVal(inp.edhAbsent, 1) + intVal(inp.tsahOrIvh, 0);
    const clamped = clamp(score, 1, 6);
    const mortMap = { 1: '0%', 2: '7%', 3: '16%', 4: '26%', 5: '53%', 6: '61%' };
    const severity = clamped >= 4 ? 'danger' : clamped >= 3 ? 'warn' : 'ok';
    return {
      total: `${clamped} / 6`,
      gradeLabel: `Rotterdam CT Score ${clamped}`,
      severity,
      mortalityOrOutcome: `Estimated 6-month mortality: ${mortMap[clamped]} (Maas 2005)`,
      actionSummary:
        clamped >= 4
          ? 'High intracranial hypertension risk; institute Tiered ICP/CPP protocol and urgent neurosurgical review.'
          : clamped === 3
            ? 'Moderate CT burden; close serial neuro checks and follow-up interval CT.'
            : 'Low initial CT mortality burden; manage per GCS trajectory.'
    };
  },

  'four-coma': (inp) => {
    const e = clamp(intVal(inp.eye, 4), 0, 4);
    const m = clamp(intVal(inp.motor, 4), 0, 4);
    const b = clamp(intVal(inp.brainstem, 4), 0, 4);
    const r = clamp(intVal(inp.respiration, 4), 0, 4);
    const total = e + m + b + r;
    const lockedInPattern = e >= 3 && m === 0 && b === 4 && r >= 3;
    const severity = total <= 8 || b <= 1 ? 'danger' : total <= 12 ? 'warn' : 'ok';
    let gradeLabel = `E${e} M${m} B${b} R${r} (${total}/16)`;
    if (lockedInPattern) gradeLabel += ' · Check Locked-In Pattern';
    return {
      total: `${total} / 16`,
      gradeLabel,
      severity,
      mortalityOrOutcome:
        total <= 4
          ? 'Very high in-hospital mortality (>70% in Wijdicks 2005 validation)'
          : total <= 8
            ? 'Severe coma / elevated ICU mortality risk'
            : total <= 12
              ? 'Moderate neurological impairment'
              : 'Mild or intact consciousness',
      actionSummary: lockedInPattern
        ? 'Alert: vertical eye tracking with absent motor response suggests pontine Locked-In Syndrome — verify vertical gaze commands!'
        : b <= 1
          ? 'Critical brainstem reflex loss: evaluate immediately for herniation, metabolic/sedative confounders, or brainstem ischemia.'
          : 'Track serial E-M-B-R subscores for intubated ICU patients.'
    };
  },

  'impact-core': (inp) => {
    const age = clamp(num(inp.ageYears, 45), 14, 110);
    const motor = clamp(intVal(inp.gcsMotor, 5), 1, 6);
    const pupils = clamp(intVal(inp.pupilsUnreactive, 0), 0, 2);

    // Steyerberg 2008 PLoS Med (Table 4) IMPACT Core integer chart (0–15 point scale):
    // Age: <30: 0, 30–39: 1, 40–49: 2, 50–59: 3, 60–69: 4, >=70: 5
    const agePts = age >= 70 ? 5 : age >= 60 ? 4 : age >= 50 ? 3 : age >= 40 ? 2 : age >= 30 ? 1 : 0;
    // Motor: 5–6: 0, 4: 2, 3: 4, 1–2: 6
    const motorMap = { 6: 0, 5: 0, 4: 2, 3: 4, 2: 6, 1: 6 };
    const motorPts = motorMap[motor] ?? 0;
    // Pupils: both reactive: 0, one reactive: 2, neither reactive: 4
    const pupilPts = pupils === 2 ? 4 : pupils === 1 ? 2 : 0;
    const sumScore = clamp(agePts + motorPts + pupilPts, 0, 15);

    const lpMort = -2.55 + 0.275 * sumScore;
    const lpUnfav = -1.62 + 0.299 * sumScore;
    const pMort = Math.round((100 / (1 + Math.exp(-lpMort))) * 10) / 10;
    const pUnfav = Math.round((100 / (1 + Math.exp(-lpUnfav))) * 10) / 10;

    const severity = pMort >= 35 || sumScore >= 9 ? 'danger' : pMort >= 18 || sumScore >= 5 ? 'warn' : 'ok';
    return {
      total: `Sum ${sumScore} / 15`,
      gradeLabel: `6-Mo Mortality ${pMort}% · Unfavorable ${pUnfav}%`,
      severity,
      mortalityOrOutcome: `Predicted 6-mo mortality: ${pMort}% | Unfavorable GOS (1–3): ${pUnfav}% (Age +${agePts}, Motor +${motorPts}, Pupils +${pupilPts})`,
      actionSummary: 'Population-level benchmark (Steyerberg IMPACT Core 0–15 scale, GCS <= 12); never use in isolation to withhold acute care.'
    };
  },

  'denver-bcvi': (inp) => {
    const grade = String(inp.grade || 'I');
    const vessel = String(inp.vessel || 'carotid');
    const strokeTable = {
      I: { carotid: '~3%–8%', vertebral: '~6%–19%', sev: 'warn', act: 'Initiate aspirin 81–325 mg or heparin infusion if no bleeding contraindication; repeat CTA at 7–10 days.' },
      II: { carotid: '~11%–14%', vertebral: '~14%–40%', sev: 'warn', act: 'Systemic heparin or antiplatelet therapy; close neuro-observation and 7–10d repeat CTA.' },
      III: { carotid: '~33%–44%', vertebral: '~13%–26%', sev: 'danger', act: 'Antithrombotic therapy + Neuro-IR / vascular surgery consult for endovascular stenting/coiling if enlarging or symptomatic.' },
      IV: { carotid: '~44%–56%', vertebral: '~28%–33%', sev: 'danger', act: 'Urgent stroke/neuro-IR review; systemic antithrombotic therapy to prevent distal propagation.' },
      V: { carotid: '~100% fatal if untreated', vertebral: '~high fatal/stroke', sev: 'danger', act: 'EMERGENT surgical or endovascular vessel repair/sacrifice + airway/hemorrhage resuscitation.' }
    };
    const row = strokeTable[grade] || strokeTable.I;
    return {
      total: `Denver Grade ${grade}`,
      gradeLabel: `${vessel === 'carotid' ? 'Carotid' : 'Vertebral'} BCVI Grade ${grade}`,
      severity: row.sev,
      mortalityOrOutcome: `Untreated ischemic stroke risk (${vessel}): ${row[vessel]}`,
      actionSummary: row.act
    };
  },

  'oslo-csdh': (inp) => {
    const score = intVal(inp.ctAppearance, 0) + intVal(inp.preopVolOver130, 0) + intVal(inp.postopCavity, 0);
    const total = clamp(score, 0, 5);
    let risk = '0%';
    let tier = 'Low Risk (0 pts)';
    let sev = 'ok';
    if (total === 5) {
      risk = '~63%';
      tier = 'High Recurrence Risk (5 pts)';
      sev = 'danger';
    } else if (total >= 3) {
      risk = '~30%';
      tier = 'Moderate-High Risk (3–4 pts)';
      sev = 'warn';
    } else if (total >= 1) {
      risk = '~6%';
      tier = 'Low-Moderate Risk (1–2 pts)';
      sev = 'ok';
    }
    return {
      total: `${total} / 5`,
      gradeLabel: tier,
      severity: sev,
      mortalityOrOutcome: `Predicted recurrence requiring reoperation (RrR): ${risk}`,
      actionSummary:
        total >= 3
          ? 'Elevated recurrence risk: ensure adequate subdural drain duration (24–48h), neutral/flat positioning per protocol, and scheduled 2–4 wk CT follow-up (or MMA embolization trial consideration).'
          : 'Standard post-burr-hole drain removal and clinical follow-up.'
    };
  },

  // 2. CEREBROVASCULAR & HEMORRHAGE (8)
  'hunt-hess': (inp) => {
    let g = clamp(intVal(inp.grade, 2), 1, 5);
    const mod = Boolean(inp.seriousSystemicOrVasospasm);
    if (mod && g < 5) g += 1;
    const roman = ['I', 'II', 'III', 'IV', 'V'][g - 1];
    const mortMap = { 1: '~1%–5%', 2: '~5%–10%', 3: '~15%–20%', 4: '~30%–40%', 5: '~70%–90%' };
    const sev = g >= 4 ? 'danger' : g >= 3 ? 'warn' : 'ok';
    return {
      total: `Grade ${roman}`,
      gradeLabel: `Hunt & Hess Grade ${roman}${mod ? ' (+1 modifier applied)' : ''}`,
      severity: sev,
      mortalityOrOutcome: `Historical surgical/ICU mortality: ${mortMap[g]}`,
      actionSummary:
        g >= 3
          ? 'Admit to Neuro-ICU, secure airway if drowsy/stuporous, nimodipine 60 mg q4h, urgent CTA/DSA & early aneurysm securing; EVD if hydrocephalus.'
          : 'Nimodipine prophylaxis, SBP control (<160 mmHg pre-securing), and early microsurgical clipping or endovascular coiling.'
    };
  },

  'wfns-sah': (inp) => {
    const gcs = clamp(intVal(inp.gcs, 15), 3, 15);
    const deficit = Boolean(inp.motorDeficit);
    let grade = 1;
    if (gcs <= 6) grade = 5;
    else if (gcs <= 12) grade = 4;
    else if (gcs <= 14 && deficit) grade = 3;
    else if (gcs <= 14 && !deficit) grade = 2;
    else grade = 1;
    const roman = ['I', 'II', 'III', 'IV', 'V'][grade - 1];
    const sev = grade >= 4 ? 'danger' : grade >= 3 ? 'warn' : 'ok';
    const outcomes = {
      1: 'Good outcome ~80%–90% (mortality ~5%)',
      2: 'Good outcome ~70%–80% (mortality ~10%)',
      3: 'Moderate disability risk (good outcome ~55%)',
      4: 'High disability/mortality (~30%–45% mortality)',
      5: 'Poor prognosis (~60%–80% mortality)'
    };
    return {
      total: `WFNS ${roman}`,
      gradeLabel: `WFNS Grade ${roman} (GCS ${gcs}, Motor Deficit: ${deficit ? 'Yes' : 'No'})`,
      severity: sev,
      mortalityOrOutcome: outcomes[grade],
      actionSummary:
        grade >= 4
          ? 'Poor-grade aSAH: urgent ICU airway/EVD resuscitation; do not delay early aneurysm obliteration if brain stem reflexes intact.'
          : 'Early aneurysm obliteration (<24–72h), oral nimodipine, and euvolemia maintenance.'
    };
  },

  'fisher-mfisher': (inp) => {
    const load = String(inp.bloodLoad || 'thin');
    const ivh = Boolean(inp.ivhPresent);
    const ich = Boolean(inp.ichPresent);

    let origFisher = 1;
    if (load === 'thick' && !ivh && !ich) origFisher = 3;
    else if (ivh || ich) origFisher = 4;
    else if (load === 'thin') origFisher = 2;
    else origFisher = 1;

    let modFisher = 0;
    if (load === 'none' && !ivh) modFisher = 0;
    else if (load === 'thin' && !ivh) modFisher = 1;
    else if (load === 'thin' && ivh) modFisher = 2;
    else if (load === 'thick' && !ivh) modFisher = 3;
    else if (load === 'thick' && ivh) modFisher = 4;
    else if (load === 'none' && ivh) modFisher = 2;

    const vasospasmRates = { 0: '0%', 1: '24%', 2: '33%', 3: '33%', 4: '40%' };
    const pureIchCaveat = load === 'none' && ich && !ivh;
    const sev = modFisher >= 3 ? 'danger' : modFisher >= 1 || pureIchCaveat ? 'warn' : 'ok';
    return {
      total: `mFisher ${modFisher} (Orig ${origFisher})`,
      gradeLabel: `Modified Fisher ${modFisher} · Original Fisher ${origFisher}`,
      severity: sev,
      mortalityOrOutcome: pureIchCaveat
        ? 'mFisher 0 applies only to cisternal/IVH SAH vasospasm risk; isolated parenchymal ICH (Orig Fisher 4) requires ICH Score triage'
        : `Symptomatic vasospasm risk (Frontera 2006): ${vasospasmRates[modFisher]}`,
      actionSummary: pureIchCaveat
        ? 'Isolated parenchymal ICH without SAH/IVH: score with ICH Score & evaluate mass effect rather than relying on mFisher 0.'
        : modFisher >= 3
          ? 'High DCI/vasospasm vigilance (Days 3–14): daily TCDs, strict euvolemia, nimodipine, low threshold for CTA/DSA angioplasty.'
          : 'Routine nimodipine 60 mg q4h and daily clinical/TCD vasospasm surveillance.'
    };
  },

  'ich-score': (inp) => {
    const score = clamp(
      intVal(inp.gcsBand, 0) + intVal(inp.volumeGe30, 0) + intVal(inp.ivh, 0) + intVal(inp.infratentorial, 0) + intVal(inp.ageGe80, 0),
      0,
      6
    );
    const mortMap = { 0: '0%', 1: '13%', 2: '26%', 3: '72%', 4: '97%', 5: '100%', 6: '100%' };
    const sev = score >= 3 ? 'danger' : score >= 2 ? 'warn' : 'ok';
    return {
      total: `${score} / 6`,
      gradeLabel: `Hemphill ICH Score ${score}`,
      severity: sev,
      mortalityOrOutcome: `30-day mortality (Hemphill 2001): ${mortMap[score]}`,
      actionSummary:
        score >= 3
          ? 'High 30-day mortality risk; urgent BP control (<140 mmHg), anticoagulation reversal, EVD/posterior fossa decompression if indicated, avoid premature DNR within first 24–48h.'
          : 'Intensive BP lowering, anticoagulation reversal, glucose/fever control, and serial imaging at 6h.'
    };
  },

  'func-score': (inp) => {
    const score = clamp(
      intVal(inp.volumeBand, 4) +
        intVal(inp.ageBand, 2) +
        intVal(inp.location, 2) +
        intVal(inp.gcsGe9, 2) +
        intVal(inp.noPreIchCogImpairment, 1),
      0,
      11
    );
    let prob = '0%';
    let sev = 'danger';
    let tier = 'Very Low Functional Recovery (0–4)';
    if (score >= 9) {
      prob = '~66%–82%';
      sev = 'ok';
      tier = 'High Independence Likelihood (9–11)';
    } else if (score >= 8) {
      prob = '~48%';
      sev = 'ok';
      tier = 'Moderate-High Independence (8)';
    } else if (score >= 5) {
      prob = '~13%–29%';
      sev = 'warn';
      tier = 'Intermediate Recovery Likelihood (5–7)';
    }
    return {
      total: `${score} / 11`,
      gradeLabel: tier,
      severity: sev,
      mortalityOrOutcome: `90-day functional independence (GOS >= 4): ${prob} (Rost 2008)`,
      actionSummary: 'Supports family counseling & rehab expectation-setting alongside active care-bundle stabilization.'
    };
  },

  'phases-aneurysm': (inp) => {
    const score =
      intVal(inp.population, 0) +
      intVal(inp.hypertension, 0) +
      intVal(inp.ageGe70, 0) +
      intVal(inp.sizeBand, 0) +
      intVal(inp.earlierSah, 0) +
      intVal(inp.site, 0);
    const riskCurve = {
      0: '0.4%', 1: '0.4%', 2: '0.4%', 3: '0.7%', 4: '0.9%', 5: '1.3%',
      6: '1.7%', 7: '2.4%', 8: '3.2%', 9: '4.3%', 10: '5.3%', 11: '7.2%'
    };
    const risk = score >= 12 ? '17.8%' : riskCurve[score] || '0.4%';
    const sev = score >= 9 ? 'danger' : score >= 5 ? 'warn' : 'ok';
    return {
      total: `${score} pts`,
      gradeLabel: `PHASES Score ${score} (5-Yr Risk ${risk})`,
      severity: sev,
      mortalityOrOutcome: `5-year absolute rupture risk (Greving 2014): ${risk}`,
      actionSummary:
        score >= 9
          ? 'Substantial 5-year rupture risk: neurovascular MDT evaluation strongly favors prophylactic clipping/coiling/flow diversion.'
          : score >= 5
            ? 'Intermediate rupture risk: weigh aneurysm morphology (blebs/aspect ratio), life expectancy, and treatment risk.'
            : 'Low 5-year rupture risk: serial CTA/MRA surveillance + strict smoking cessation and BP control.'
    };
  },

  'sm-lawton-young': (inp) => {
    const sm = clamp(intVal(inp.sizeBand, 1) + intVal(inp.eloquence, 0) + intVal(inp.deepVenous, 0), 1, 5);
    const ly = clamp(intVal(inp.ageBand, 2) + intVal(inp.unruptured, 0) + intVal(inp.diffuseNidus, 0), 1, 5);
    const combined = clamp(sm + ly, 2, 10);
    const sev = combined > 7 ? 'danger' : combined === 7 ? 'warn' : 'ok';
    const smRoman = ['I', 'II', 'III', 'IV', 'V'][sm - 1];
    return {
      total: `${combined} / 10 (SM ${smRoman} + LY ${ly})`,
      gradeLabel: `Spetzler-Martin ${smRoman} (${sm}) + Lawton-Young (${ly}) = ${combined}`,
      severity: sev,
      mortalityOrOutcome:
        combined <= 6
          ? 'Favorable microsurgical risk profile (<= 6 cutoff, Lawton 2010)'
          : combined === 7
            ? 'Borderline surgical risk; multimodality (SRS/embolization/staged) review advised'
            : 'High surgical morbidity risk (> 7); favor radiosurgery, observation, or palliative embolization',
      actionSummary:
        combined <= 6
          ? 'Strong candidate for microsurgical AVM resection (with pre-op embolization if deep feeders).'
          : 'Discuss in neurovascular MDT; compare radiosurgery (Pollock-Flickinger RBAS) vs conservative natural history.'
    };
  },

  'borden-cognard': (inp) => {
    const p = String(inp.pattern || 'cognard-I');
    const map = {
      'cognard-I': { borden: 'I', cognard: 'I', sev: 'ok', risk: 'Benign natural history (<2% annual hemorrhage)', act: 'Observation or palliative transarterial/TV embolization only if intolerable pulsatile tinnitus.' },
      'cognard-IIa': { borden: 'I', cognard: 'IIa', sev: 'warn', risk: 'Low hemorrhage (~2%), risk of intracranial hypertension / vision loss', act: 'Consider endovascular sinus-preserving embolization if ocular/venous hypertension symptoms present.' },
      'cognard-IIb': { borden: 'II', cognard: 'IIb', sev: 'danger', risk: 'Aggressive (Cortical Venous Reflux): ~10%–20% annual hemorrhage/NHND', act: 'Prompt curative endovascular (Onyx/coil) or microsurgical disconnection of cortical venous reflux.' },
      'cognard-IIab': { borden: 'II', cognard: 'IIa+b', sev: 'danger', risk: 'Aggressive (CVD + Sinus Reflux): high hemorrhage & venous congestion risk', act: 'Urgent curative disconnection of fistulous pouch and cortical venous drainage.' },
      'cognard-III': { borden: 'III', cognard: 'III', sev: 'danger', risk: 'Aggressive: ~40% ICH presentation / high annual rupture risk', act: 'Definitive surgical or transarterial liquid-embolic obliteration of cortical vein foot.' },
      'cognard-IV': { borden: 'III', cognard: 'IV', sev: 'danger', risk: 'Highest hemorrhage risk (~65% ICH with venous ectasia)', act: 'Urgent microsurgical clipping or transarterial endovascular cure.' },
      'cognard-V': { borden: 'III', cognard: 'V', sev: 'danger', risk: 'Progressive cervical myelopathy / Foix-Alajouanine & hemorrhage risk', act: 'Urgent occlusion of dural fistula draining into spinal perimedullary veins.' }
    };
    const row = map[p] || map['cognard-I'];
    return {
      total: `Borden ${row.borden} / Cognard ${row.cognard}`,
      gradeLabel: `Borden Type ${row.borden} · Cognard Type ${row.cognard}`,
      severity: row.sev,
      mortalityOrOutcome: row.risk,
      actionSummary: row.act
    };
  },

  // 3. NEURO-IR & STROKE (5)
  nihss: (inp) => {
    const keys = ['i1a', 'i1b', 'i1c', 'i2', 'i3', 'i4', 'i5a', 'i5b', 'i6a', 'i6b', 'i7', 'i8', 'i9', 'i10', 'i11'];
    const total = clamp(keys.reduce((acc, k) => acc + Math.max(0, intVal(inp[k], 0)), 0), 0, 42);
    let sev = 'ok';
    let band = 'No Stroke Symptoms (0)';
    let outcome = 'Minimal deficit';
    let act = 'Complete vascular & thrombolysis/EVT eligibility check.';
    if (total >= 21) {
      sev = 'danger';
      band = 'Severe Stroke (21–42)';
      outcome = 'High mortality & dependency without rapid recanalization';
      act = 'Code Stroke: stat NCCT + CTA/CTP, evaluate immediate IVT + mechanical thrombectomy.';
    } else if (total >= 16) {
      sev = 'danger';
      band = 'Moderate-to-Severe Stroke (16–20)';
      outcome = 'High probability of LVO; significant disability risk';
      act = 'Immediate NCCT + CTA arch-to-vertex for LVO thrombectomy + IV thrombolysis.';
    } else if (total >= 5) {
      sev = 'warn';
      band = 'Moderate Stroke (5–15)';
      outcome = 'Moderate disability risk; check LVO / disabling deficit status';
      act = 'Urgent CT/CTA for IVT and endovascular therapy candidacy (NIHSS >= 6 typical LVO threshold).';
    } else if (total >= 1) {
      sev = 'ok';
      band = 'Minor Stroke (1–4)';
      outcome = 'Favorable baseline, assess if deficit is disabling (e.g. aphasia/hemianopia)';
      act = 'Evaluate disabling deficit for IVT vs dual antiplatelet (DAPT) minor-stroke pathway.';
    }
    return {
      total: `${total} / 42`,
      gradeLabel: band,
      severity: sev,
      mortalityOrOutcome: outcome,
      actionSummary: act
    };
  },

  mrs: (inp) => {
    const g = clamp(intVal(inp.grade, 1), 0, 6);
    const labels = [
      '0 — No symptoms',
      '1 — No significant disability',
      '2 — Slight disability (independent)',
      '3 — Moderate disability (walks unassisted)',
      '4 — Moderately severe disability',
      '5 — Severe disability (bedridden)',
      '6 — Dead'
    ];
    const sev = g >= 4 ? 'danger' : g === 3 ? 'warn' : 'ok';
    return {
      total: `mRS ${g}`,
      gradeLabel: labels[g],
      severity: sev,
      mortalityOrOutcome: g <= 2 ? 'Functional Independence achieved (mRS 0–2)' : g === 6 ? 'Mortality endpoint' : 'Functionally dependent (mRS 3–5)',
      actionSummary: g <= 2 ? 'Favorable trial/clinical functional outcome; continue secondary prevention.' : 'Coordinate multidisciplinary neurorehabilitation, dysphagia/DVT prophylaxis, and caregiver planning.'
    };
  },

  aspects: (inp) => {
    const regions = ['c', 'l', 'ic', 'i', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6'];
    const affected = regions.filter((r) => Boolean(inp[r]));
    const score = clamp(10 - affected.length, 0, 10);
    const sev = score <= 5 ? 'danger' : score <= 7 ? 'warn' : 'ok';
    return {
      total: `${score} / 10`,
      gradeLabel: affected.length === 0 ? 'ASPECTS 10 (No Early Ischemic Change)' : `ASPECTS ${score} (${affected.map((x) => x.toUpperCase()).join(', ')} involved)`,
      severity: sev,
      mortalityOrOutcome:
        score >= 6
          ? 'Small-to-moderate infarct core (standard EVT favorable profile)'
          : score >= 3
            ? 'Large ischemic core (SELECT2 / ANGEL-ASPECT / TENSION EVT benefit window)'
            : 'Very large core (0–2); elevated symptomatic ICH & malignant edema risk',
      actionSummary:
        score >= 6
          ? 'Standard LVO thrombectomy candidate if within time/perfusion window.'
          : score >= 3
            ? 'Large-core EVT guidelines apply; closely monitor malignant MCA edema.'
            : 'Discuss malignant MCA hemicraniectomy risk and goals with stroke/neurosurgery team.'
    };
  },

  etici: (inp) => {
    const g = String(inp.grade || '2c');
    const map = {
      '0': { pct: '0%', sev: 'danger', out: 'No recanalization; poor 90-day mRS 0–2 (~15%–20%)', act: 'Evaluate rescue passes, stent-retriever/aspiration switch, or intra-arterial rescue.' },
      '1': { pct: 'Minimal', sev: 'danger', out: 'Minimal reperfusion; poor outcome likelihood', act: 'Continue thrombectomy passes if clot remains accessible.' },
      '2a': { pct: '1%–49%', sev: 'danger', out: 'Incomplete (<50%) reperfusion; suboptimal recovery', act: 'Attempt distal M2/M3 retrieval if safe and salvageable penumbra remains.' },
      '2b50': { pct: '50%–66%', sev: 'warn', out: 'Borderline reperfusion (~45% mRS 0–2 in HERMES)', act: 'Weigh risk/benefit of additional focal pass toward eTICI 2c/3.' },
      '2b67': { pct: '67%–89%', sev: 'ok', out: 'Good reperfusion (~55% mRS 0–2 in HERMES)', act: 'Acceptable reperfusion; monitor BP targets post-recanalization (<140–160 mmHg).' },
      '2c': { pct: '90%–99%', sev: 'ok', out: 'Near-complete reperfusion (~63% mRS 0–2)', act: 'Excellent technical result; post-EVT BP management & 24h imaging.' },
      '3': { pct: '100%', sev: 'ok', out: 'Complete reperfusion (~68%+ mRS 0–2)', act: 'Optimal angiographic restoration; prevent hyperperfusion hemorrhage.' }
    };
    const row = map[g] || map['2c'];
    return {
      total: `eTICI ${g}`,
      gradeLabel: `Expanded eTICI ${g} (${row.pct} territory reperfused)`,
      severity: row.sev,
      mortalityOrOutcome: row.out,
      actionSummary: row.act
    };
  },

  abcd2: (inp) => {
    const score = clamp(
      intVal(inp.ageGe60, 0) +
        intVal(inp.bpGe140_90, 0) +
        intVal(inp.clinicalFeatures, 1) +
        intVal(inp.duration, 1) +
        intVal(inp.diabetes, 0),
      0,
      7
    );
    let tier = 'Low Risk (0–3)';
    let sev = 'ok';
    let out = 'Stroke risk: 2d 1.0% · 7d 1.2% · 90d 3.1%';
    let act = 'Rapid TIA clinic (<24–48h), carotid duplex/CTA, ECG, antiplatelet loading, statin.';
    if (score >= 6) {
      tier = 'High Risk (6–7)';
      sev = 'danger';
      out = 'Stroke risk: 2d 8.1% · 7d 11.7% · 90d 17.8%';
      act = 'Urgent inpatient stroke-unit / same-day CTA carotid + MRI DWI evaluation; consider short-course DAPT (CHANCE/POINT) once hemorrhage ruled out.';
    } else if (score >= 4) {
      tier = 'Moderate Risk (4–5)';
      sev = 'warn';
      out = 'Stroke risk: 2d 4.1% · 7d 5.9% · 90d 9.8%';
      act = 'Same-day vascular imaging (CTA/MRA), telemetry/ECG, antiplatelet & risk-factor optimization.';
    }
    return {
      total: `${score} / 7`,
      gradeLabel: tier,
      severity: sev,
      mortalityOrOutcome: out,
      actionSummary: act
    };
  },

  // 4. NEURO-ONCOLOGY & SRS (6)
  'kps-ecog': (inp) => {
    const dir = String(inp.direction || 'kps-to-ecog');
    const kpsToEcogMap = {
      100: { ecog: 0, text: 'Fully active, asymptomatic' },
      90: { ecog: 1, text: 'Minor symptoms, able to carry on normal activity' },
      80: { ecog: 1, text: 'Normal activity with effort, symptomatic' },
      70: { ecog: 2, text: 'Cares for self, unable to work' },
      60: { ecog: 2, text: 'Occasional assistance, ambulatory >50% of day' },
      50: { ecog: 3, text: 'Considerable assistance, confined >50% of day' },
      40: { ecog: 3, text: 'Disabled, special care required' },
      30: { ecog: 4, text: 'Severely disabled, bedbound' },
      20: { ecog: 4, text: 'Very sick, active supportive care' },
      10: { ecog: 4, text: 'Moribund' },
      0: { ecog: 5, text: 'Dead' }
    };
    const ecogToKpsMap = {
      0: { kpsRange: '100%', text: 'Fully active without restriction' },
      1: { kpsRange: '80%–90%', text: 'Restricted strenuous activity, ambulatory' },
      2: { kpsRange: '60%–70%', text: 'Ambulatory & self-care, unable to work' },
      3: { kpsRange: '40%–50%', text: 'Limited self-care, bed/chair >50% waking hours' },
      4: { kpsRange: '10%–30%', text: 'Completely disabled, bed/chairbound' },
      5: { kpsRange: '0%', text: 'Dead' }
    };

    if (dir === 'ecog-to-kps') {
      const ecog = clamp(intVal(inp.ecog, 1), 0, 5);
      const mapped = ecogToKpsMap[ecog];
      const sev = ecog >= 3 ? 'danger' : ecog === 2 ? 'warn' : 'ok';
      return {
        total: `ECOG ${ecog} <-> KPS ${mapped.kpsRange}`,
        gradeLabel: `ECOG ${ecog} maps to KPS ${mapped.kpsRange}`,
        severity: sev,
        mortalityOrOutcome: mapped.text,
        actionSummary: ecog <= 2 ? 'Meets standard neuro-oncology clinical trial & adjuvant chemoradiation eligibility (KPS >= 60–70 / ECOG <= 2).' : 'Consider hypofractionated RT, palliative care, or steroid/edema optimization.'
      };
    }

    const kps = clamp(intVal(inp.kps, 90), 0, 100);
    const nearest = Math.round(kps / 10) * 10;
    const mapped = kpsToEcogMap[nearest] || kpsToEcogMap[90];
    const sev = kps <= 50 ? 'danger' : kps <= 70 ? 'warn' : 'ok';
    return {
      total: `KPS ${nearest}% <-> ECOG ${mapped.ecog}`,
      gradeLabel: `KPS ${nearest}% corresponds to ECOG ${mapped.ecog}`,
      severity: sev,
      mortalityOrOutcome: mapped.text,
      actionSummary: nearest >= 70 ? 'Favorable functional baseline for Stupp / SRS / surgical oncology trials.' : 'Borderline or poor performance status; tailor resection/RT aggressiveness carefully.'
    };
  },

  'rano-resect': (inp) => {
    const biopsy = Boolean(inp.biopsyOnly);
    const ce = Math.max(0, num(inp.residualCeCm3, 0));
    const nonCe = Math.max(0, num(inp.residualNonCeCm3, 0));

    let cls = 'Class 1';
    let sub = 'Supramaximal CE Resection';
    let sev = 'ok';
    let outcome = 'Longest median OS (~24–29 mo in RANO-Resect GBM cohort)';
    let act = 'Proceed with Stupp chemoradiation & molecular workup (IDH/MGMT).';

    if (biopsy) {
      cls = 'Class 4';
      sub = 'Biopsy Only';
      sev = 'danger';
      outcome = 'Shortest median OS (~10 mo)';
      act = 'Molecular diagnosis secured; proceed promptly to radiotherapy / systemic therapy or trial.';
    } else if (ce > 5) {
      cls = 'Class 3B';
      sub = 'Submaximal CE Resection (Residual CE > 5 cm³)';
      sev = 'danger';
      outcome = 'Reduced OS benefit vs complete CE resection (~13–15 mo)';
      act = 'Consider re-resection feasibility if non-eloquent before RT if clinically appropriate.';
    } else if (ce > 1) {
      cls = 'Class 3A';
      sub = 'Submaximal CE Resection (Residual CE 1.0–5.0 cm³)';
      sev = 'warn';
      outcome = 'Intermediate subtotal OS (~16–18 mo)';
      act = 'Standard adjuvant chemoradiation; volumetric baseline logged for RANO 2.0.';
    } else if (ce > 0) {
      cls = 'Class 2B';
      sub = 'Near-Total CE Resection (Residual CE <= 1 cm³)';
      sev = 'ok';
      outcome = 'Strong survival benefit (~19–20 mo)';
      act = 'Adjuvant chemoradiation & surveillance MRI.';
    } else if (nonCe > 5) {
      cls = 'Class 2A';
      sub = 'Complete CE Resection (0 cm³ CE, > 5 cm³ Non-CE)';
      sev = 'ok';
      outcome = 'Complete CE clearance (~19–21 mo OS)';
      act = 'Standard Stupp protocol & RANO 2.0 baseline MRI within 48h.';
    }
    return {
      total: cls,
      gradeLabel: `${cls} — ${sub}`,
      severity: sev,
      mortalityOrOutcome: `${outcome} (Karschnia 2023)`,
      actionSummary: act
    };
  },

  'ds-gpa': (inp) => {
    const primary = String(inp.primaryType || 'nsclc-adeno');
    const kps = String(inp.kpsBand || '90-100');
    const age = String(inp.ageBand || '<60');
    const ecm = Boolean(inp.ecmPresent);
    const bm = String(inp.bmCount || '1');
    const mol = String(inp.molecularProfile || 'favorable');

    const ageLt60 = age === '<60';
    const ageLt70 = age === '<60' || age === '60-69' || age === '<70';
    const bmOne = bm === '1';
    const bmUpTo4 = bm === '1' || bm === '2-4' || bm === '1-4';

    // Sperduto 2020 JCO (PMID 32931399) histology-specific scoring aligned with OpenNeuroOnc
    let score = 0;
    let osTable = { hi: '~24–36 mo', good: '~15–22 mo', mid: '~8–14 mo', lo: '~3–6 mo' };

    if (primary === 'nsclc-adeno') {
      score += ageLt70 ? 0.5 : 0.0;
      score += kps === '90-100' ? 1.0 : kps === '70-80' ? 0.5 : 0.0;
      score += ecm ? 0.0 : 0.5;
      score += bmUpTo4 ? 0.5 : 0.0;
      score += mol === 'favorable' ? 1.5 : mol === 'intermediate' ? 1.0 : 0.0;
      osTable = { hi: '~46–47 mo', good: '~26–30 mo', mid: '~13–15 mo', lo: '~6–7 mo' };
    } else if (primary === 'nsclc-nonadeno') {
      score += ageLt70 ? 0.5 : 0.0;
      score += kps === '90-100' ? 2.0 : kps === '70-80' ? 1.0 : 0.0;
      score += ecm ? 0.0 : 1.0;
      score += bmUpTo4 ? 0.5 : 0.0;
      osTable = { hi: '~18–20 mo', good: '~12–16 mo', mid: '~8–10 mo', lo: '~2–5 mo' };
    } else if (primary === 'breast') {
      score += ageLt60 ? 0.5 : 0.0;
      score += kps === '90-100' ? 1.0 : kps === '70-80' ? 0.5 : 0.0;
      score += ecm ? 0.0 : 0.5;
      score += bmOne ? 0.5 : 0.0;
      score += mol === 'favorable' ? 1.5 : mol === 'intermediate' ? 1.0 : 0.0;
      osTable = { hi: '~34–36 mo', good: '~23–25 mo', mid: '~13–16 mo', lo: '~5–6 mo' };
    } else if (primary === 'melanoma') {
      score += ageLt70 ? 0.5 : 0.0;
      score += kps === '90-100' ? 1.0 : kps === '70-80' ? 0.5 : 0.0;
      score += ecm ? 0.0 : 1.0;
      score += bmOne ? 1.0 : bmUpTo4 ? 0.5 : 0.0;
      score += mol === 'favorable' || mol === 'intermediate' ? 0.5 : 0.0;
      osTable = { hi: '~34 mo', good: '~16–18 mo', mid: '~8–11 mo', lo: '~5 mo' };
    } else if (primary === 'rcc') {
      score += kps === '90-100' ? 2.0 : kps === '70-80' ? 1.0 : 0.0;
      score += ecm ? 0.0 : 0.5;
      score += bmUpTo4 ? 1.0 : 0.0;
      score += mol === 'favorable' || mol === 'intermediate' ? 0.5 : 0.0;
      osTable = { hi: '~33 mo', good: '~17–20 mo', mid: '~10–12 mo', lo: '~4–5 mo' };
    } else {
      // GI-GPA
      score += ageLt60 ? 0.5 : 0.0;
      score += kps === '90-100' ? 2.0 : kps === '70-80' ? 1.0 : 0.0;
      score += ecm ? 0.0 : 1.0;
      score += bmOne ? 0.5 : 0.0;
      osTable = { hi: '~17 mo', good: '~11–13 mo', mid: '~7–9 mo', lo: '~3–4 mo' };
    }

    score = clamp(Math.round(score * 2) / 2, 0, 4);

    let os = osTable.lo;
    let sev = 'danger';
    if (score >= 3.5) {
      os = osTable.hi;
      sev = 'ok';
    } else if (score >= 2.5) {
      os = osTable.good;
      sev = 'ok';
    } else if (score >= 1.5) {
      os = osTable.mid;
      sev = 'warn';
    }
    return {
      total: `${score.toFixed(1)} / 4.0`,
      gradeLabel: `${primary.toUpperCase()} Molecular DS-GPA ${score.toFixed(1)}`,
      severity: sev,
      mortalityOrOutcome: `Estimated median survival (${primary}): ${os} (Sperduto 2020)`,
      actionSummary:
        score >= 2.5
          ? 'Strong candidate for focal SRS / surgical resection + CNS-penetrant targeted therapy & systemic trial inclusion (Eligibility Quotient).'
          : 'Consider SRS vs WBRT/best supportive care tailored to symptoms and molecular options.'
    };
  },

  'rpa-glioma': (inp) => {
    const ctx = String(inp.context || 'brain-met-rtog');
    const age = num(inp.ageYears, 58);
    const kps = num(inp.kps, 80);
    const ctrl = Boolean(inp.primaryControlled);
    const ecm = Boolean(inp.extracranialMets);
    const goodNeuro = Boolean(inp.neuroFunctionGood);

    if (ctx === 'glioma-curran') {
      let cls = 'III';
      let ms = '~17.1 mo';
      let sev = 'ok';
      if (kps < 70 || (age >= 50 && !goodNeuro)) {
        cls = kps < 70 && !goodNeuro ? 'VI' : 'V';
        ms = cls === 'VI' ? '~4.6 mo' : '~8.9 mo';
        sev = 'danger';
      } else if (age >= 50) {
        cls = 'IV';
        ms = '~11.1 mo';
        sev = 'warn';
      }
      return {
        total: `RPA Class ${cls}`,
        gradeLabel: `Curran Glioma RPA Class ${cls}`,
        severity: sev,
        mortalityOrOutcome: `Historical RTOG median survival: ${ms}`,
        actionSummary: 'Integrate IDH1/2 and MGMT promoter status (WHO CNS5) alongside RPA risk class.'
      };
    }

    let cls = 'II';
    let ms = '~4.2 mo (historical RTOG)';
    let sev = 'warn';
    if (kps < 70) {
      cls = 'III';
      ms = '~2.3 mo (historical RTOG)';
      sev = 'danger';
    } else if (age < 65 && kps >= 70 && ctrl && !ecm) {
      cls = 'I';
      ms = '~7.1 mo (modern SRS/targeted longer)';
      sev = 'ok';
    }
    return {
      total: `RPA Class ${cls}`,
      gradeLabel: `RTOG Brain Metastases RPA Class ${cls}`,
      severity: sev,
      mortalityOrOutcome: `Historical benchmark survival: ${ms}`,
      actionSummary:
        cls === 'I'
          ? 'Aggressive local therapy (resection + cavity SRS or definitive SRS) indicated.'
          : cls === 'II'
            ? 'Individualize local SRS/surgery with Updated Molecular DS-GPA.'
            : 'Prioritize symptom relief, steroids, and supportive/palliative care.'
    };
  },

  'simpson-grade': (inp) => {
    const g = String(inp.grade || 'I');
    const table = {
      I: { rec: '~9% at 10 yrs', sev: 'ok', act: 'Routine MRI surveillance (annual -> q2y); no adjuvant RT for WHO Grade 1.' },
      II: { rec: '~19% at 10 yrs', sev: 'ok', act: 'Standard MRI surveillance; adjuvant RT considered only if WHO Grade 2/3.' },
      III: { rec: '~29% at 10 yrs', sev: 'warn', act: 'Closer MRI follow-up; consider SRS to residual dural/sinus base if atypical.' },
      IV: { rec: '~44% at 10 yrs', sev: 'danger', act: 'Discuss adjuvant fractionated RT or SRS to residual tumor nodule.' },
      V: { rec: 'High early progression', sev: 'danger', act: 'Decompression only; evaluate definitive radiotherapy or staged resection.' }
    };
    const r = table[g] || table.I;
    return {
      total: `Simpson ${g}`,
      gradeLabel: `Simpson Grade ${g} Resection`,
      severity: r.sev,
      mortalityOrOutcome: `Estimated 10-year recurrence rate: ${r.rec}`,
      actionSummary: r.act
    };
  },

  'pollock-flickinger': (inp) => {
    const vol = Math.max(0.1, num(inp.volumeCm3, 3.2));
    const age = Math.max(1, num(inp.ageYears, 38));
    const locVal = String(inp.location) === 'deep' ? 1 : 0;
    const w = num(inp.locationWeight, 0.3);
    const rbas = Math.round((0.1 * vol + 0.02 * age + w * locVal) * 100) / 100;

    let sev = 'ok';
    let tier = 'Favorable SRS Profile (<= 1.00)';
    let oblit = '~80%–90% obliteration without new deficit';
    if (rbas > 2.0) {
      sev = 'danger';
      tier = 'High RBAS (> 2.00)';
      oblit = '< 45%–50% obliteration without deficit';
    } else if (rbas > 1.5) {
      sev = 'warn';
      tier = 'Intermediate-High RBAS (1.51–2.00)';
      oblit = '~55%–62% obliteration without deficit';
    } else if (rbas > 1.0) {
      sev = 'ok';
      tier = 'Intermediate-Favorable RBAS (1.01–1.50)';
      oblit = '~68%–75% obliteration without deficit';
    }
    return {
      total: rbas.toFixed(2),
      gradeLabel: `${tier} (RBAS = ${rbas.toFixed(2)})`,
      severity: sev,
      mortalityOrOutcome: oblit,
      actionSummary:
        rbas > 2.0
          ? 'Consider volume-staged SRS, pre-SRS embolization, or conservative observation if unruptured.'
          : 'Single-fraction or hypofractionated SRS plan; follow-up MRA/DSA at 2–3 years.'
    };
  },

  // 5. SKULL-BASE & CRANIAL NERVES (5)
  'house-brackmann': (inp) => {
    const g = String(inp.grade || 'I');
    const map = {
      I: { sev: 'ok', desc: 'Normal symmetric facial function', act: 'No facial nerve intervention required.' },
      II: { sev: 'ok', desc: 'Mild dysfunction; complete eye closure with minimal effort', act: 'Routine observation; artificial tears PRN.' },
      III: { sev: 'warn', desc: 'Moderate dysfunction; eye closes with effort; mild synkinesis', act: 'Lubricating drops/ointment at night; facial physiotherapy.' },
      IV: { sev: 'danger', desc: 'Moderately severe; incomplete eye closure (lagophthalmos)', act: 'STRICT corneal protection (hourly drops, nocturnal taping/moisture chamber, ophthalmology review).' },
      V: { sev: 'danger', desc: 'Severe; barely perceptible motion, incomplete eye closure', act: 'Urgent ophthalmology consult (tarsorrhaphy / upper eyelid gold weight) + corneal shield.' },
      VI: { sev: 'danger', desc: 'Total facial paralysis', act: 'Immediate corneal protection, gold weight/tarsorrhaphy, and facial reanimation planning if irreversible.' }
    };
    const r = map[g] || map.I;
    return {
      total: `HB Grade ${g}`,
      gradeLabel: `House-Brackmann Grade ${g}`,
      severity: r.sev,
      mortalityOrOutcome: r.desc,
      actionSummary: r.act
    };
  },

  'gardner-robertson': (inp) => {
    const noResp = Boolean(inp.noResponse);
    const pta = clamp(num(inp.ptaDb, 25), 0, 120);
    const sds = clamp(num(inp.sdsPct, 85), 0, 100);

    let cls = 'V';
    if (!noResp && !(pta > 100 && sds === 0)) {
      if (pta <= 30 && sds >= 70) cls = 'I';
      else if (pta <= 50 && sds >= 50) cls = 'II';
      else if (pta <= 90 && sds >= 5) cls = 'III';
      else cls = 'IV';
    }
    const serviceable = cls === 'I' || cls === 'II';
    const sev = serviceable ? 'ok' : cls === 'III' ? 'warn' : 'danger';
    return {
      total: `Class ${cls}`,
      gradeLabel: `Gardner-Robertson Class ${cls} (${serviceable ? 'Serviceable' : 'Non-Serviceable'})`,
      severity: sev,
      mortalityOrOutcome: `PTA ${pta} dB · SDS ${sds}% · ${serviceable ? 'Functional hearing preserved' : 'Non-serviceable / poor hearing'}`,
      actionSummary: serviceable
        ? 'Hearing-preservation approach favored (middle fossa / retrosigmoid or low cochlear-dose SRS).'
        : 'Translabyrinthine approach is an option if microsurgery indicated.'
    };
  },

  'koos-vs': (inp) => {
    const g = String(inp.grade || 'II');
    const mm = Math.max(0, num(inp.maxExtrameatalMm, 14));
    const map = {
      I: { sev: 'ok', out: 'Intracanalicular; high hearing & CN VII preservation rate', act: 'Watch-and-wait serial MRI vs low-dose SRS vs hearing-preservation microsurgery.' },
      II: { sev: 'ok', out: 'Small CPA cisternal tumor (no brainstem contact)', act: 'Serial MRI observation vs SRS (high control >90%) vs retrosigmoid resection.' },
      III: { sev: 'warn', out: 'Brainstem contact without displacement; moderate CN VII risk', act: 'Discuss SRS (if <= 25–30 mm without hydrocephalus) vs microsurgical resection with IONM.' },
      IV: { sev: 'danger', out: 'Brainstem compression/displacement; elevated hydrocephalus & CN VII risk', act: 'Microsurgical debulking/resection with continuous CN VII/BAEP IONM strongly favored.' }
    };
    const r = map[g] || map.II;
    return {
      total: `Koos ${g}`,
      gradeLabel: `Koos Grade ${g} (${mm} mm extrameatal)`,
      severity: r.sev,
      mortalityOrOutcome: r.out,
      actionSummary: r.act
    };
  },

  'knosp-cavernous': (inp) => {
    const g = String(inp.grade || '1');
    const map = {
      '0': { sev: 'ok', inv: '0% cavernous invasion; ~85%–95% GTR', act: 'Standard endoscopic endonasal resection; high remission chance.' },
      '1': { sev: 'ok', inv: '<10%–15% cavernous invasion; ~80%–85% GTR', act: 'Endoscopic transsphenoidal approach with medial cavernous wall inspection.' },
      '2': { sev: 'warn', inv: '~25%–35% cavernous invasion; ~60%–75% GTR', act: 'Pre-op Doppler/neuro-navigation ICA localization; consider medical/SRS backup if residual.' },
      '3A': { sev: 'warn', inv: '~26%–40% superior cavernous compartment invasion', act: 'Extended endoscopic approach; evaluate medial wall resection vs adjuvant SRS.' },
      '3B': { sev: 'danger', inv: '~70% inferior cavernous compartment invasion', act: 'Lower GTR rate (~30%–50%); prepare multimodal endocrine/SRS plan.' },
      '4': { sev: 'danger', inv: '100% ICA encasement; <15%–20% GTR', act: 'Planned subtotal decompression of optic apparatus + adjuvant SRS / medical therapy.' }
    };
    const r = map[g] || map['1'];
    return {
      total: `Knosp ${g}`,
      gradeLabel: `Knosp Grade ${g}`,
      severity: r.sev,
      mortalityOrOutcome: r.inv,
      actionSummary: r.act
    };
  },

  'keros-esposito': (inp) => {
    const depth = Math.max(0.5, num(inp.olfactoryDepthMm, 5.0));
    const esp = clamp(intVal(inp.espositoGrade, 1), 0, 3);
    const keros = depth <= 3 ? 'I (1–3 mm)' : depth <= 7 ? 'II (4–7 mm)' : 'III (8–16 mm — High Cribriform Breach Risk)';

    const repairMap = {
      0: { sev: depth > 7 ? 'warn' : 'ok', act: 'No CSF leak: standard sellar floor closure (Gelfoam/Surgicel).' },
      1: { sev: 'warn', act: 'Esposito Grade 1 weeping leak: fat/fascia or collagen sponge + fibrin sealant.' },
      2: { sev: 'danger', act: 'Esposito Grade 2 moderate leak: multilayer fat + fascia lata + buttress + consider nasoseptal flap.' },
      3: { sev: 'danger', act: 'Esposito Grade 3 large defect: MANDATORY multilayer gasket-seal / fascia + vascularized Hadad-Bassagasteguy nasoseptal flap +/- lumbar drain.' }
    };
    const r = repairMap[esp];
    return {
      total: `Keros ${keros.split(' ')[0]} · Leak ${esp}`,
      gradeLabel: `Keros Type ${keros} · Esposito-Kelly Grade ${esp}`,
      severity: r.sev,
      mortalityOrOutcome: `Olfactory depth ${depth} mm · Intra-op CSF leak Grade ${esp}`,
      actionSummary: r.act
    };
  },

  // 6. SPINE TRAUMA, ONCOLOGY & MYELOPATHY (6)
  'asia-isncsci': (inp) => {
    const ueKeys = ['c5R', 'c5L', 'c6R', 'c6L', 'c7R', 'c7L', 'c8R', 'c8L', 't1R', 't1L'];
    const leKeys = ['l2R', 'l2L', 'l3R', 'l3L', 'l4R', 'l4L', 'l5R', 'l5L', 's1R', 's1L'];
    const uems = ueKeys.reduce((a, k) => a + clamp(intVal(inp[k], 5), 0, 5), 0);
    const lems = leKeys.reduce((a, k) => a + clamp(intVal(inp[k], 5), 0, 5), 0);
    const totalMotor = uems + lems;

    const sensoryAll = Boolean(inp.sensoryIntactAll);
    const sacralSens = Boolean(inp.sacralSensorySparing);
    const vac = Boolean(inp.vacPresent);
    const motorSpare = Boolean(inp.motorSparingOver3Levels);
    const halfGe3 = Boolean(inp.halfKeyMusclesGe3);

    let ais = 'E';
    let desc = 'Normal motor and sensory examination';
    let sev = 'ok';
    if (!sacralSens && !vac) {
      ais = 'A';
      desc = 'Complete SCI — No sacral sensory or motor sparing at S4–S5';
      sev = 'danger';
    } else if (!vac && !motorSpare) {
      ais = 'B';
      desc = 'Sensory Incomplete — Sacral sensory spared, no motor sparing > 3 levels below motor level';
      sev = 'danger';
    } else if (!halfGe3) {
      ais = 'C';
      desc = 'Motor Incomplete — Less than half of key muscles below NLI have grade >= 3';
      sev = 'danger';
    } else if (totalMotor < 100 || !sensoryAll) {
      ais = 'D';
      desc = 'Motor Incomplete — At least half of key muscles below NLI have grade >= 3';
      sev = 'warn';
    }
    return {
      total: `AIS ${ais} (${totalMotor}/100)`,
      gradeLabel: `AIS ${ais} · UEMS ${uems}/50 · LEMS ${lems}/50`,
      severity: sev,
      mortalityOrOutcome: desc,
      actionSummary:
        ais === 'E'
          ? 'Motor/sensory intact; rule out unstable bony/ligamentous injury.'
          : 'Maintain MAP >= 85–90 mmHg x 7 days (AANS/CNS SCI guideline), urgent MRI & early surgical decompression (<24h).'
    };
  },

  'mjoa-nurick': (inp) => {
    const mjoa = clamp(
      intVal(inp.ueMotor, 5) + intVal(inp.leMotor, 7) + intVal(inp.ueSensory, 3) + intVal(inp.sphincter, 3),
      0,
      18
    );
    const nurick = clamp(intVal(inp.nurickGrade, 1), 0, 5);
    let tier = 'Normal (18)';
    let sev = 'ok';
    let act = 'Conservative follow-up if asymptomatic.';
    if (mjoa <= 11) {
      tier = 'Severe Myelopathy (0–11)';
      sev = 'danger';
      act = 'Surgical decompression strongly recommended (AOSpine/WFNS guideline).';
    } else if (mjoa <= 14) {
      tier = 'Moderate Myelopathy (12–14)';
      sev = 'warn';
      act = 'Surgical decompression recommended to halt neurological deterioration.';
    } else if (mjoa <= 17) {
      tier = 'Mild Myelopathy (15–17)';
      sev = 'warn';
      act = 'Structured rehab vs surgical decompression if progressive or dynamic compression present.';
    }
    return {
      total: `mJOA ${mjoa}/18 · Nurick ${nurick}`,
      gradeLabel: `${tier} · Nurick Grade ${nurick}`,
      severity: sev,
      mortalityOrOutcome: `Total mJOA ${mjoa}/18 (AOSpine DCM stratification)`,
      actionSummary: act
    };
  },

  tlics: (inp) => {
    const morph = intVal(inp.morphology, 2);
    const plc = intVal(inp.plc, 0);
    const neuroStr = String(inp.neuro || '0');
    const neuroPts = neuroStr.startsWith('3') ? 3 : neuroStr.startsWith('2') ? 2 : 0;
    const total = clamp(morph + plc + neuroPts, 1, 10);
    const sev = total >= 5 ? 'danger' : total === 4 ? 'warn' : 'ok';
    return {
      total: `${total} / 10`,
      gradeLabel: total >= 5 ? 'Operative Threshold (>= 5)' : total === 4 ? 'Equivocal / Surgeon Discretion (4)' : 'Non-Operative Threshold (<= 3)',
      severity: sev,
      mortalityOrOutcome: `Morphology ${morph} + PLC ${plc} + Neuro ${neuroPts} = ${total}`,
      actionSummary:
        total >= 5
          ? 'Surgical stabilization and/or decompression recommended (Vaccaro TLICS >= 5).'
          : total === 4
            ? 'Grey zone (4 pts): weigh standing X-ray kyphosis, pain, and patient comorbidity.'
            : 'Non-operative bracing (TLSO) with upright radiographs to verify alignment.'
    };
  },

  slic: (inp) => {
    const morph = intVal(inp.morphology, 1);
    const dlc = intVal(inp.dlc, 0);
    const neuro = intVal(inp.neuro, 0);
    const total = clamp(morph + dlc + neuro, 0, 10);
    const sev = total >= 5 ? 'danger' : total === 4 ? 'warn' : 'ok';
    return {
      total: `${total} / 10`,
      gradeLabel: total >= 5 ? 'Operative Threshold (>= 5)' : total === 4 ? 'Indeterminate (4)' : 'Non-Operative Threshold (<= 3)',
      severity: sev,
      mortalityOrOutcome: `Morphology ${morph} + DLC ${dlc} + Neuro ${neuro} = ${total}`,
      actionSummary:
        total >= 5
          ? 'Operative cervical reduction/decompression and stabilization recommended (SLIC >= 5).'
          : total === 4
            ? 'Indeterminate (4 pts): verify MRI DLC integrity and dynamic stability.'
            : 'Rigid cervical orthosis (Miami-J/Aspen) with follow-up flexion-extension X-rays.'
    };
  },

  'sins-bilsky': (inp) => {
    const sins = clamp(
      intVal(inp.location, 3) +
        intVal(inp.pain, 3) +
        intVal(inp.boneLesion, 2) +
        intVal(inp.alignment, 2) +
        intVal(inp.collapse, 2) +
        intVal(inp.posterolateral, 1),
      0,
      18
    );
    const bilsky = String(inp.bilsky || '2');
    const unstable = sins >= 13;
    const indet = sins >= 7 && sins <= 12;
    const highEscc = bilsky === '2' || bilsky === '3';

    const sinsLabel = unstable ? 'Unstable (13–18)' : indet ? 'Potentially Unstable (7–12)' : 'Stable (0–6)';
    const sev = unstable || highEscc ? 'danger' : indet ? 'warn' : 'ok';
    let act = 'Radiation oncology (SBRT / cEBRT) & systemic therapy; routine stability follow-up.';
    if (unstable && highEscc) {
      act = 'NOMS Urgent Action: Separation surgery + instrumented spinal stabilization followed by postoperative SBRT/RT.';
    } else if (highEscc) {
      act = 'High-grade ESCC (Bilsky 2–3): evaluate surgical decompression / separation surgery (unless highly radiosensitive lymphoma/myeloma).';
    } else if (unstable) {
      act = 'Mechanical instability (SINS 13–18): surgical stabilization recommended prior to/with radiotherapy.';
    } else if (indet) {
      act = 'Indeterminate stability (SINS 7–12): spine surgery consultation to weigh percutaneous cement/pedicle fixation.';
    }
    return {
      total: `SINS ${sins}/18 · ESCC ${bilsky}`,
      gradeLabel: `${sinsLabel} · Bilsky ESCC ${bilsky}`,
      severity: sev,
      mortalityOrOutcome: highEscc ? 'High-grade cord compression (Bilsky 2–3)' : 'Low-grade epidural disease (Bilsky 0–1c)',
      actionSummary: act
    };
  },

  'srs-schwab': (inp) => {
    const pi = num(inp.piDeg, 54);
    const ll = num(inp.llDeg, 38);
    const sva = num(inp.svaMm, 55);
    const pt = num(inp.ptDeg, 24);
    const piLl = Math.round((pi - ll) * 10) / 10;

    const mPiLl = piLl > 20 ? '++' : piLl >= 10 ? '+' : '0';
    const mSva = sva > 95 ? '++' : sva >= 40 ? '+' : '0';
    const mPt = pt > 30 ? '++' : pt >= 20 ? '+' : '0';

    const plusCount = [mPiLl, mSva, mPt].filter((x) => x !== '0').length;
    const severeCount = [mPiLl, mSva, mPt].filter((x) => x === '++').length;
    const sev = severeCount > 0 ? 'danger' : plusCount > 0 ? 'warn' : 'ok';

    return {
      total: `PI-LL:${mPiLl} SVA:${mSva} PT:${mPt}`,
      gradeLabel: `PI-LL ${piLl}° (${mPiLl}) · SVA ${sva} mm (${mSva}) · PT ${pt}° (${mPt})`,
      severity: sev,
      mortalityOrOutcome: severeCount > 0 ? 'Marked sagittal spinopelvic malalignment (high ODI disability correlation)' : plusCount > 0 ? 'Moderate sagittal imbalance' : 'Balanced spinopelvic alignment',
      actionSummary:
        severeCount > 0 || plusCount >= 2
          ? 'Target age-adjusted PI-LL < 10°, SVA < 40–50 mm, and PT < 20° if corrective osteotomy/fusion planned.'
          : 'Maintained sagittal alignment; prioritize conservative strengthening unless focal neural compression.'
    };
  },

  // 7. PEDIATRIC NEUROSURGERY (3)
  'kulkarni-etvss': (inp) => {
    const score = clamp(intVal(inp.agePoints, 40) + intVal(inp.etiologyPoints, 30) + intVal(inp.prevShuntPoints, 10), 0, 90);
    const sev = score >= 70 ? 'ok' : score >= 50 ? 'warn' : 'danger';
    return {
      total: `${score}%`,
      gradeLabel: `ETVSS ${score}% (6-Month ETV Success Probability)`,
      severity: sev,
      mortalityOrOutcome: `Estimated 6-month shunt-free ETV success: ${score}% (Kulkarni 2009)`,
      actionSummary:
        score >= 80
          ? 'High ETV success probability (>= 80%): ETV strongly favored over VP shunt.'
          : score >= 50
            ? 'Moderate success probability (50%–70%): ETV reasonable; counsel family on potential delayed shunt need.'
            : 'Low ETV success probability (<= 40%): consider VP shunt or ETV+CPC per institutional expertise.'
    };
  },

  'evans-fohr': (inp) => {
    const a = Math.max(1, num(inp.frontalHornMm, 44));
    const d = Math.max(10, num(inp.innerSkullMm, 130));
    const c = Math.max(1, num(inp.occipitalHornMm, 64));
    const b = Math.max(10, num(inp.biparietalInnerMm, 126));

    const evans = Math.round((a / d) * 1000) / 1000;
    const fohr = Math.round(((a + c) / (2 * b)) * 1000) / 1000;
    const pathEvans = evans >= 0.30;
    const pathFohr = fohr > 0.40;
    const sev = pathEvans && pathFohr ? 'danger' : pathEvans || pathFohr ? 'warn' : 'ok';

    return {
      total: `EI ${evans.toFixed(2)} · FOHR ${fohr.toFixed(2)}`,
      gradeLabel: `Evans ${evans.toFixed(3)} (${pathEvans ? '>=0.30 Hydrocephalus' : 'Normal'}) · FOHR ${fohr.toFixed(3)}`,
      severity: sev,
      mortalityOrOutcome: pathFohr ? 'Ventriculomegaly threshold exceeded (FOHR > 0.40 / Evans >= 0.30)' : 'Within normal ventricular caliber bounds',
      actionSummary:
        sev !== 'ok'
          ? 'Correlate with sulcal effacement, callosal angle, transependymal CSF edema, and head circumference / papilledema.'
          : 'Stable baseline ventricular ratios.'
    };
  },

  'rotterdam-pcms': (inp) => {
    const score = clamp(
      intVal(inp.histology, 0) +
        intVal(inp.location, 0) +
        intVal(inp.brainstemInvasion, 0) +
        intVal(inp.mcpInvolvement, 0) +
        intVal(inp.scpInvasion, 0) +
        intVal(inp.sagittalDistGe058, 0),
      0,
      145
    );
    const sev = score >= 100 ? 'danger' : score >= 50 ? 'warn' : 'ok';
    const tier = score >= 100 ? 'High Risk (100–145 pts)' : score >= 50 ? 'Intermediate Risk (50–99 pts)' : 'Low Risk (0–49 pts)';
    return {
      total: `${score} / 145`,
      gradeLabel: `Rotterdam pCMS ${tier}`,
      severity: sev,
      mortalityOrOutcome: `Dhaenens 2020 MRI prediction accuracy 87% (sens 97%, spec 84%; aligned with OpenPediNeuro 0–145 scale)`,
      actionSummary:
        score >= 50
          ? 'Preoperatively counsel parents on pCMS risk; plan telovelar approach minimizing dentate/SCP retraction and engage early SLT/rehab.'
          : 'Lower preoperative MRI pCMS risk; maintain careful vermis/SCP preservation.'
    };
  },

  // 8. FUNCTIONAL, EPILEPSY & PAIN (2)
  'engel-ilae': (inp) => {
    const dir = String(inp.direction || 'engel-to-ilae');
    const engelToIlae = {
      IA: { ilae: 'ILAE Class 1 / 1a', sev: 'ok', desc: 'Completely seizure-free since surgery (no auras)' },
      IB: { ilae: 'ILAE Class 2', sev: 'ok', desc: 'Nondisabling auras only; no disabling seizures' },
      IC: { ilae: 'ILAE Class 1–3 (time-dependent)', sev: 'ok', desc: 'Seizure-free >= 2 yrs after early post-op seizures' },
      ID: { ilae: 'ILAE Class 3 (if 1–3 days/yr)', sev: 'ok', desc: 'Generalized seizure on AED withdrawal only' },
      IIA: { ilae: 'ILAE Class 3', sev: 'warn', desc: 'Initially seizure-free, rare disabling seizures (1–3 days/yr)' },
      IIB: { ilae: 'ILAE Class 3', sev: 'warn', desc: 'Rare disabling seizures since surgery' },
      IIC: { ilae: 'ILAE Class 3', sev: 'warn', desc: 'Rare disabling seizures >= 2 yrs' },
      IID: { ilae: 'ILAE Class 3', sev: 'warn', desc: 'Nocturnal seizures only' },
      IIIA: { ilae: 'ILAE Class 4', sev: 'warn', desc: 'Worthwhile improvement (>50% reduction)' },
      IIIB: { ilae: 'ILAE Class 4', sev: 'warn', desc: 'Prolonged seizure-free intervals >50% follow-up' },
      IVA: { ilae: 'ILAE Class 5', sev: 'danger', desc: 'Significant reduction (<50% improvement)' },
      IVB: { ilae: 'ILAE Class 5', sev: 'danger', desc: 'No appreciable change' },
      IVC: { ilae: 'ILAE Class 6', sev: 'danger', desc: 'Worse (>100% increase in seizure days)' }
    };
    const ilaeToEngel = {
      '1': { engel: 'Engel Class IA', sev: 'ok', desc: 'Completely seizure-free, no auras' },
      '1a': { engel: 'Engel Class IA', sev: 'ok', desc: 'Completely seizure-free since surgery' },
      '2': { engel: 'Engel Class IB', sev: 'ok', desc: 'Only auras; no disabling seizures' },
      '3': { engel: 'Engel Class II (IIA–IID)', sev: 'warn', desc: '1–3 seizure days per year' },
      '4': { engel: 'Engel Class III (IIIA–IIIB)', sev: 'warn', desc: '4 seizure days/yr to 50% reduction' },
      '5': { engel: 'Engel Class IVA / IVB', sev: 'danger', desc: '<50% reduction up to 100% increase' },
      '6': { engel: 'Engel Class IVC', sev: 'danger', desc: '>100% increase in baseline seizure days' }
    };

    if (dir === 'ilae-to-engel') {
      const i = String(inp.ilaeClass || '1');
      const m = ilaeToEngel[i] || ilaeToEngel['1'];
      return {
        total: `ILAE ${i} <-> ${m.engel}`,
        gradeLabel: `ILAE Class ${i} maps to ${m.engel}`,
        severity: m.sev,
        mortalityOrOutcome: m.desc,
        actionSummary: m.sev === 'ok' ? 'Successful surgical epilepsy control; evaluate AED taper timing only after multidisciplinary review.' : 'Review video-EEG / post-op MRI for residual epileptogenic zone or VNS/DBS/RNS options.'
      };
    }

    const e = String(inp.engelClass || 'IA');
    const m = engelToIlae[e] || engelToIlae.IA;
    return {
      total: `Engel ${e} <-> ${m.ilae}`,
      gradeLabel: `Engel ${e} maps to ${m.ilae}`,
      severity: m.sev,
      mortalityOrOutcome: m.desc,
      actionSummary: m.sev === 'ok' ? 'Engel Class I seizure-free outcome achieved.' : 'Optimize anti-seizure medications and assess re-operation or neuromodulation candidacy.'
    };
  },

  'bni-facial': (inp) => {
    const p = String(inp.painGrade || 'I');
    const n = String(inp.numbnessGrade || 'I');
    const sev = p === 'IV' || p === 'V' || n === 'IV' ? 'danger' : p === 'III' || n === 'III' ? 'warn' : 'ok';
    const painSuccess = p === 'I' || p === 'II' || p === 'III';
    return {
      total: `Pain ${p} · Numb ${n}`,
      gradeLabel: `BNI Pain Grade ${p} · Facial Numbness Grade ${n}`,
      severity: sev,
      mortalityOrOutcome: painSuccess ? 'Favorable trigeminal pain control (BNI I–III)' : 'Refractory / recurrent trigeminal pain (BNI IV–V)',
      actionSummary:
        painSuccess
          ? n === 'IV' || n === 'III'
            ? 'Pain controlled, monitor bothersome trigeminal hypesthesia & corneal sensation.'
            : 'Successful trigeminal neuralgia pain outcome; continue routine follow-up.'
          : 'Suboptimal pain relief: titrate carbamazepine/oxcarbazepine and evaluate MVD, Gamma Knife SRS, or glycerol/balloon rhizotomy.'
    };
  }
};

export function computeScore(scoreId, rawInputs = {}) {
  const scoreDef = getScoreById(scoreId);
  const defaults = getDefaultInputs(scoreDef);
  const merged = { ...defaults, ...(rawInputs || {}) };
  if (scoreDef && Array.isArray(scoreDef.inputs)) {
    for (const inp of scoreDef.inputs) {
      if (inp.type === 'number') {
        const v = merged[inp.id];
        if (v === '' || v === null || v === undefined || !Number.isFinite(Number(v))) {
          merged[inp.id] = defaults[inp.id];
        } else {
          merged[inp.id] = Number(v);
        }
      }
    }
  }
  const engineFn = SCORE_ENGINE_MAP[scoreId];
  if (!engineFn) {
    throw new Error(`Unknown score engine requested: ${scoreId}`);
  }
  const res = engineFn(merged);
  const validSeverity = res.severity === 'ok' || res.severity === 'warn' || res.severity === 'danger' ? res.severity : 'warn';
  return {
    scoreId,
    total: res.total,
    gradeLabel: res.gradeLabel,
    severity: validSeverity,
    mortalityOrOutcome: res.mortalityOrOutcome,
    actionSummary: res.actionSummary,
    inputsSummary: fmtInputsSummary(scoreDef, merged)
  };
}

export const SUPPORTED_ENGINE_IDS = Object.freeze(Object.keys(SCORE_ENGINE_MAP));
