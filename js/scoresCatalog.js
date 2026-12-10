/**
 * OpenNeuroScores — Complete 42-Score Catalog Across 8 Subspecialty Domains
 * Zero external dependencies · All PubMed PMIDs verified against NCBI PubMed
 */

export const SUBSPECIALTY_DOMAINS = Object.freeze([
  {
    id: 'trauma-icu',
    name: 'Trauma & Neuro-ICU',
    shortName: 'Trauma & ICU',
    accent: 'rose',
    expectedCount: 7,
    description: 'GCS-Pupils, Marshall CT, Rotterdam CT, FOUR Coma, IMPACT Core TBI, Denver BCVI & Oslo cSDH.'
  },
  {
    id: 'cerebrovascular',
    name: 'Cerebrovascular & Hemorrhage',
    shortName: 'Cerebrovascular',
    accent: 'cyan',
    expectedCount: 8,
    description: 'Hunt & Hess, WFNS SAH, Fisher/mFisher, Hemphill ICH, FUNC, PHASES, Spetzler-Martin/Lawton-Young & Borden/Cognard.'
  },
  {
    id: 'neuro-ir-stroke',
    name: 'Neuro-IR & Stroke',
    shortName: 'Neuro-IR & Stroke',
    accent: 'amber',
    expectedCount: 5,
    description: '15-item bedside NIHSS, mRS (0–6), ASPECTS (0–10), Expanded eTICI (0–3) & ABCD2 TIA risk.'
  },
  {
    id: 'neuro-oncology-srs',
    name: 'Neuro-Oncology & SRS',
    shortName: 'Neuro-Oncology',
    accent: 'emerald',
    expectedCount: 6,
    description: 'KPS <-> ECOG crosswalk, RANO-Resect (1–4), Updated Molecular DS-GPA, RPA Class, Simpson (I–V) & Pollock-Flickinger RBAS.'
  },
  {
    id: 'skull-base-cn',
    name: 'Skull-Base & Cranial Nerves',
    shortName: 'Skull Base & CN',
    accent: 'cyan',
    expectedCount: 5,
    description: 'House-Brackmann (I–VI), Gardner-Robertson Hearing, Koos VS (I–IV), Knosp Cavernous (0–4) & Keros/Esposito-Kelly CSF Leak.'
  },
  {
    id: 'spine',
    name: 'Spine Trauma, Oncology & Myelopathy',
    shortName: 'Spine',
    accent: 'amber',
    expectedCount: 6,
    description: 'ASIA/ISNCSCI AIS A–E (/100 motor), mJOA & Nurick, TLICS, SLIC, SINS + Bilsky ESCC & SRS-Schwab modifiers.'
  },
  {
    id: 'pediatric',
    name: 'Pediatric Neurosurgery',
    shortName: 'Pediatric',
    accent: 'emerald',
    expectedCount: 3,
    description: 'Kulkarni ETVSS (0–90%), Evans Index & FOHR Ratio, and Rotterdam pCMS Risk Model.'
  },
  {
    id: 'functional-epilepsy',
    name: 'Functional, Epilepsy & Pain',
    shortName: 'Functional & Epilepsy',
    accent: 'rose',
    expectedCount: 2,
    description: 'Engel (I–IV) <-> ILAE (1–6) Seizure Outcome Crosswalk and BNI Facial Pain & Numbness (I–V).'
  }
]);

export const VERIFIED_EVIDENCE_REFS = Object.freeze([
  {
    pmid: '11283388',
    citation: 'Hemphill JC 3rd et al., Stroke 2001',
    title: 'The ICH score: a simple, reliable grading scale for intracerebral hemorrhage',
    domainId: 'cerebrovascular',
    scoreIds: ['ich-score']
  },
  {
    pmid: '16331165',
    citation: 'Maas AI et al., Neurosurgery 2005',
    title: 'Prediction of outcome in traumatic brain injury with computed tomographic characteristics (Rotterdam CT Score)',
    domainId: 'trauma-icu',
    scoreIds: ['rotterdam-ct', 'marshall-ct']
  },
  {
    pmid: '24290159',
    citation: 'Greving JP et al., Lancet Neurol 2014',
    title: 'Development of the PHASES score for prediction of risk of rupture of intracranial aneurysms',
    domainId: 'cerebrovascular',
    scoreIds: ['phases-aneurysm']
  },
  {
    pmid: '3760956',
    citation: 'Spetzler RF & Martin NA, J Neurosurg 1986',
    title: 'A proposed grading system for arteriovenous malformations',
    domainId: 'cerebrovascular',
    scoreIds: ['sm-lawton-young']
  },
  {
    pmid: '7862961',
    citation: 'Cognard C et al., Radiology 1995',
    title: 'Cerebral dural arteriovenous fistulas: clinical and angiographic correlation with revised venous drainage classification',
    domainId: 'cerebrovascular',
    scoreIds: ['borden-cognard']
  },
  {
    pmid: '10905241',
    citation: 'Barber PA et al., Lancet 2000',
    title: 'Validity and reliability of a quantitative computed tomography score in hyperacute stroke (ASPECTS)',
    domainId: 'neuro-ir-stroke',
    scoreIds: ['aspects']
  },
  {
    pmid: '32931399',
    citation: 'Sperduto PW et al., J Clin Oncol 2020',
    title: 'Survival in Patients With Brain Metastases: Updated Diagnosis-Specific Graded Prognostic Assessment (DS-GPA)',
    domainId: 'neuro-oncology-srs',
    scoreIds: ['ds-gpa']
  },
  {
    pmid: '35961053',
    citation: 'Karschnia P et al., Neuro Oncol 2023',
    title: 'Prognostic validation of a new classification system for extent of resection in glioblastoma: RANO resect group',
    domainId: 'neuro-oncology-srs',
    scoreIds: ['rano-resect']
  },
  {
    pmid: '3921901',
    citation: 'House JW & Brackmann DE, Otolaryngol Head Neck Surg 1985',
    title: 'Facial nerve grading system',
    domainId: 'skull-base-cn',
    scoreIds: ['house-brackmann']
  },
  {
    pmid: '8232800',
    citation: 'Knosp E et al., Neurosurgery 1993',
    title: 'Pituitary adenomas with invasion of the cavernous sinus space: MRI classification compared with surgical findings',
    domainId: 'skull-base-cn',
    scoreIds: ['knosp-cavernous']
  },
  {
    pmid: '20562730',
    citation: 'Fisher CG et al., Spine 2010',
    title: 'A novel classification system for spinal instability in neoplastic disease (SINS)',
    domainId: 'spine',
    scoreIds: ['sins-bilsky']
  },
  {
    pmid: '16307197',
    citation: 'Lee JY, Vaccaro AR et al., J Orthop Sci 2005',
    title: 'Thoracolumbar injury classification and severity score (TLICS)',
    domainId: 'spine',
    scoreIds: ['tlics']
  },
  {
    pmid: '19446842',
    citation: 'Kulkarni AV et al., J Pediatr 2009',
    title: 'Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus (ETV Success Score)',
    domainId: 'pediatric',
    scoreIds: ['kulkarni-etvss']
  },
  {
    pmid: '32072230',
    citation: 'Dhaenens BAE et al., Childs Nerv Syst 2020',
    title: 'Preoperative prediction of postoperative cerebellar mutism syndrome: Rotterdam pCMS prediction model',
    domainId: 'pediatric',
    scoreIds: ['rotterdam-pcms']
  },
  {
    pmid: '29631516',
    citation: 'Brennan PM, Murray GD, Teasdale GM, J Neurosurg 2018',
    title: 'Simplifying the use of prognostic information in TBI: The GCS-Pupils score',
    domainId: 'trauma-icu',
    scoreIds: ['gcs-p']
  },
  {
    pmid: '16178024',
    citation: 'Wijdicks EFM et al., Ann Neurol 2005',
    title: 'Validation of a new coma scale: The FOUR score',
    domainId: 'trauma-icu',
    scoreIds: ['four-coma']
  },
  {
    pmid: '28379528',
    citation: 'Stanišić M & Pripp AH, Neurosurgery 2017',
    title: 'A reliable grading system for prediction of chronic subdural hematoma recurrence requiring reoperation (Oslo CSDH)',
    domainId: 'trauma-icu',
    scoreIds: ['oslo-csdh']
  },
  {
    pmid: '16823296',
    citation: 'Frontera JA et al., Neurosurgery 2006',
    title: 'Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale',
    domainId: 'cerebrovascular',
    scoreIds: ['fisher-mfisher']
  },
  {
    pmid: '20190666',
    citation: 'Lawton MT et al., Neurosurgery 2010',
    title: 'A supplementary grading scale for selecting patients with brain arteriovenous malformations for surgery',
    domainId: 'cerebrovascular',
    scoreIds: ['sm-lawton-young']
  },
  {
    pmid: '17415166',
    citation: 'Esposito F, Kelly DF et al., Neurosurgery 2007',
    title: 'Graded repair of cranial base defects and cerebrospinal fluid leaks in transsphenoidal surgery',
    domainId: 'skull-base-cn',
    scoreIds: ['keros-esposito']
  },
  {
    pmid: '23756751',
    citation: 'Terran J, Schwab F et al., Neurosurgery 2013',
    title: 'The SRS-Schwab adult spinal deformity classification: assessment and clinical correlations',
    domainId: 'spine',
    scoreIds: ['srs-schwab']
  },
  {
    pmid: '37253096',
    citation: 'Karschnia P et al., Neuro Oncol 2023',
    title: 'Prognostic evaluation of re-resection for recurrent glioblastoma using the novel RANO classification',
    domainId: 'neuro-oncology-srs',
    scoreIds: ['rano-resect']
  }
]);

export const SCORES_CATALOG = Object.freeze([
  // =========================================================================
  // 1. TRAUMA & NEURO-ICU (7)
  // =========================================================================
  {
    id: 'gcs-p',
    name: 'GCS & GCS-Pupils (GCS-P)',
    shortName: 'GCS-P',
    domainId: 'trauma-icu',
    keywords: 'glasgow coma scale pupils reactivity trauma tbi intubated score 1 15',
    summary: 'Teasdale-Brennan Glasgow Coma Scale (3–15) minus Pupillary Reactivity Score (0–2) yielding GCS-P (1–15).',
    reference: 'Brennan PM, Murray GD, Teasdale GM, J Neurosurg 2018 (PMID 29631516)',
    pmid: '29631516',
    inputs: [
      {
        id: 'eye',
        label: 'Eye Opening (E)',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '4 — Spontaneous' },
          { value: '3', label: '3 — To speech / verbal command' },
          { value: '2', label: '2 — To pressure / pain' },
          { value: '1', label: '1 — None' }
        ]
      },
      {
        id: 'verbal',
        label: 'Verbal Response (V)',
        type: 'select',
        defaultValue: '5',
        options: [
          { value: '5', label: '5 — Oriented' },
          { value: '4', label: '4 — Confused' },
          { value: '3', label: '3 — Words (inappropriate)' },
          { value: '2', label: '2 — Sounds (incomprehensible)' },
          { value: '1', label: '1 — None' },
          { value: '1T', label: '1T — Intubated / Tracheostomy (scored 1)' }
        ]
      },
      {
        id: 'motor',
        label: 'Best Motor Response (M)',
        type: 'select',
        defaultValue: '6',
        options: [
          { value: '6', label: '6 — Obeys commands' },
          { value: '5', label: '5 — Localizes pain' },
          { value: '4', label: '4 — Normal flexion (withdrawal)' },
          { value: '3', label: '3 — Abnormal flexion (decorticate)' },
          { value: '2', label: '2 — Extension (decerebrate)' },
          { value: '1', label: '1 — None / flaccid' }
        ]
      },
      {
        id: 'pupilsUnreactive',
        label: 'Unreactive Pupils (PRS)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Both pupils reactive' },
          { value: '1', label: '1 — One pupil unreactive' },
          { value: '2', label: '2 — Both pupils unreactive' }
        ]
      }
    ]
  },
  {
    id: 'marshall-ct',
    name: 'Marshall CT Classification',
    shortName: 'Marshall CT',
    domainId: 'trauma-icu',
    keywords: 'marshall diffuse injury tbi head ct cisterns midline shift evacuated mass lesion',
    summary: 'TCDB head CT injury severity classification (Diffuse Injury I–IV, Evacuated V, Non-Evacuated Mass VI).',
    reference: 'Marshall LF et al., J Neurosurg 1991; compared in Maas AI et al., Neurosurgery 2005 (PMID 16331165)',
    pmid: '16331165',
    inputs: [
      {
        id: 'pathologyAbsent',
        label: 'No Visible Intracranial Pathology on CT',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'evacuatedMass',
        label: 'Any Mass Lesion Surgically Evacuated',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'massOver25ml',
        label: 'High / Mixed-Density Lesion > 25 mL Present',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'cisterns',
        label: 'Basal Cisterns Status',
        type: 'select',
        defaultValue: 'normal',
        options: [
          { value: 'normal', label: 'Present / Normal' },
          { value: 'compressed', label: 'Compressed' },
          { value: 'absent', label: 'Absent' }
        ]
      },
      {
        id: 'midlineShiftMm',
        label: 'Midline Shift (mm)',
        type: 'number',
        defaultValue: 0,
        min: 0,
        max: 30,
        step: 0.5
      }
    ]
  },
  {
    id: 'rotterdam-ct',
    name: 'Rotterdam CT Score',
    shortName: 'Rotterdam CT',
    domainId: 'trauma-icu',
    keywords: 'rotterdam ct score tbi cisterns shift epidural hematoma tsah ivh mortality',
    summary: 'Quantitative TBI admission CT score (1–6) predicting 6-month mortality from cisterns, shift, EDH, and tSAH/IVH.',
    reference: 'Maas AI et al., Neurosurgery 2005 (PMID 16331165)',
    pmid: '16331165',
    inputs: [
      {
        id: 'cisterns',
        label: 'Basal Cisterns',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Normal' },
          { value: '1', label: '1 — Compressed' },
          { value: '2', label: '2 — Absent' }
        ]
      },
      {
        id: 'shiftOver5',
        label: 'Midline Shift',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — <= 5 mm' },
          { value: '1', label: '1 — > 5 mm' }
        ]
      },
      {
        id: 'edhAbsent',
        label: 'Epidural Mass Lesion (EDH)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: '0 — Present (favorable vs intradural)' },
          { value: '1', label: '1 — Absent' }
        ]
      },
      {
        id: 'tsahOrIvh',
        label: 'Intraventricular Blood or Traumatic SAH',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Absent' },
          { value: '1', label: '1 — Present' }
        ]
      }
    ]
  },
  {
    id: 'four-coma',
    name: 'FOUR Coma Score',
    shortName: 'FOUR Score',
    domainId: 'trauma-icu',
    keywords: 'four score coma wijdicks intubated brainstem reflexes respiration locked-in icu',
    summary: 'Full Outline of UnResponsiveness (0–16) integrating eye, motor, brainstem reflexes, and respiratory drive.',
    reference: 'Wijdicks EFM et al., Ann Neurol 2005 (PMID 16178024)',
    pmid: '16178024',
    inputs: [
      {
        id: 'eye',
        label: 'Eye Response (E)',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '4 — Eyelids open/opened, tracking or blinking to command' },
          { value: '3', label: '3 — Eyelids open but not tracking' },
          { value: '2', label: '2 — Eyelids closed, open to loud voice' },
          { value: '1', label: '1 — Eyelids closed, open to pain' },
          { value: '0', label: '0 — Eyelids remain closed with pain' }
        ]
      },
      {
        id: 'motor',
        label: 'Motor Response (M)',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '4 — Thumbs-up, fist, or peace sign' },
          { value: '3', label: '3 — Localizing to pain' },
          { value: '2', label: '2 — Flexion response to pain' },
          { value: '1', label: '1 — Extension response to pain' },
          { value: '0', label: '0 — No response to pain or generalized myoclonus status' }
        ]
      },
      {
        id: 'brainstem',
        label: 'Brainstem Reflexes (B)',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '4 — Pupil and corneal reflexes present' },
          { value: '3', label: '3 — One pupil wide and fixed' },
          { value: '2', label: '2 — Pupil or corneal reflexes absent' },
          { value: '1', label: '1 — Pupil and corneal reflexes absent' },
          { value: '0', label: '0 — Absent pupil, corneal, and cough reflexes' }
        ]
      },
      {
        id: 'respiration',
        label: 'Respiration (R)',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '4 — Not intubated, regular breathing pattern' },
          { value: '3', label: '3 — Not intubated, Cheyne-Stokes breathing' },
          { value: '2', label: '2 — Not intubated, irregular breathing' },
          { value: '1', label: '1 — Breathes above ventilator rate' },
          { value: '0', label: '0 — Breathes at ventilator rate or apnea' }
        ]
      }
    ]
  },
  {
    id: 'impact-core',
    name: 'IMPACT Core TBI Prognostic Model',
    shortName: 'IMPACT Core',
    domainId: 'trauma-icu',
    keywords: 'impact tbi prognosis steyerberg mortality unfavorable outcome 6-month motor age pupil',
    summary: 'Steyerberg IMPACT Core model predicting 6-month mortality & unfavorable GOS from Age, GCS Motor, and Pupils (moderate-severe TBI).',
    reference: 'Steyerberg EW et al., PLoS Med 2008 · doi:10.1371/journal.pmed.0050165',
    pmid: null,
    inputs: [
      {
        id: 'ageYears',
        label: 'Patient Age (years, validated >= 14)',
        type: 'number',
        defaultValue: 45,
        min: 14,
        max: 100,
        step: 1
      },
      {
        id: 'gcsMotor',
        label: 'Post-Resuscitation GCS Motor Score',
        type: 'select',
        defaultValue: '5',
        options: [
          { value: '6', label: '6 — Obeys commands (0 pts)' },
          { value: '5', label: '5 — Localizes pain (0 pts)' },
          { value: '4', label: '4 — Flexion withdrawal (+2 pts)' },
          { value: '3', label: '3 — Abnormal flexion / decorticate (+4 pts)' },
          { value: '2', label: '2 — Extension / decerebrate (+6 pts)' },
          { value: '1', label: '1 — None / flaccid (+6 pts)' }
        ]
      },
      {
        id: 'pupilsUnreactive',
        label: 'Pupillary Reactivity',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: 'Both reactive (0 pts)' },
          { value: '1', label: 'One reactive, one fixed (+2 pts)' },
          { value: '2', label: 'Both unreactive (+4 pts)' }
        ]
      }
    ]
  },
  {
    id: 'denver-bcvi',
    name: 'Denver BCVI Grade',
    shortName: 'Denver BCVI',
    domainId: 'trauma-icu',
    keywords: 'denver biffl bcvi blunt cerebrovascular injury carotid vertebral dissection pseudoaneurysm',
    summary: 'Biffl / Denver CTA grading (I–V) for blunt carotid & vertebral artery injury with stroke risk & antithrombotic guidance.',
    reference: 'Biffl WL et al., Ann Surg 1999 / Denver Screening Criteria',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Denver / Biffl Angiographic Grade',
        type: 'select',
        defaultValue: 'I',
        options: [
          { value: 'I', label: 'Grade I — Luminal irregularity or dissection < 25% narrowing' },
          { value: 'II', label: 'Grade II — Dissection / hematoma >= 25% narrowing, thrombus, or intimal flap' },
          { value: 'III', label: 'Grade III — Pseudoaneurysm' },
          { value: 'IV', label: 'Grade IV — Complete vessel occlusion' },
          { value: 'V', label: 'Grade V — Vessel transection with free extravasation' }
        ]
      },
      {
        id: 'vessel',
        label: 'Affected Vascular Territory',
        type: 'select',
        defaultValue: 'carotid',
        options: [
          { value: 'carotid', label: 'Internal / Common Carotid Artery (ICA/CCA)' },
          { value: 'vertebral', label: 'Vertebral Artery (VA)' }
        ]
      }
    ]
  },
  {
    id: 'oslo-csdh',
    name: 'Oslo cSDH Recurrence Score',
    shortName: 'Oslo cSDH',
    domainId: 'trauma-icu',
    keywords: 'oslo chronic subdural hematoma csdh recurrence reoperation stanisic cavity volume',
    summary: 'Stanišić 0–5 point score predicting chronic subdural hematoma recurrence requiring reoperation after burr-hole drainage.',
    reference: 'Stanišić M & Pripp AH, Neurosurgery 2017 (PMID 28379528)',
    pmid: '28379528',
    inputs: [
      {
        id: 'ctAppearance',
        label: 'Preoperative CT Density & Architecture',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Hypodense, gradation, or trabecular subtype' },
          { value: '2', label: '2 pts — Isodense, hyperdense, laminar, or separated subtype' }
        ]
      },
      {
        id: 'preopVolOver130',
        label: 'Preoperative Hematoma Volume',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — <= 130 mL' },
          { value: '1', label: '1 pt — > 130 mL' }
        ]
      },
      {
        id: 'postopCavity',
        label: 'Postoperative Residual Cavity Volume (Day 1)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 80 mL' },
          { value: '1', label: '1 pt — 80 to 200 mL' },
          { value: '2', label: '2 pts — > 200 mL' }
        ]
      }
    ]
  },

  // =========================================================================
  // 2. CEREBROVASCULAR & HEMORRHAGE (8)
  // =========================================================================
  {
    id: 'hunt-hess',
    name: 'Hunt & Hess SAH Grade',
    shortName: 'Hunt & Hess',
    domainId: 'cerebrovascular',
    keywords: 'hunt hess subarachnoid hemorrhage sah aneurysm meningismus coma vasospasm',
    summary: 'Clinical grading (Grades I–V) of aneurysmal subarachnoid hemorrhage surgical risk & mortality.',
    reference: 'Hunt WE & Hess RM, J Neurosurg 1968',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Presenting Clinical Grade',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '1', label: 'Grade I — Asymptomatic or mild headache & slight nuchal rigidity' },
          { value: '2', label: 'Grade II — Moderate-severe headache, nuchal rigidity, no deficit other than CN palsy' },
          { value: '3', label: 'Grade III — Drowsiness, confusion, or mild focal neurological deficit' },
          { value: '4', label: 'Grade IV — Stupor, moderate-severe hemiparesis, early decerebrate rigidity' },
          { value: '5', label: 'Grade V — Deep coma, decerebrate posturing, moribund appearance' }
        ]
      },
      {
        id: 'seriousSystemicOrVasospasm',
        label: 'Add +1 Grade Modifier (Severe Systemic Disease or Severe Angiographic Vasospasm)',
        type: 'checkbox',
        defaultValue: false
      }
    ]
  },
  {
    id: 'wfns-sah',
    name: 'WFNS SAH Scale',
    shortName: 'WFNS SAH',
    domainId: 'cerebrovascular',
    keywords: 'wfns world federation neurosurgical societies sah gcs motor deficit aneurysm',
    summary: 'Objective GCS- and motor-deficit-anchored World Federation of Neurosurgical Societies SAH grading (I–V).',
    reference: 'Teasdale GM et al., J Neurol Neurosurg Psychiatry 1988 (WFNS Committee)',
    pmid: null,
    inputs: [
      {
        id: 'gcs',
        label: 'Admission Glasgow Coma Scale (GCS)',
        type: 'number',
        defaultValue: 15,
        min: 3,
        max: 15,
        step: 1
      },
      {
        id: 'motorDeficit',
        label: 'Focal Motor Deficit or Aphasia Present',
        type: 'checkbox',
        defaultValue: false
      }
    ]
  },
  {
    id: 'fisher-mfisher',
    name: 'Fisher & Modified Fisher SAH Scale',
    shortName: 'Fisher / mFisher',
    domainId: 'cerebrovascular',
    keywords: 'fisher modified fisher frontera vasospasm delayed cerebral ischemia ivh sah ct',
    summary: 'Simultaneously computes Original Fisher (1–4) and Frontera Modified Fisher (0–4) vasospasm / DCI risk.',
    reference: 'Frontera JA et al., Neurosurgery 2006 (PMID 16823296)',
    pmid: '16823296',
    inputs: [
      {
        id: 'bloodLoad',
        label: 'Subarachnoid Cisternal Blood Thickness on CT',
        type: 'select',
        defaultValue: 'thin',
        options: [
          { value: 'none', label: 'No SAH visible' },
          { value: 'thin', label: 'Thin / diffuse or focal SAH (< 1 mm thick)' },
          { value: 'thick', label: 'Thick SAH (>= 1 mm vertical clot / localized clot)' }
        ]
      },
      {
        id: 'ivhPresent',
        label: 'Intraventricular Hemorrhage (IVH) Present (Bilateral/Any)',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'ichPresent',
        label: 'Intraparenchymal Clot (ICH) Present',
        type: 'checkbox',
        defaultValue: false
      }
    ]
  },
  {
    id: 'ich-score',
    name: 'ICH Score (Hemphill)',
    shortName: 'ICH Score',
    domainId: 'cerebrovascular',
    keywords: 'ich intracerebral hemorrhage hemphill 30-day mortality score 0 6 volume ivh infratentorial',
    summary: 'Hemphill 0–6 point score stratifying 30-day mortality in spontaneous intracerebral hemorrhage.',
    reference: 'Hemphill JC 3rd et al., Stroke 2001 (PMID 11283388)',
    pmid: '11283388',
    inputs: [
      {
        id: 'gcsBand',
        label: 'Admission GCS Score',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — GCS 13–15' },
          { value: '1', label: '1 pt — GCS 5–12' },
          { value: '2', label: '2 pts — GCS 3–4' }
        ]
      },
      {
        id: 'volumeGe30',
        label: 'ICH Volume (ABC/2 >= 30 mL)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 30 mL' },
          { value: '1', label: '1 pt — >= 30 mL' }
        ]
      },
      {
        id: 'ivh',
        label: 'Intraventricular Hemorrhage (IVH)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — No IVH' },
          { value: '1', label: '1 pt — IVH present' }
        ]
      },
      {
        id: 'infratentorial',
        label: 'Infratentorial Origin',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Supratentorial' },
          { value: '1', label: '1 pt — Infratentorial (brainstem / cerebellum)' }
        ]
      },
      {
        id: 'ageGe80',
        label: 'Age >= 80 Years',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 80 years' },
          { value: '1', label: '1 pt — >= 80 years' }
        ]
      }
    ]
  },
  {
    id: 'func-score',
    name: 'FUNC Score (90-Day ICH Recovery)',
    shortName: 'FUNC Score',
    domainId: 'cerebrovascular',
    keywords: 'func score rost 2008 functional independence ich intracerebral hemorrhage 0 11',
    summary: 'Rost 0–11 score estimating probability of 90-day functional independence (GOS >= 4) after primary ICH.',
    reference: 'Rost NS et al., Stroke 2008 · doi:10.1161/STROKEAHA.107.512202',
    pmid: null,
    inputs: [
      {
        id: 'volumeBand',
        label: 'ICH Volume',
        type: 'select',
        defaultValue: '4',
        options: [
          { value: '4', label: '+4 pts — < 30 mL' },
          { value: '2', label: '+2 pts — 30–60 mL' },
          { value: '0', label: '0 pts — > 60 mL' }
        ]
      },
      {
        id: 'ageBand',
        label: 'Age',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '2', label: '+2 pts — < 70 years' },
          { value: '1', label: '+1 pt — 70–79 years' },
          { value: '0', label: '0 pts — >= 80 years' }
        ]
      },
      {
        id: 'location',
        label: 'ICH Location',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '2', label: '+2 pts — Lobar' },
          { value: '1', label: '+1 pt — Deep (basal ganglia / thalamus)' },
          { value: '0', label: '0 pts — Infratentorial' }
        ]
      },
      {
        id: 'gcsGe9',
        label: 'Admission GCS',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '2', label: '+2 pts — GCS >= 9' },
          { value: '0', label: '0 pts — GCS <= 8' }
        ]
      },
      {
        id: 'noPreIchCogImpairment',
        label: 'Pre-ICH Cognitive Impairment',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '1', label: '+1 pt — Absent (intact baseline cognition)' },
          { value: '0', label: '0 pts — Present' }
        ]
      }
    ]
  },
  {
    id: 'phases-aneurysm',
    name: 'PHASES 5-Yr Rupture Risk',
    shortName: 'PHASES',
    domainId: 'cerebrovascular',
    keywords: 'phases unruptured intracranial aneurysm 5-year rupture risk greving size site',
    summary: 'Greving pooled-cohort 5-year rupture risk score (0–22 points) for unruptured intracranial saccular aneurysms.',
    reference: 'Greving JP et al., Lancet Neurol 2014 (PMID 24290159)',
    pmid: '24290159',
    inputs: [
      {
        id: 'population',
        label: 'P — Population',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — North American or European (other than Finnish)' },
          { value: '3', label: '+3 pts — Japanese' },
          { value: '5', label: '+5 pts — Finnish' }
        ]
      },
      {
        id: 'hypertension',
        label: 'H — Hypertension',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — No' },
          { value: '1', label: '+1 pt — Yes' }
        ]
      },
      {
        id: 'ageGe70',
        label: 'A — Age',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 70 years' },
          { value: '1', label: '+1 pt — >= 70 years' }
        ]
      },
      {
        id: 'sizeBand',
        label: 'S — Maximum Aneurysm Size',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 7.0 mm' },
          { value: '3', label: '+3 pts — 7.0–9.9 mm' },
          { value: '6', label: '+6 pts — 10.0–19.9 mm' },
          { value: '10', label: '+10 pts — >= 20.0 mm' }
        ]
      },
      {
        id: 'earlierSah',
        label: 'E — Earlier SAH from Another Aneurysm',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — No' },
          { value: '1', label: '+1 pt — Yes' }
        ]
      },
      {
        id: 'site',
        label: 'S — Aneurysm Site',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — ICA (Internal Carotid Artery)' },
          { value: '2', label: '+2 pts — MCA (Middle Cerebral Artery)' },
          { value: '4', label: '+4 pts — ACA / PCom / Posterior Circulation' }
        ]
      }
    ]
  },
  {
    id: 'sm-lawton-young',
    name: 'Spetzler-Martin + Lawton-Young (1–10)',
    shortName: 'SM + Lawton-Young',
    domainId: 'cerebrovascular',
    keywords: 'spetzler martin lawton young supplementary avm arteriovenous malformation surgery grade',
    summary: 'Classic Spetzler-Martin (1–5) plus Lawton-Young Supplementary AVM Grade (1–5) yielding combined Supp-SM (2–10 / <=6 operable cut-off).',
    reference: 'Spetzler RF & Martin NA, J Neurosurg 1986 (PMID 3760956); Lawton MT et al., Neurosurgery 2010 (PMID 20190666)',
    pmid: '3760956',
    inputs: [
      {
        id: 'sizeBand',
        label: 'Nidus Maximum Size (SM)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '1', label: '1 pt — Small (< 3 cm)' },
          { value: '2', label: '2 pts — Medium (3–6 cm)' },
          { value: '3', label: '3 pts — Large (> 6 cm)' }
        ]
      },
      {
        id: 'eloquence',
        label: 'Eloquence of Adjacent Brain (SM)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Non-eloquent' },
          { value: '1', label: '1 pt — Eloquent (sensorimotor, language, visual, brainstem, deep nuclei)' }
        ]
      },
      {
        id: 'deepVenous',
        label: 'Deep Venous Drainage (SM)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Superficial only' },
          { value: '1', label: '1 pt — Any deep venous drainage' }
        ]
      },
      {
        id: 'ageBand',
        label: 'Patient Age (Lawton-Young Supp)',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '1', label: '1 pt — < 20 years' },
          { value: '2', label: '2 pts — 20–40 years' },
          { value: '3', label: '3 pts — > 40 years' }
        ]
      },
      {
        id: 'unruptured',
        label: 'Hemorrhagic Presentation (Lawton-Young Supp)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Ruptured (prior hemorrhage)' },
          { value: '1', label: '1 pt — Unruptured' }
        ]
      },
      {
        id: 'diffuseNidus',
        label: 'Nidal Diffuseness (Lawton-Young Supp)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Compact nidus' },
          { value: '1', label: '1 pt — Diffuse nidus' }
        ]
      }
    ]
  },
  {
    id: 'borden-cognard',
    name: 'Borden & Cognard dAVF Classification',
    shortName: 'Borden & Cognard',
    domainId: 'cerebrovascular',
    keywords: 'borden cognard davf dural arteriovenous fistula cortical venous drainage reflux hemorrhage',
    summary: 'Unified Borden (Types I–III) and Cognard (Types I–V) cranial dural AVF venous drainage & hemorrhage risk stratification.',
    reference: 'Cognard C et al., Radiology 1995 (PMID 7862961); Borden JA et al., J Neurosurg 1995',
    pmid: '7862961',
    inputs: [
      {
        id: 'pattern',
        label: 'Angiographic Venous Drainage Pattern',
        type: 'select',
        defaultValue: 'cognard-I',
        options: [
          { value: 'cognard-I', label: 'Cognard I / Borden I — Sinus drainage only, antegrade flow, no CVD' },
          { value: 'cognard-IIa', label: 'Cognard IIa / Borden I — Sinus drainage with retrograde sinus reflux, no CVD' },
          { value: 'cognard-IIb', label: 'Cognard IIb / Borden II — Sinus drainage (antegrade) + cortical venous reflux (CVD)' },
          { value: 'cognard-IIab', label: 'Cognard IIa+b / Borden II — Retrograde sinus reflux + cortical venous reflux (CVD)' },
          { value: 'cognard-III', label: 'Cognard III / Borden III — Direct drainage into cortical vein (no ectasia)' },
          { value: 'cognard-IV', label: 'Cognard IV / Borden III — Direct cortical vein drainage WITH venous ectasia (>5mm / 3x)' },
          { value: 'cognard-V', label: 'Cognard V / Borden III — Direct drainage into spinal perimedullary veins (myelopathy)' }
        ]
      }
    ]
  },

  // =========================================================================
  // 3. NEURO-IR & STROKE (5)
  // =========================================================================
  {
    id: 'nihss',
    name: 'NIHSS (Full 15-Item Bedside Score)',
    shortName: 'NIHSS (15-Item)',
    domainId: 'neuro-ir-stroke',
    keywords: 'nihss stroke scale 15 items thrombolysis thrombectomy lvo 0 42',
    summary: 'Complete 15-item National Institutes of Health Stroke Scale (0–42) quantifying acute neurological deficit.',
    reference: 'Brott T et al., Stroke 1989 (NINDS NIHSS)',
    pmid: null,
    inputs: [
      {
        id: 'i1a',
        label: '1a. Level of Consciousness',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Alert; keenly responsive' },
          { value: '1', label: '1 — Not alert; arousable by minor stimulation' },
          { value: '2', label: '2 — Not alert; requires repeated/strong stimulation' },
          { value: '3', label: '3 — Coma / only reflex motor or autonomic responses' }
        ]
      },
      {
        id: 'i1b',
        label: '1b. LOC Questions (Month & Age)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Answers both correctly' },
          { value: '1', label: '1 — Answers one correctly' },
          { value: '2', label: '2 — Answers neither correctly' }
        ]
      },
      {
        id: 'i1c',
        label: '1c. LOC Commands (Open/Close Eyes & Grip)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Performs both tasks correctly' },
          { value: '1', label: '1 — Performs one task correctly' },
          { value: '2', label: '2 — Performs neither task correctly' }
        ]
      },
      {
        id: 'i2',
        label: '2. Best Gaze',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Normal' },
          { value: '1', label: '1 — Partial gaze palsy' },
          { value: '2', label: '2 — Forced deviation or total gaze paresis' }
        ]
      },
      {
        id: 'i3',
        label: '3. Visual Fields',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No visual loss' },
          { value: '1', label: '1 — Partial hemianopia' },
          { value: '2', label: '2 — Complete hemianopia' },
          { value: '3', label: '3 — Bilateral hemianopia / cortical blindness' }
        ]
      },
      {
        id: 'i4',
        label: '4. Facial Palsy',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Normal symmetrical movements' },
          { value: '1', label: '1 — Minor paralysis (flattened nasolabial fold)' },
          { value: '2', label: '2 — Partial paralysis (lower face)' },
          { value: '3', label: '3 — Complete paralysis (upper & lower face)' }
        ]
      },
      {
        id: 'i5a',
        label: '5a. Motor Left Arm (10s hold at 90°/45°)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No drift' },
          { value: '1', label: '1 — Drift before 10s, does not hit bed' },
          { value: '2', label: '2 — Some effort against gravity, hits bed' },
          { value: '3', label: '3 — No effort against gravity' },
          { value: '4', label: '4 — No movement' }
        ]
      },
      {
        id: 'i5b',
        label: '5b. Motor Right Arm (10s hold at 90°/45°)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No drift' },
          { value: '1', label: '1 — Drift before 10s, does not hit bed' },
          { value: '2', label: '2 — Some effort against gravity, hits bed' },
          { value: '3', label: '3 — No effort against gravity' },
          { value: '4', label: '4 — No movement' }
        ]
      },
      {
        id: 'i6a',
        label: '6a. Motor Left Leg (5s hold at 30°)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No drift' },
          { value: '1', label: '1 — Drift before 5s, does not hit bed' },
          { value: '2', label: '2 — Some effort against gravity, hits bed' },
          { value: '3', label: '3 — No effort against gravity' },
          { value: '4', label: '4 — No movement' }
        ]
      },
      {
        id: 'i6b',
        label: '6b. Motor Right Leg (5s hold at 30°)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No drift' },
          { value: '1', label: '1 — Drift before 5s, does not hit bed' },
          { value: '2', label: '2 — Some effort against gravity, hits bed' },
          { value: '3', label: '3 — No effort against gravity' },
          { value: '4', label: '4 — No movement' }
        ]
      },
      {
        id: 'i7',
        label: '7. Limb Ataxia',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Absent' },
          { value: '1', label: '1 — Present in one limb' },
          { value: '2', label: '2 — Present in two limbs' }
        ]
      },
      {
        id: 'i8',
        label: '8. Sensory',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Normal; no sensory loss' },
          { value: '1', label: '1 — Mild-to-moderate sensory loss' },
          { value: '2', label: '2 — Severe or total sensory loss' }
        ]
      },
      {
        id: 'i9',
        label: '9. Best Language',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No aphasia; normal' },
          { value: '1', label: '1 — Mild-to-moderate aphasia' },
          { value: '2', label: '2 — Severe aphasia' },
          { value: '3', label: '3 — Mute, global aphasia' }
        ]
      },
      {
        id: 'i10',
        label: '10. Dysarthria',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — Normal' },
          { value: '1', label: '1 — Mild-to-moderate slurring' },
          { value: '2', label: '2 — Severe dysarthria / anarthria' }
        ]
      },
      {
        id: 'i11',
        label: '11. Extinction & Inattention (Neglect)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 — No abnormality' },
          { value: '1', label: '1 — Visual, tactile, auditory, or personal inattention (1 modality)' },
          { value: '2', label: '2 — Profound hemi-inattention (>1 modality)' }
        ]
      }
    ]
  },
  {
    id: 'mrs',
    name: 'Modified Rankin Scale (mRS 0–6)',
    shortName: 'mRS (0–6)',
    domainId: 'neuro-ir-stroke',
    keywords: 'modified rankin scale mrs 0 6 functional outcome stroke thrombectomy independence',
    summary: 'Global 0–6 disability outcome scale tracking functional independence (mRS 0–2) after stroke or neuro-intervention.',
    reference: 'van Swieten JC et al., Stroke 1988 / Rankin 1957',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Modified Rankin Scale Score',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: '0 — No symptoms at all' },
          { value: '1', label: '1 — No significant disability despite symptoms; able to carry out all usual duties' },
          { value: '2', label: '2 — Slight disability; unable to carry out all previous activities, independent' },
          { value: '3', label: '3 — Moderate disability; requires some help, walks without assistance' },
          { value: '4', label: '4 — Moderately severe disability; unable to walk or attend bodily needs unassisted' },
          { value: '5', label: '5 — Severe disability; bedridden, incontinent, constant nursing care' },
          { value: '6', label: '6 — Dead' }
        ]
      }
    ]
  },
  {
    id: 'aspects',
    name: 'ASPECTS (0–10)',
    shortName: 'ASPECTS',
    domainId: 'neuro-ir-stroke',
    keywords: 'aspects alberta stroke programme early ct score mca ischemic core thrombectomy 0 10',
    summary: '10-point MCA territory NCCT early ischemic change score (start 10, minus 1 per hypoattenuated region).',
    reference: 'Barber PA et al., Lancet 2000 (PMID 10905241)',
    pmid: '10905241',
    inputs: [
      { id: 'c', label: 'C — Caudate Nucleus (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'l', label: 'L — Lentiform Nucleus (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'ic', label: 'IC — Internal Capsule (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'i', label: 'I — Insular Ribbon (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm1', label: 'M1 — Anterior MCA Cortex (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm2', label: 'M2 — MCA Cortex Lateral to Insula (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm3', label: 'M3 — Posterior MCA Cortex (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm4', label: 'M4 — Anterior MCA Superior Territory (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm5', label: 'M5 — Lateral MCA Superior Territory (Early Ischemic Change)', type: 'checkbox', defaultValue: false },
      { id: 'm6', label: 'M6 — Posterior MCA Superior Territory (Early Ischemic Change)', type: 'checkbox', defaultValue: false }
    ]
  },
  {
    id: 'etici',
    name: 'Expanded eTICI (0–3)',
    shortName: 'Expanded eTICI',
    domainId: 'neuro-ir-stroke',
    keywords: 'etici expanded tici reperfusion angiographic thrombectomy 2b50 2b67 2c 3 liebeskind',
    summary: 'Granular 7-tier HERMES angiographic reperfusion scale (0, 1, 2a, 2b50, 2b67, 2c, 3) post-thrombectomy.',
    reference: 'Liebeskind DS et al., Stroke 2019 (HERMES eTICI)',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Final DSA Reperfusion Grade',
        type: 'select',
        defaultValue: '2c',
        options: [
          { value: '0', label: 'eTICI 0 — No reperfusion (0%)' },
          { value: '1', label: 'eTICI 1 — Antegrade reperfusion past occlusion, minimal branch filling' },
          { value: '2a', label: 'eTICI 2a — Partial reperfusion of 1%–49% of target territory' },
          { value: '2b50', label: 'eTICI 2b50 — Reperfusion of 50%–66% of target territory' },
          { value: '2b67', label: 'eTICI 2b67 — Reperfusion of 67%–89% of target territory' },
          { value: '2c', label: 'eTICI 2c — Near-complete reperfusion (90%–99%)' },
          { value: '3', label: 'eTICI 3 — Complete reperfusion (100%)' }
        ]
      }
    ]
  },
  {
    id: 'abcd2',
    name: 'ABCD2 TIA Risk Score',
    shortName: 'ABCD2 TIA',
    domainId: 'neuro-ir-stroke',
    keywords: 'abcd2 tia transient ischemic attack stroke risk 2-day 7-day 90-day',
    summary: 'Johnston 0–7 point score quantifying 2-, 7-, and 90-day ischemic stroke risk after transient ischemic attack.',
    reference: 'Johnston SC et al., Lancet 2007',
    pmid: null,
    inputs: [
      {
        id: 'ageGe60',
        label: 'Age >= 60 Years',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 60 years' },
          { value: '1', label: '+1 pt — >= 60 years' }
        ]
      },
      {
        id: 'bpGe140_90',
        label: 'Blood Pressure >= 140/90 mmHg at Presentation',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 140/90 mmHg' },
          { value: '1', label: '+1 pt — SBP >= 140 or DBP >= 90 mmHg' }
        ]
      },
      {
        id: 'clinicalFeatures',
        label: 'Clinical Features',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: '0 pts — Other symptoms (no speech impairment or weakness)' },
          { value: '1', label: '+1 pt — Speech impairment without weakness' },
          { value: '2', label: '+2 pts — Unilateral weakness' }
        ]
      },
      {
        id: 'duration',
        label: 'Duration of Symptoms',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: '0 pts — < 10 minutes' },
          { value: '1', label: '+1 pt — 10–59 minutes' },
          { value: '2', label: '+2 pts — >= 60 minutes' }
        ]
      },
      {
        id: 'diabetes',
        label: 'Diabetes Mellitus',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — No' },
          { value: '1', label: '+1 pt — Yes' }
        ]
      }
    ]
  },

  // =========================================================================
  // 4. NEURO-ONCOLOGY & SRS (6)
  // =========================================================================
  {
    id: 'kps-ecog',
    name: 'KPS <-> ECOG Crosswalk',
    shortName: 'KPS <-> ECOG',
    domainId: 'neuro-oncology-srs',
    keywords: 'karnofsky performance status kps ecog zubrod crosswalk oncology clinical trial',
    summary: 'Bidirectional functional performance crosswalk translating Karnofsky Performance Status (100–0) <-> ECOG/WHO (0–5).',
    reference: 'Karnofsky DA 1949; Oken MM et al., Am J Clin Oncol 1982; Ma et al. Crosswalk',
    pmid: null,
    inputs: [
      {
        id: 'direction',
        label: 'Crosswalk Direction',
        type: 'select',
        defaultValue: 'kps-to-ecog',
        options: [
          { value: 'kps-to-ecog', label: 'KPS -> ECOG Grade' },
          { value: 'ecog-to-kps', label: 'ECOG Grade -> KPS Range' }
        ]
      },
      {
        id: 'kps',
        label: 'Karnofsky Performance Status (KPS, used in KPS -> ECOG)',
        type: 'select',
        defaultValue: '90',
        options: [
          { value: '100', label: '100 — Normal; no complaints or evidence of disease' },
          { value: '90', label: '90 — Able to carry on normal activity; minor signs/symptoms' },
          { value: '80', label: '80 — Normal activity with effort; some signs/symptoms' },
          { value: '70', label: '70 — Cares for self; unable to carry on normal activity/active work' },
          { value: '60', label: '60 — Requires occasional assistance; cares for most personal needs' },
          { value: '50', label: '50 — Requires considerable assistance and frequent medical care' },
          { value: '40', label: '40 — Disabled; requires special care and assistance' },
          { value: '30', label: '30 — Severely disabled; hospitalization indicated' },
          { value: '20', label: '20 — Very sick; hospitalization & active supportive treatment' },
          { value: '10', label: '10 — Moribund; fatal processes progressing rapidly' },
          { value: '0', label: '0 — Dead' }
        ]
      },
      {
        id: 'ecog',
        label: 'ECOG / WHO Performance Status (used in ECOG -> KPS)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: 'ECOG 0 — Fully active, unrestricted' },
          { value: '1', label: 'ECOG 1 — Restricted in physically strenuous activity, ambulatory' },
          { value: '2', label: 'ECOG 2 — Ambulatory & capable of self-care, up >50% waking hours' },
          { value: '3', label: 'ECOG 3 — Capable of limited self-care, confined >50% waking hours' },
          { value: '4', label: 'ECOG 4 — Completely disabled, totally confined to bed/chair' },
          { value: '5', label: 'ECOG 5 — Dead' }
        ]
      }
    ]
  },
  {
    id: 'rano-resect',
    name: 'RANO-Resect Class (1–4)',
    shortName: 'RANO-Resect',
    domainId: 'neuro-oncology-srs',
    keywords: 'rano resect karschnia glioblastoma eor extent of resection supramaximal complete subtotal biopsy',
    summary: 'Karschnia RANO-Resect volumetric glioma extent-of-resection classification (Classes 1–4) predicting survival.',
    reference: 'Karschnia P et al., Neuro Oncol 2023 (PMID 35961053; recurrent GBM PMID 37253096)',
    pmid: '35961053',
    inputs: [
      {
        id: 'biopsyOnly',
        label: 'Biopsy Only (No Tumor Volume Reduction Intended)',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'residualCeCm3',
        label: 'Post-Op Residual Contrast-Enhancing (CE) Tumor (cm³)',
        type: 'number',
        defaultValue: 0,
        min: 0,
        max: 250,
        step: 0.1
      },
      {
        id: 'residualNonCeCm3',
        label: 'Post-Op Residual Non-CE (T2-FLAIR) Tumor (cm³)',
        type: 'number',
        defaultValue: 3.5,
        min: 0,
        max: 400,
        step: 0.5
      }
    ]
  },
  {
    id: 'ds-gpa',
    name: 'Updated Molecular DS-GPA',
    shortName: 'Molecular DS-GPA',
    domainId: 'neuro-oncology-srs',
    keywords: 'ds-gpa sperduto brain metastases egfr alk braf her2 molecular survival eligibility quotient',
    summary: 'Sperduto 2020 molecular Diagnosis-Specific Graded Prognostic Assessment (0.0–4.0) across Lung, Breast, Melanoma, RCC & GI.',
    reference: 'Sperduto PW et al., J Clin Oncol 2020 (PMID 32931399)',
    pmid: '32931399',
    inputs: [
      {
        id: 'primaryType',
        label: 'Primary Tumor Histology',
        type: 'select',
        defaultValue: 'nsclc-adeno',
        options: [
          { value: 'nsclc-adeno', label: 'NSCLC — Adenocarcinoma (Lung-molGPA)' },
          { value: 'nsclc-nonadeno', label: 'NSCLC — Non-Adenocarcinoma' },
          { value: 'breast', label: 'Breast Cancer (Breast-GPA)' },
          { value: 'melanoma', label: 'Melanoma (Melanoma-molGPA)' },
          { value: 'rcc', label: 'Renal Cell Carcinoma (Renal-GPA)' },
          { value: 'gi', label: 'Gastrointestinal Cancer (GI-GPA)' }
        ]
      },
      {
        id: 'kpsBand',
        label: 'Karnofsky Performance Status (KPS)',
        type: 'select',
        defaultValue: '90-100',
        options: [
          { value: '90-100', label: 'KPS 90–100 (histology-weighted)' },
          { value: '70-80', label: 'KPS 70–80 (histology-weighted)' },
          { value: '<=60', label: 'KPS <= 60 (0.0 pts)' }
        ]
      },
      {
        id: 'ageBand',
        label: 'Patient Age',
        type: 'select',
        defaultValue: '<60',
        options: [
          { value: '<60', label: '< 60 years (favorable across all histologies)' },
          { value: '60-69', label: '60–69 years (<70 favorable for Lung/Melanoma)' },
          { value: '>=70', label: '>= 70 years (0.0 pts)' }
        ]
      },
      {
        id: 'ecmPresent',
        label: 'Extracranial Metastases (ECM) Present',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'bmCount',
        label: 'Number of Brain Metastases',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '1', label: '1 solitary brain metastasis' },
          { value: '2-4', label: '2–4 brain metastases' },
          { value: '>4', label: '> 4 brain metastases' }
        ]
      },
      {
        id: 'molecularProfile',
        label: 'Actionable Molecular / Subtype / Lab Profile',
        type: 'select',
        defaultValue: 'favorable',
        options: [
          { value: 'favorable', label: 'Favorable (EGFR/ALK+ & PD-L1, Luminal B HER2+/HR+, BRAF+, or RCC Hgb >12.5)' },
          { value: 'intermediate', label: 'Intermediate (EGFR/ALK+ or PD-L1+, HER2-Enriched / Luminal A)' },
          { value: 'unfavorable', label: 'Unfavorable (EGFR/ALK/BRAF-neg, Basal/Triple-Negative, or RCC Hgb <=12.5)' }
        ]
      }
    ]
  },
  {
    id: 'rpa-glioma',
    name: 'RPA Class (I–III / Curran)',
    shortName: 'RPA Class',
    domainId: 'neuro-oncology-srs',
    keywords: 'rpa recursive partitioning analysis rtog gaspar curran brain metastases glioma class I II III',
    summary: 'RTOG Recursive Partitioning Analysis classifying Brain Metastases (Class I–III) and High-Grade Glioma prognostic groups.',
    reference: 'Gaspar L et al., Int J Radiat Oncol Biol Phys 1997; Curran WJ et al., JNCI 1993',
    pmid: null,
    inputs: [
      {
        id: 'context',
        label: 'Clinical Context',
        type: 'select',
        defaultValue: 'brain-met-rtog',
        options: [
          { value: 'brain-met-rtog', label: 'Brain Metastases (RTOG Gaspar RPA Class I–III)' },
          { value: 'glioma-curran', label: 'Malignant Glioma / GBM (Curran Simplified RPA Tiers)' }
        ]
      },
      {
        id: 'ageYears',
        label: 'Patient Age (years)',
        type: 'number',
        defaultValue: 58,
        min: 18,
        max: 95,
        step: 1
      },
      {
        id: 'kps',
        label: 'KPS (10–100)',
        type: 'number',
        defaultValue: 80,
        min: 10,
        max: 100,
        step: 10
      },
      {
        id: 'primaryControlled',
        label: 'Primary Tumor Controlled (for Brain Mets)',
        type: 'checkbox',
        defaultValue: true
      },
      {
        id: 'extracranialMets',
        label: 'Extracranial Metastases Present (for Brain Mets)',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'neuroFunctionGood',
        label: 'Able to Work / Normal-Mild Neuro Deficit (for Glioma)',
        type: 'checkbox',
        defaultValue: true
      }
    ]
  },
  {
    id: 'simpson-grade',
    name: 'Simpson Meningioma Resection Grade (I–V)',
    shortName: 'Simpson (I–V)',
    domainId: 'neuro-oncology-srs',
    keywords: 'simpson meningioma resection grade I II III IV V recurrence dura bone',
    summary: 'Simpson surgical completeness grading (I–V) estimating 10-year meningioma recurrence risk & adjuvant SRS planning.',
    reference: 'Simpson D, J Neurol Neurosurg Psychiatry 1957',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Simpson Grade of Meningioma Resection',
        type: 'select',
        defaultValue: 'I',
        options: [
          { value: 'I', label: 'Grade I — Macroscopically complete removal + excision of dural attachment & abnormal bone' },
          { value: 'II', label: 'Grade II — Macroscopically complete removal + coagulation of dural attachment' },
          { value: 'III', label: 'Grade III — Macroscopically complete removal of intradural tumor without dural resection/coagulation' },
          { value: 'IV', label: 'Grade IV — Partial / subtotal removal leaving intradural tumor in situ' },
          { value: 'V', label: 'Grade V — Simple decompression with or without biopsy' }
        ]
      }
    ]
  },
  {
    id: 'pollock-flickinger',
    name: 'Pollock-Flickinger RBAS',
    shortName: 'Modified RBAS',
    domainId: 'neuro-oncology-srs',
    keywords: 'pollock flickinger rbas radiosurgery based avm score gamma knife srs obliteration',
    summary: 'Modified Radiosurgery-Based AVM Score: 0.1*Volume + 0.02*Age + Location weight predicting SRS obliteration without new deficit.',
    reference: 'Pollock BE & Flickinger JC, Int J Radiat Oncol Biol Phys 2008',
    pmid: null,
    inputs: [
      {
        id: 'volumeCm3',
        label: 'AVM Target Volume (cm³ / mL)',
        type: 'number',
        defaultValue: 3.2,
        min: 0.1,
        max: 60,
        step: 0.1
      },
      {
        id: 'ageYears',
        label: 'Patient Age (years)',
        type: 'number',
        defaultValue: 38,
        min: 1,
        max: 95,
        step: 1
      },
      {
        id: 'location',
        label: 'Anatomic Location',
        type: 'select',
        defaultValue: 'superficial',
        options: [
          { value: 'superficial', label: '0 — Hemispheric / Corpus Callosum / Cerebellar' },
          { value: 'deep', label: '1 — Deep (Basal Ganglia, Thalamus, or Brainstem)' }
        ]
      },
      {
        id: 'locationWeight',
        label: 'Model Location Coefficient',
        type: 'select',
        defaultValue: '0.3',
        options: [
          { value: '0.3', label: '0.3 (Original 2008 Pollock-Flickinger Modified RBAS)' },
          { value: '0.5', label: '0.5 (Alternative Validation Weighting)' }
        ]
      }
    ]
  },

  // =========================================================================
  // 5. SKULL-BASE & CRANIAL NERVES (5)
  // =========================================================================
  {
    id: 'house-brackmann',
    name: 'House-Brackmann Facial Nerve (I–VI)',
    shortName: 'House-Brackmann',
    domainId: 'skull-base-cn',
    keywords: 'house brackmann facial nerve cn vii palsy cpa vestibular schwannoma eye closure',
    summary: 'Standardized Grade I–VI facial nerve motor grading with corneal exposure protection guidance.',
    reference: 'House JW & Brackmann DE, Otolaryngol Head Neck Surg 1985 (PMID 3921901)',
    pmid: '3921901',
    inputs: [
      {
        id: 'grade',
        label: 'House-Brackmann Facial Nerve Grade',
        type: 'select',
        defaultValue: 'I',
        options: [
          { value: 'I', label: 'Grade I — Normal symmetric facial function in all areas' },
          { value: 'II', label: 'Grade II — Mild dysfunction; slight weakness on close inspection; complete eye closure with minimal effort' },
          { value: 'III', label: 'Grade III — Moderate dysfunction; obvious but not disfiguring; complete eye closure with effort' },
          { value: 'IV', label: 'Grade IV — Moderately severe dysfunction; disfiguring asymmetry; incomplete eye closure' },
          { value: 'V', label: 'Grade V — Severe dysfunction; barely perceptible motion; incomplete eye closure' },
          { value: 'VI', label: 'Grade VI — Total paralysis; no facial movement' }
        ]
      }
    ]
  },
  {
    id: 'gardner-robertson',
    name: 'Gardner-Robertson Hearing Class',
    shortName: 'Gardner-Robertson',
    domainId: 'skull-base-cn',
    keywords: 'gardner robertson hearing class pta sds serviceable vestibular schwannoma cpa',
    summary: 'Classifies hearing (Classes I–V) by Pure Tone Average (dB) and Speech Discrimination Score (%) for serviceable hearing assessment.',
    reference: 'Gardner G & Robertson JH, Ann Otol Rhinol Laryngol 1988',
    pmid: null,
    inputs: [
      {
        id: 'noResponse',
        label: 'Anacusis / Complete Absence of Auditory Response',
        type: 'checkbox',
        defaultValue: false
      },
      {
        id: 'ptaDb',
        label: 'Pure Tone Average (PTA, dB HL)',
        type: 'number',
        defaultValue: 25,
        min: 0,
        max: 120,
        step: 5
      },
      {
        id: 'sdsPct',
        label: 'Speech Discrimination Score (SDS, %)',
        type: 'number',
        defaultValue: 85,
        min: 0,
        max: 100,
        step: 1
      }
    ]
  },
  {
    id: 'koos-vs',
    name: 'Koos Vestibular Schwannoma Grade (I–IV)',
    shortName: 'Koos VS (I–IV)',
    domainId: 'skull-base-cn',
    keywords: 'koos vestibular schwannoma acoustic neuroma cpa iac brainstem compression',
    summary: 'MRI anatomical grading (Grades I–IV) of vestibular schwannoma extension into CPA cistern and brainstem deformation.',
    reference: 'Koos WT et al., J Neurosurg 1998 / Erickson et al. 2019',
    pmid: null,
    inputs: [
      {
        id: 'grade',
        label: 'Koos MRI Anatomical Grade',
        type: 'select',
        defaultValue: 'II',
        options: [
          { value: 'I', label: 'Grade I — Purely intracanalicular (confined to IAC)' },
          { value: 'II', label: 'Grade II — Small extrameatal CPA extension without brainstem contact (< 20 mm)' },
          { value: 'III', label: 'Grade III — Occupies CPA cistern & touches brainstem without displacement' },
          { value: 'IV', label: 'Grade IV — Large CPA mass compressing/displacing brainstem & CNs' }
        ]
      },
      {
        id: 'maxExtrameatalMm',
        label: 'Max Extrameatal Diameter (mm)',
        type: 'number',
        defaultValue: 14,
        min: 0,
        max: 65,
        step: 1
      }
    ]
  },
  {
    id: 'knosp-cavernous',
    name: 'Knosp Cavernous Sinus Grade (0–4)',
    shortName: 'Knosp (0–4)',
    domainId: 'skull-base-cn',
    keywords: 'knosp pituitary adenoma cavernous sinus ica tangent medial intercarotid lateral invasion',
    summary: 'Coronal MRI classification (Grades 0–4 including 3A/3B) of pituitary adenoma parasellar invasion relative to ICA tangents.',
    reference: 'Knosp E et al., Neurosurgery 1993 (PMID 8232800)',
    pmid: '8232800',
    inputs: [
      {
        id: 'grade',
        label: 'Knosp Parasellar ICA Tangent Grade',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: 'Grade 0 — Does not cross medial tangent of intra/supracavernous ICA' },
          { value: '1', label: 'Grade 1 — Crosses medial tangent, stays medial to intercarotid line' },
          { value: '2', label: 'Grade 2 — Extends beyond intercarotid line, stays medial to lateral tangent' },
          { value: '3A', label: 'Grade 3A — Crosses lateral tangent into superior cavernous compartment' },
          { value: '3B', label: 'Grade 3B — Crosses lateral tangent into inferior cavernous compartment' },
          { value: '4', label: 'Grade 4 — Total encasement of intracavernous ICA' }
        ]
      }
    ]
  },
  {
    id: 'keros-esposito',
    name: 'Keros (I–III) & Esposito-Kelly CSF Leak (0–3)',
    shortName: 'Keros & Esposito-Kelly',
    domainId: 'skull-base-cn',
    keywords: 'keros olfactory fossa cribriform esposito kelly csf leak endoscopic transsphenoidal nasoseptal flap',
    summary: 'Combined anterior skull-base Keros olfactory fossa depth risk (I–III) & Esposito-Kelly intraoperative CSF leak repair protocol (0–3).',
    reference: 'Esposito F, Kelly DF et al., Neurosurgery 2007 (PMID 17415166); Keros P 1962',
    pmid: '17415166',
    inputs: [
      {
        id: 'olfactoryDepthMm',
        label: 'Keros Olfactory Fossa Depth (mm)',
        type: 'number',
        defaultValue: 5.0,
        min: 0.5,
        max: 18.0,
        step: 0.5
      },
      {
        id: 'espositoGrade',
        label: 'Esposito-Kelly Intraoperative CSF Leak Grade',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: 'Grade 0 — No CSF leak observed' },
          { value: '1', label: 'Grade 1 — Small weeping CSF leak without obvious diaphragmatic defect' },
          { value: '2', label: 'Grade 2 — Moderate CSF leak with obvious diaphragmatic/dural defect' },
          { value: '3', label: 'Grade 3 — Large diaphragmatic/dural defect (high-flow cistern communication)' }
        ]
      }
    ]
  },

  // =========================================================================
  // 6. SPINE TRAUMA, ONCOLOGY & MYELOPATHY (6)
  // =========================================================================
  {
    id: 'asia-isncsci',
    name: 'ASIA / ISNCSCI Impairment Scale (AIS A–E + Motor /100)',
    shortName: 'ASIA / ISNCSCI',
    domainId: 'spine',
    keywords: 'asia isncsci spinal cord injury ais A B C D E motor score 100 uems lems sacral sparing',
    summary: 'Full 10-myotome bilateral ISNCSCI Motor Exam (UEMS /50 + LEMS /50 = /100) and AIS A–E classification with sacral sparing logic.',
    reference: 'ASIA / ISCoS International Standards for Neurological Classification of Spinal Cord Injury (2019)',
    pmid: null,
    inputs: [
      { id: 'c5R', label: 'R C5 (Elbow flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c5L', label: 'L C5 (Elbow flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c6R', label: 'R C6 (Wrist extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c6L', label: 'L C6 (Wrist extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c7R', label: 'R C7 (Elbow extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c7L', label: 'L C7 (Elbow extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c8R', label: 'R C8 (Finger flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'c8L', label: 'L C8 (Finger flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 't1R', label: 'R T1 (Little finger abductors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 't1L', label: 'L T1 (Little finger abductors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l2R', label: 'R L2 (Hip flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l2L', label: 'L L2 (Hip flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l3R', label: 'R L3 (Knee extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l3L', label: 'L L3 (Knee extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l4R', label: 'R L4 (Ankle dorsiflexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l4L', label: 'L L4 (Ankle dorsiflexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l5R', label: 'R L5 (Long toe extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'l5L', label: 'L L5 (Long toe extensors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 's1R', label: 'R S1 (Ankle plantar flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 's1L', label: 'L S1 (Ankle plantar flexors)', type: 'select', defaultValue: '5', options: [{ value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' }, { value: '2', label: '2' }, { value: '1', label: '1' }, { value: '0', label: '0' }] },
      { id: 'sensoryIntactAll', label: 'All Dermatomes Sensory Normal (No Sensory Deficit)', type: 'checkbox', defaultValue: true },
      { id: 'sacralSensorySparing', label: 'S4–S5 Light Touch / Pinprick or Deep Anal Pressure (DAP) Preserved', type: 'checkbox', defaultValue: true },
      { id: 'vacPresent', label: 'Voluntary Anal Contraction (VAC) Present', type: 'checkbox', defaultValue: true },
      { id: 'motorSparingOver3Levels', label: 'Motor Function Preserved > 3 Levels Below Motor Level (or VAC present)', type: 'checkbox', defaultValue: true },
      { id: 'halfKeyMusclesGe3', label: 'At Least Half of Key Muscles Below NLI Have Grade >= 3', type: 'checkbox', defaultValue: true }
    ]
  },
  {
    id: 'mjoa-nurick',
    name: 'mJOA (0–18) & Nurick Grade',
    shortName: 'mJOA & Nurick',
    domainId: 'spine',
    keywords: 'mjoa nurick cervical myelopathy dcm spinal cord decompression 0 18',
    summary: 'AOSpine-validated modified JOA (0–18) myelopathy severity paired with Nurick ambulatory classification (Grades 0–5).',
    reference: 'Benzel EC et al., J Spinal Disord 1991; Fehlings MG et al., Global Spine J 2017; Nurick S, Brain 1972',
    pmid: null,
    inputs: [
      {
        id: 'ueMotor',
        label: 'Upper Extremity Motor Dysfunction (0–5)',
        type: 'select',
        defaultValue: '5',
        options: [
          { value: '5', label: '5 — No dysfunction' },
          { value: '4', label: '4 — Difficulty buttoning shirt' },
          { value: '3', label: '3 — Buttoning impossible, able to eat with spoon' },
          { value: '2', label: '2 — Unable to eat with spoon, able to move hands' },
          { value: '1', label: '1 — Unable to move hands, able to feed self with help' },
          { value: '0', label: '0 — Inability to move hands' }
        ]
      },
      {
        id: 'leMotor',
        label: 'Lower Extremity Motor Dysfunction (0–7)',
        type: 'select',
        defaultValue: '7',
        options: [
          { value: '7', label: '7 — Normal walking' },
          { value: '6', label: '6 — Mild lack of stability, walks unaided' },
          { value: '5', label: '5 — Walks on flat without cane, needs support on stairs' },
          { value: '4', label: '4 — Needs cane/aid on flat, walks without aid on flat impossible' },
          { value: '3', label: '3 — Needs support even on flat ground, unable to climb stairs' },
          { value: '2', label: '2 — Moves legs but unable to walk' },
          { value: '1', label: '1 — Severe weakness; slight non-ambulatory leg movement' },
          { value: '0', label: '0 — Complete loss of lower limb motor & sensory function' }
        ]
      },
      {
        id: 'ueSensory',
        label: 'Upper Extremity Sensory Dysfunction (0–3)',
        type: 'select',
        defaultValue: '3',
        options: [
          { value: '3', label: '3 — No sensory loss' },
          { value: '2', label: '2 — Mild sensory loss' },
          { value: '1', label: '1 — Severe sensory loss or pain' },
          { value: '0', label: '0 — Complete loss of hand sensation' }
        ]
      },
      {
        id: 'sphincter',
        label: 'Sphincter Dysfunction (0–3)',
        type: 'select',
        defaultValue: '3',
        options: [
          { value: '3', label: '3 — Normal micturition' },
          { value: '2', label: '2 — Mild-to-moderate difficulty micturating' },
          { value: '1', label: '1 — Marked difficulty micturating' },
          { value: '0', label: '0 — Complete urinary retention' }
        ]
      },
      {
        id: 'nurickGrade',
        label: 'Nurick Ambulatory Grade (0–5)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: 'Grade 0 — Root signs/symptoms only; no cord involvement' },
          { value: '1', label: 'Grade 1 — Signs of cord involvement; normal gait' },
          { value: '2', label: 'Grade 2 — Mild gait difficulty; able to work full-time' },
          { value: '3', label: 'Grade 3 — Gait difficulty prevents full-time employment, walks unaided' },
          { value: '4', label: 'Grade 4 — Able to walk only with assistance or frame' },
          { value: '5', label: 'Grade 5 — Chairbound or bedridden' }
        ]
      }
    ]
  },
  {
    id: 'tlics',
    name: 'TLICS (Thoracolumbar Injury Score)',
    shortName: 'TLICS',
    domainId: 'spine',
    keywords: 'tlics thoracolumbar injury vaccaro plc posterior ligamentous complex burst fracture',
    summary: 'Vaccaro Thoracolumbar Injury Classification & Severity Score (1–10) guiding non-operative (<=3) vs operative (>=5) fixation.',
    reference: 'Lee JY, Vaccaro AR et al., J Orthop Sci 2005 (PMID 16307197)',
    pmid: '16307197',
    inputs: [
      {
        id: 'morphology',
        label: 'Injury Morphology',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '1', label: '1 pt — Compression fracture' },
          { value: '2', label: '2 pts — Burst fracture' },
          { value: '3', label: '3 pts — Translational / rotational injury' },
          { value: '4', label: '4 pts — Distraction injury' }
        ]
      },
      {
        id: 'plc',
        label: 'Posterior Ligamentous Complex (PLC) Integrity',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Intact' },
          { value: '2', label: '2 pts — Suspected / indeterminate' },
          { value: '3', label: '3 pts — Injured / disrupted' }
        ]
      },
      {
        id: 'neuro',
        label: 'Neurological Status',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Intact' },
          { value: '2-root', label: '2 pts — Nerve root injury' },
          { value: '2-complete', label: '2 pts — Complete spinal cord injury' },
          { value: '3-incomplete', label: '3 pts — Incomplete spinal cord injury' },
          { value: '3-cauda', label: '3 pts — Cauda equina syndrome' }
        ]
      }
    ]
  },
  {
    id: 'slic',
    name: 'SLIC (Subaxial Cervical Injury)',
    shortName: 'SLIC',
    domainId: 'spine',
    keywords: 'slic subaxial cervical injury vaccaro dlc discoligamentous facet dislocation',
    summary: 'Vaccaro Subaxial Cervical Spine Injury Classification (0–10) combining morphology, DLC integrity, and neurology.',
    reference: 'Vaccaro AR et al., Spine 2007',
    pmid: null,
    inputs: [
      {
        id: 'morphology',
        label: 'Injury Morphology',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '0', label: '0 pts — No abnormality' },
          { value: '1', label: '1 pt — Compression' },
          { value: '2', label: '2 pts — Burst' },
          { value: '3', label: '3 pts — Distraction (e.g., facet perch / hyperextension)' },
          { value: '4', label: '4 pts — Rotation / translation (facet dislocation, teardrop)' }
        ]
      },
      {
        id: 'dlc',
        label: 'Disco-Ligamentous Complex (DLC)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Intact' },
          { value: '1', label: '1 pt — Indeterminate (isolated interspinous widening / MRI T2)' },
          { value: '2', label: '2 pts — Disrupted' }
        ]
      },
      {
        id: 'neuro',
        label: 'Neurologic Status',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Intact' },
          { value: '1', label: '1 pt — Root injury' },
          { value: '2', label: '2 pts — Complete cord injury' },
          { value: '3', label: '3 pts — Incomplete cord injury' },
          { value: '4', label: '4 pts — Incomplete cord injury + persistent cord compression' }
        ]
      }
    ]
  },
  {
    id: 'sins-bilsky',
    name: 'SINS (0–18) + Bilsky ESCC (0–3)',
    shortName: 'SINS + Bilsky',
    domainId: 'spine',
    keywords: 'sins bilsky escc spine oncology metastasis instability separation surgery noms',
    summary: 'Fisher SINS mechanical instability score (0–18) paired with Bilsky Epidural Spinal Cord Compression (0–3) NOMS triage.',
    reference: 'Fisher CG et al., Spine 2010 (PMID 20562730); Bilsky MH et al., Spine 2010',
    pmid: '20562730',
    inputs: [
      {
        id: 'location',
        label: 'SINS 1. Location',
        type: 'select',
        defaultValue: '3',
        options: [
          { value: '3', label: '3 pts — Junctional (O–C2, C7–T2, T11–L1, L5–S1)' },
          { value: '2', label: '2 pts — Mobile spine (C3–C6, L2–L4)' },
          { value: '1', label: '1 pt — Semirigid (T3–T10)' },
          { value: '0', label: '0 pts — Rigid (S2–S5)' }
        ]
      },
      {
        id: 'pain',
        label: 'SINS 2. Mechanical Pain',
        type: 'select',
        defaultValue: '3',
        options: [
          { value: '3', label: '3 pts — Yes (relieved by recumbency / movement-induced)' },
          { value: '1', label: '1 pt — Occasional non-mechanical pain' },
          { value: '0', label: '0 pts — Pain-free lesion' }
        ]
      },
      {
        id: 'boneLesion',
        label: 'SINS 3. Bone Lesion Quality',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '2', label: '2 pts — Lytic' },
          { value: '1', label: '1 pt — Mixed (lytic/blastic)' },
          { value: '0', label: '0 pts — Blastic' }
        ]
      },
      {
        id: 'alignment',
        label: 'SINS 4. Radiographic Spinal Alignment',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '4', label: '4 pts — Subluxation / translation present' },
          { value: '2', label: '2 pts — De novo deformity (kyphosis / scoliosis)' },
          { value: '0', label: '0 pts — Normal alignment' }
        ]
      },
      {
        id: 'collapse',
        label: 'SINS 5. Vertebral Body Collapse',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '3', label: '3 pts — > 50% collapse' },
          { value: '2', label: '2 pts — < 50% collapse' },
          { value: '1', label: '1 pt — No collapse with > 50% body involved' },
          { value: '0', label: '0 pts — None of the above' }
        ]
      },
      {
        id: 'posterolateral',
        label: 'SINS 6. Posterolateral Involvement (Facet/Pedicle/CV Joint)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '3', label: '3 pts — Bilateral' },
          { value: '1', label: '1 pt — Unilateral' },
          { value: '0', label: '0 pts — None' }
        ]
      },
      {
        id: 'bilsky',
        label: 'Bilsky ESCC Grade (Axial T2 MRI)',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '0', label: 'Grade 0 — Bone-only disease' },
          { value: '1a', label: 'Grade 1a — Epidural impingement, no thecal sac deformation' },
          { value: '1b', label: 'Grade 1b — Thecal sac deformation without cord abutment' },
          { value: '1c', label: 'Grade 1c — Thecal sac deformation with cord abutment, no compression' },
          { value: '2', label: 'Grade 2 — Cord compression with visible CSF around cord' },
          { value: '3', label: 'Grade 3 — Severe cord compression, no visible CSF' }
        ]
      }
    ]
  },
  {
    id: 'srs-schwab',
    name: 'SRS-Schwab Sagittal Modifiers',
    shortName: 'SRS-Schwab',
    domainId: 'spine',
    keywords: 'srs schwab sagittal modifiers pi-ll pelvic incidence lumbar lordosis sva pelvic tilt deformity',
    summary: 'Quantifies adult spinal deformity spinopelvic alignment across PI-LL mismatch, SVA (mm), and Pelvic Tilt (0 / + / ++).',
    reference: 'Terran J, Schwab F et al., Neurosurgery 2013 (PMID 23756751)',
    pmid: '23756751',
    inputs: [
      {
        id: 'piDeg',
        label: 'Pelvic Incidence (PI, degrees)',
        type: 'number',
        defaultValue: 54,
        min: 20,
        max: 95,
        step: 1
      },
      {
        id: 'llDeg',
        label: 'Lumbar Lordosis (LL L1–S1, degrees)',
        type: 'number',
        defaultValue: 38,
        min: -20,
        max: 90,
        step: 1
      },
      {
        id: 'svaMm',
        label: 'C7–S1 Sagittal Vertical Axis (SVA, mm)',
        type: 'number',
        defaultValue: 55,
        min: -40,
        max: 250,
        step: 1
      },
      {
        id: 'ptDeg',
        label: 'Pelvic Tilt (PT, degrees)',
        type: 'number',
        defaultValue: 24,
        min: 0,
        max: 65,
        step: 1
      }
    ]
  },

  // =========================================================================
  // 7. PEDIATRIC NEUROSURGERY (3)
  // =========================================================================
  {
    id: 'kulkarni-etvss',
    name: 'Kulkarni ETVSS (0–90%)',
    shortName: 'Kulkarni ETVSS',
    domainId: 'pediatric',
    keywords: 'kulkarni etvss endoscopic third ventriculostomy hydrocephalus pediatric aqueductal stenosis',
    summary: 'Predicts 6-month Endoscopic Third Ventriculostomy success probability (0%–90%) from age, etiology, and shunt history.',
    reference: 'Kulkarni AV et al., J Pediatr 2009 (PMID 19446842)',
    pmid: '19446842',
    inputs: [
      {
        id: 'agePoints',
        label: 'Age at Surgery',
        type: 'select',
        defaultValue: '40',
        options: [
          { value: '0', label: '0 pts — < 1 month' },
          { value: '10', label: '10 pts — 1 to < 6 months' },
          { value: '30', label: '30 pts — 6 to < 12 months' },
          { value: '40', label: '40 pts — 1 to < 10 years' },
          { value: '50', label: '50 pts — >= 10 years' }
        ]
      },
      {
        id: 'etiologyPoints',
        label: 'Hydrocephalus Etiology',
        type: 'select',
        defaultValue: '30',
        options: [
          { value: '0', label: '0 pts — Post-infectious' },
          { value: '20', label: '20 pts — Myelomeningocele, IVH, or non-tectal brain tumor' },
          { value: '30', label: '30 pts — Aqueductal stenosis, tectal tumor, or other' }
        ]
      },
      {
        id: 'prevShuntPoints',
        label: 'Previous CSF Shunt',
        type: 'select',
        defaultValue: '10',
        options: [
          { value: '0', label: '0 pts — Yes (prior shunt)' },
          { value: '10', label: '10 pts — No prior shunt' }
        ]
      }
    ]
  },
  {
    id: 'evans-fohr',
    name: 'Evans Index & FOHR Ratio',
    shortName: 'Evans & FOHR',
    domainId: 'pediatric',
    keywords: 'evans index fohr frontal occipital horn ratio ventriculomegaly hydrocephalus nph',
    summary: 'Simultaneously computes Evans Index (A/D >= 0.30) and pediatric Frontal-Occipital Horn Ratio ((A+C)/2B > 0.40).',
    reference: 'Evans WA Jr, Arch Neurol Psychiatry 1942; O\'Hayon BB et al., Pediatr Neurosurg 1998',
    pmid: null,
    inputs: [
      {
        id: 'frontalHornMm',
        label: 'A — Max Bifrontral Horn Width (mm)',
        type: 'number',
        defaultValue: 44,
        min: 10,
        max: 140,
        step: 0.5
      },
      {
        id: 'innerSkullMm',
        label: 'D — Max Internal Skull Diameter at Same Slice (mm)',
        type: 'number',
        defaultValue: 130,
        min: 60,
        max: 210,
        step: 0.5
      },
      {
        id: 'occipitalHornMm',
        label: 'C — Max Bioccipital Horn Width (mm)',
        type: 'number',
        defaultValue: 64,
        min: 15,
        max: 160,
        step: 0.5
      },
      {
        id: 'biparietalInnerMm',
        label: 'B — Internal Biparietal Diameter at Monro/Atria (mm)',
        type: 'number',
        defaultValue: 126,
        min: 60,
        max: 210,
        step: 0.5
      }
    ]
  },
  {
    id: 'rotterdam-pcms',
    name: 'Rotterdam pCMS Risk Model',
    shortName: 'Rotterdam pCMS',
    domainId: 'pediatric',
    keywords: 'rotterdam pcms cerebellar mutism syndrome posterior fossa tumor medulloblastoma pediatric',
    summary: 'Preoperative MRI risk score (0–145) predicting postoperative cerebellar mutism syndrome in pediatric posterior fossa tumors.',
    reference: 'Dhaenens BAE, van Veelen MLC, Catsman-Berrevoets CE, Childs Nerv Syst 2020 (PMID 32072230)',
    pmid: '32072230',
    inputs: [
      {
        id: 'histology',
        label: 'Presumed / Confirmed Tumor Histology',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Non-medulloblastoma (pilocytic astrocytoma, ependymoma, etc.)' },
          { value: '15', label: '15 pts — Medulloblastoma' }
        ]
      },
      {
        id: 'location',
        label: 'Tumor Location in Posterior Fossa',
        type: 'select',
        defaultValue: '10',
        options: [
          { value: '0', label: '0 pts — Cerebellar hemisphere / lateral' },
          { value: '10', label: '10 pts — Midline / 4th ventricle' }
        ]
      },
      {
        id: 'brainstemInvasion',
        label: 'Brainstem Invasion on Pre-Op MRI',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — Absent' },
          { value: '35', label: '35 pts — Present' }
        ]
      },
      {
        id: 'mcpInvolvement',
        label: 'Middle Cerebellar Peduncle (MCP) Invasion / Compression',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — None' },
          { value: '20', label: '20 pts — Left MCP invasion' },
          { value: '40', label: '40 pts — Right or bilateral MCP invasion / compression' }
        ]
      },
      {
        id: 'scpInvasion',
        label: 'Superior Cerebellar Peduncle (SCP) Invasion',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — None' },
          { value: '10', label: '10 pts — Left SCP invasion' },
          { value: '20', label: '20 pts — Right SCP invasion' },
          { value: '25', label: '25 pts — Bilateral SCP invasion' }
        ]
      },
      {
        id: 'sagittalDistGe058',
        label: 'Sagittal Brainstem Compression / Invasion Metric (d_sagittal)',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 pts — < 0.58 cm' },
          { value: '20', label: '20 pts — >= 0.58 cm' }
        ]
      }
    ]
  },

  // =========================================================================
  // 8. FUNCTIONAL, EPILEPSY & PAIN (2)
  // =========================================================================
  {
    id: 'engel-ilae',
    name: 'Engel (I–IV) <-> ILAE (1–6) Seizure Outcome Crosswalk',
    shortName: 'Engel <-> ILAE',
    domainId: 'functional-epilepsy',
    keywords: 'engel ilae epilepsy surgery seizure freedom outcome crosswalk class 1 6',
    summary: 'Bidirectional postoperative epilepsy outcome crosswalk aligning Engel Classes IA–IVC with ILAE Classes 1–6.',
    reference: 'Engel J Jr et al., 1993; Wieser HG et al., Epilepsia 2001 (ILAE Commission)',
    pmid: null,
    inputs: [
      {
        id: 'direction',
        label: 'Crosswalk Direction',
        type: 'select',
        defaultValue: 'engel-to-ilae',
        options: [
          { value: 'engel-to-ilae', label: 'Engel Class -> ILAE Equivalent' },
          { value: 'ilae-to-engel', label: 'ILAE Class -> Engel Equivalent' }
        ]
      },
      {
        id: 'engelClass',
        label: 'Engel Outcome Class (for Engel -> ILAE)',
        type: 'select',
        defaultValue: 'IA',
        options: [
          { value: 'IA', label: 'IA — Completely seizure-free since surgery' },
          { value: 'IB', label: 'IB — Nondisabling simple partial seizures (auras) only since surgery' },
          { value: 'IC', label: 'IC — Some disabling seizures post-op, seizure-free >= 2 yrs' },
          { value: 'ID', label: 'ID — Generalized convulsion with AED withdrawal only' },
          { value: 'IIA', label: 'IIA — Initially free of disabling seizures, rare seizures now' },
          { value: 'IIB', label: 'IIB — Rare disabling seizures since surgery' },
          { value: 'IIC', label: 'IIC — More than rare initially, rare for >= 2 yrs' },
          { value: 'IID', label: 'IID — Nocturnal seizures only' },
          { value: 'IIIA', label: 'IIIA — Worthwhile seizure reduction' },
          { value: 'IIIB', label: 'IIIB — Prolonged seizure-free intervals > 50% of follow-up' },
          { value: 'IVA', label: 'IVA — Significant seizure reduction (< 50% / borderline)' },
          { value: 'IVB', label: 'IVB — No appreciable change' },
          { value: 'IVC', label: 'IVC — Seizures worse (> 100% increase)' }
        ]
      },
      {
        id: 'ilaeClass',
        label: 'ILAE Outcome Class (for ILAE -> Engel)',
        type: 'select',
        defaultValue: '1',
        options: [
          { value: '1', label: 'Class 1 — Completely seizure-free; no auras' },
          { value: '1a', label: 'Class 1a — Completely seizure-free since surgery; no auras' },
          { value: '2', label: 'Class 2 — Only auras; no other seizures' },
          { value: '3', label: 'Class 3 — 1 to 3 seizure days per year (+/- auras)' },
          { value: '4', label: 'Class 4 — 4 seizure days/yr to 50% reduction of baseline (+/- auras)' },
          { value: '5', label: 'Class 5 — < 50% reduction up to 100% increase in baseline seizure days' },
          { value: '6', label: 'Class 6 — > 100% increase in baseline seizure days' }
        ]
      }
    ]
  },
  {
    id: 'bni-facial',
    name: 'BNI Facial Pain & Numbness (I–V)',
    shortName: 'BNI Pain & Numbness',
    domainId: 'functional-epilepsy',
    keywords: 'bni barrow neurological institute trigeminal neuralgia facial pain numbness mvd srs',
    summary: 'Barrow Neurological Institute Facial Pain Intensity (I–V) and Facial Numbness (I–IV) grading for MVD / SRS / rhizotomy.',
    reference: 'Rogers CL et al., Int J Radiat Oncol Biol Phys 2000 (BNI Scales)',
    pmid: null,
    inputs: [
      {
        id: 'painGrade',
        label: 'BNI Facial Pain Intensity Score (I–V)',
        type: 'select',
        defaultValue: 'I',
        options: [
          { value: 'I', label: 'Grade I — No trigeminal pain, no medication' },
          { value: 'II', label: 'Grade II — Occasional pain, not requiring medication' },
          { value: 'III', label: 'Grade III — Some pain, adequately controlled with medication' },
          { value: 'IV', label: 'Grade IV — Some pain, not adequately controlled with medication' },
          { value: 'V', label: 'Grade V — Severe pain or no pain relief' }
        ]
      },
      {
        id: 'numbnessGrade',
        label: 'BNI Facial Numbness Scale (I–IV)',
        type: 'select',
        defaultValue: 'I',
        options: [
          { value: 'I', label: 'Grade I — No facial numbness' },
          { value: 'II', label: 'Grade II — Mild facial numbness, not bothersome' },
          { value: 'III', label: 'Grade III — Facial numbness, somewhat bothersome' },
          { value: 'IV', label: 'Grade IV — Facial numbness, very bothersome' }
        ]
      }
    ]
  }
]);

export function getScoreById(scoreId) {
  return SCORES_CATALOG.find((s) => s.id === scoreId) || null;
}

export function getScoresByDomain(domainId) {
  if (!domainId || domainId === 'all') return SCORES_CATALOG;
  return SCORES_CATALOG.filter((s) => s.domainId === domainId);
}

export function getDefaultInputs(scoreDef) {
  const out = {};
  if (!scoreDef || !Array.isArray(scoreDef.inputs)) return out;
  for (const inp of scoreDef.inputs) {
    out[inp.id] = inp.defaultValue;
  }
  return out;
}
