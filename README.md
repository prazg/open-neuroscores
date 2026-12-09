# OpenNeuroScores — 42-Score Neurosurgery & Neuro-Critical Care Suite

[![Verify & Deploy OpenNeuroScores to GitHub Pages](https://github.com/prazg/open-neuroscores/actions/workflows/pages.yml/badge.svg)](https://github.com/prazg/open-neuroscores/actions/workflows/pages.yml)

**Live PWA:** [https://prazg.github.io/open-neuroscores/](https://prazg.github.io/open-neuroscores/)  
Part of the [**prazg.github.io**](https://prazg.github.io/) Open-Science & Clinical AI Observatory suite (`MIT License © 2026 Dr Prajwal Ghimire`).

OpenNeuroScores is a **zero-build, zero-PHI, offline-first Progressive Web App (PWA)** unifying **42 validated neurosurgical, neuro-ICU, cerebrovascular, neuro-IR, neuro-oncology, skull-base, spine, pediatric, and functional/epilepsy scoring systems across 8 subspecialty domains**. It runs **100% locally in the browser** with zero external CDNs, zero telemetry, and zero patient data transmission.

---

## Core Architecture & Features

- **42 Deterministic Calculators Across 8 Subspecialty Domains (`js/scoresCatalog.js`, `js/scoreEngines.js`):**
  1. **Trauma & Neuro-ICU (7):** GCS & GCS-Pupils (`GCS-P`), Marshall CT Classification, Rotterdam CT Score, FOUR Coma Score, IMPACT Core TBI Prognostic Model, Denver BCVI Grade, Oslo cSDH Recurrence Score.
  2. **Cerebrovascular & Hemorrhage (8):** Hunt & Hess SAH, WFNS SAH, Fisher & Modified Fisher SAH, ICH Score (Hemphill), FUNC Score (Rost 2008), PHASES 5-Yr Rupture Risk, Spetzler-Martin + Lawton-Young (1–10), Borden & Cognard dAVF.
  3. **Neuro-IR & Stroke (5):** NIHSS (Full 15-Item Bedside Score), Modified Rankin Scale (`mRS 0–6`), ASPECTS (`0–10`), Expanded eTICI (`0–3`), ABCD2 TIA Risk.
  4. **Neuro-Oncology & SRS (6):** KPS <-> ECOG Crosswalk, RANO-Resect Class (`1–4`), Updated Molecular DS-GPA, RPA Class (`I–III` / Curran), Simpson Meningioma Resection Grade (`I–V`), Pollock-Flickinger RBAS.
  5. **Skull-Base & Cranial Nerves (5):** House-Brackmann (`I–VI`), Gardner-Robertson Hearing Class (`I–V`), Koos Vestibular Schwannoma Grade (`I–IV`), Knosp Cavernous Sinus Grade (`0–4`), Keros (`I–III`) & Esposito-Kelly CSF Leak (`0–3`).
  6. **Spine Trauma, Oncology & Myelopathy (6):** ASIA / ISNCSCI Impairment Scale (`AIS A–E` + Motor Score `/100`), mJOA (`0–18`) & Nurick, TLICS, SLIC, SINS (`0–18`) + Bilsky ESCC (`0–3`), SRS-Schwab Sagittal Modifiers (`PI-LL`, `SVA`, `PT`).
  7. **Pediatric Neurosurgery (3):** Kulkarni ETVSS (`0–90%`), Evans Index & FOHR Ratio, Rotterdam pCMS Risk Model.
  8. **Functional, Epilepsy & Pain (2):** Engel (`I–IV`) <-> ILAE (`1–6`) Seizure Outcome Crosswalk, BNI Facial Pain & Numbness (`I–V`).
- **Active Patient Case Bundle Manager & 6 On-Call Presets (`js/bundleExporter.js`):**
  - Pin computed scores under a **De-Identified Case ID** or load one of **6 One-Click On-Call Bundle Presets**: `Severe TBI Call`, `aSAH Admission`, `Acute LVO Stroke`, `Spinal Cord Trauma`, `Spine Oncology MDT`, `Pediatric Hydrocephalus`.
  - Export de-identified admission notes as **Markdown**, **Plain Text**, **CSV**, **JSON**, or a black-and-white `@media print` handover sheet (`#printable-report`).
- **Rapid Bedside Navigation (`js/app.js`):** Instant search (`/` to focus, `Escape` to clear), 8 subspecialty filter pills with live counts, and `localStorage`-persisted starred favorites.
- **WCAG 2.1 AA Accessibility & Offline PWA (`css/styles.css`, `sw.js`):** Obsidian Dark and Ivory-Slate Light themes (`>= 4.5:1` verified contrast ratios), `prefers-reduced-motion` support, and network-first service worker precaching.

---

## Verified Peer-Reviewed Evidence Base (NCBI PubMed PMIDs)

1. **PMID 11283388:** Hemphill JC 3rd et al. *The ICH score: a simple, reliable grading scale for intracerebral hemorrhage* (`Stroke`, 2001).
2. **PMID 16331165:** Maas AI et al. *Prediction of outcome in traumatic brain injury with computed tomographic characteristics (Rotterdam CT Score)* (`Neurosurgery`, 2005).
3. **PMID 24290159:** Greving JP et al. *Development of the PHASES score for prediction of risk of rupture of intracranial aneurysms* (`Lancet Neurol`, 2014).
4. **PMID 3760956:** Spetzler RF, Martin NA. *A proposed grading system for arteriovenous malformations* (`J Neurosurg`, 1986).
5. **PMID 7862961:** Cognard C et al. *Cerebral dural arteriovenous fistulas: clinical and angiographic correlation with revised venous drainage classification* (`Radiology`, 1995).
6. **PMID 10905241:** Barber PA et al. *Validity and reliability of a quantitative computed tomography score in hyperacute stroke (ASPECTS)* (`Lancet`, 2000).
7. **PMID 32931399:** Sperduto PW et al. *Survival in Patients With Brain Metastases: Updated Diagnosis-Specific Graded Prognostic Assessment (DS-GPA)* (`J Clin Oncol`, 2020).
8. **PMID 35961053:** Karschnia P et al. *Prognostic validation of a new classification system for extent of resection in glioblastoma: RANO resect group* (`Neuro Oncol`, 2023).
9. **PMID 3921901:** House JW, Brackmann DE. *Facial nerve grading system* (`Otolaryngol Head Neck Surg`, 1985).
10. **PMID 8232800:** Knosp E et al. *Pituitary adenomas with invasion of the cavernous sinus space: MRI classification compared with surgical findings* (`Neurosurgery`, 1993).
11. **PMID 20562730:** Fisher CG et al. *A novel classification system for spinal instability in neoplastic disease (SINS)* (`Spine`, 2010).
12. **PMID 16307197:** Lee JY, Vaccaro AR et al. *Thoracolumbar injury classification and severity score (TLICS)* (`J Orthop Sci`, 2005).
13. **PMID 19446842:** Kulkarni AV et al. *Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus (ETVSS)* (`J Pediatr`, 2009).
14. **PMID 32072230:** Dhaenens BAE, van Veelen MLC, Catsman-Berrevoets CE. *Preoperative prediction of postoperative cerebellar mutism syndrome: Rotterdam pCMS prediction model* (`Childs Nerv Syst`, 2020).

Additional verified companion citations embedded in the app: **PMID 29631516** (GCS-P), **PMID 16178024** (FOUR Score), **PMID 28379528** (Oslo cSDH), **PMID 16823296** (Modified Fisher), **PMID 20190666** (Lawton-Young Supplementary AVM), **PMID 17415166** (Esposito-Kelly CSF Leak), **PMID 23756751** (SRS-Schwab), **PMID 37253096** (RANO-Resect Recurrent GBM), plus Rost NS et al., *Stroke* 2008 (`doi:10.1161/STROKEAHA.107.512202`, FUNC Score) and Steyerberg EW et al., *PLoS Med* 2008 (`doi:10.1371/journal.pmed.0050165`, IMPACT Core).

---

## Verification Gate & Local Preview

Run the zero-dependency Python 3.12 verification suite locally:

```bash
python tests/verify_open_neuroscores.py
python -m http.server 8080
```

## Non-SaMD & Zero-PHI Notice

OpenNeuroScores is provided strictly for **medical education, simulation, academic reference, and clinician-verified research (Non-SaMD)**. It is **not** an FDA/CE-cleared medical device and must never replace independent clinical judgment. All computation, favorites, and admission bundles execute locally in browser memory with **Zero-PHI** transmission or server storage.
