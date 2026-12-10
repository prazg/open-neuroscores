/**
 * OpenNeuroScores — Main Application Controller
 * Wires 42 calculators across 8 subspecialty domains, instant search ('/' & 'Escape'),
 * localStorage starred favorites, 6 one-click on-call presets, active case bundle
 * export (Markdown, Plain Text, CSV, JSON, B&W print), WCAG theme toggle, and SW registration.
 */

import {
  SCORES_CATALOG,
  SUBSPECIALTY_DOMAINS,
  VERIFIED_EVIDENCE_REFS,
  getDefaultInputs,
  getScoreById
} from './scoresCatalog.js';
import { computeScore } from './scoreEngines.js';
import {
  ON_CALL_BUNDLE_PRESETS,
  buildBundleEntry,
  buildPresetBundle,
  decodeHandoverPayload,
  encodeHandoverPayload,
  formatBundleCsv,
  formatBundleFhirR4,
  formatBundleJson,
  formatBundleMarkdown,
  formatBundlePlainText,
  formatPrintableBundleHtml
} from './bundleExporter.js';

const THEME_STORAGE_KEY = 'open-neuroscores.v1.theme';
const FAVORITES_STORAGE_KEY = 'open-neuroscores.v1.favorites';
const BUNDLE_STORAGE_KEY = 'open-neuroscores.v1.bundle';

const DOMAIN_MAP = new Map(SUBSPECIALTY_DOMAINS.map((d) => [d.id, d]));

const state = {
  theme: 'dark',
  searchQuery: '',
  selectedDomain: 'all', // 'all' | 'favorites' | domainId
  activeScoreId: SCORES_CATALOG[0].id,
  activeInputs: getDefaultInputs(SCORES_CATALOG[0]),
  favorites: new Set(['gcs-p', 'rotterdam-ct', 'ich-score', 'nihss', 'sins-bilsky']),
  bundleEntries: [],
  activePresetId: null,
  activePresetName: '',
  exportFormat: 'markdown',
  caseId: 'NEURO-CALL-01'
};

function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function loadPersistedState() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      state.theme = savedTheme;
    }
    const savedFavs = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (savedFavs) {
      const arr = JSON.parse(savedFavs);
      if (Array.isArray(arr)) {
        state.favorites = new Set(arr.filter((id) => Boolean(getScoreById(id))));
      }
    }
    const savedBundle = window.localStorage.getItem(BUNDLE_STORAGE_KEY);
    if (savedBundle) {
      const parsed = JSON.parse(savedBundle);
      if (Array.isArray(parsed)) {
        state.bundleEntries = parsed;
      }
    }
  } catch {
    // Ignore storage access restrictions
  }
}

function saveFavorites() {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(state.favorites)));
  } catch {
    // Ignore storage restrictions
  }
}

function saveBundle() {
  try {
    window.localStorage.setItem(BUNDLE_STORAGE_KEY, JSON.stringify(state.bundleEntries));
  } catch {
    // Ignore storage restrictions
  }
}

function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-toggle-label');
  const icon = document.getElementById('theme-toggle-icon');

  if (btn) {
    const isLight = state.theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark obsidian theme' : 'Switch to light ivory-slate theme'
    );
    if (label) label.textContent = isLight ? 'Dark Theme' : 'Light Theme';
    if (icon) {
      icon.innerHTML = isLight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>';
    }
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  } catch {
    // Ignore storage restrictions
  }
}

/* ==========================================================================
   6 One-Click On-Call Bundle Presets
   ========================================================================== */
function renderPresetsGrid() {
  const grid = document.getElementById('presets-grid');
  if (!grid) return;
  grid.innerHTML = ON_CALL_BUNDLE_PRESETS.map(
    (p) => `
      <button
        type="button"
        class="preset-chip"
        data-preset-id="${esc(p.id)}"
        aria-pressed="${String(state.activePresetId === p.id)}"
      >
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.subtitle)}</span>
      </button>
    `
  ).join('');
}

function activatePreset(presetId) {
  const built = buildPresetBundle(presetId);
  if (!built) return;
  state.activePresetId = presetId;
  state.activePresetName = built.preset.name;
  state.caseId = built.preset.caseIdDefault;
  state.bundleEntries = built.entries;

  const caseInput = document.getElementById('case-id-input');
  if (caseInput) caseInput.value = state.caseId;

  // Also open the first score of the preset in the interactive workbench
  const firstItem = built.preset.items[0];
  if (firstItem) {
    selectScore(firstItem.scoreId, firstItem.inputs, false);
  }

  saveBundle();
  renderPresetsGrid();
  renderBundlePanel();
}

/* ==========================================================================
   Domain Filter Pills & Instant Search
   ========================================================================== */
function renderDomainFilterPills() {
  const container = document.getElementById('domain-filter-group');
  if (!container) return;

  const pills = [
    { id: 'all', label: 'All Scores', count: SCORES_CATALOG.length },
    { id: 'favorites', label: '★ Starred Favorites', count: state.favorites.size },
    ...SUBSPECIALTY_DOMAINS.map((d) => ({
      id: d.id,
      label: d.name,
      count: SCORES_CATALOG.filter((s) => s.domainId === d.id).length
    }))
  ];

  container.innerHTML = pills
    .map(
      (p) => `
        <button
          type="button"
          class="filter-pill"
          data-domain-filter="${esc(p.id)}"
          aria-pressed="${String(state.selectedDomain === p.id)}"
        >
          <span>${esc(p.label)}</span>
          <span class="filter-count">(${p.count})</span>
        </button>
      `
    )
    .join('');
}

function getFilteredScores() {
  const q = state.searchQuery.trim().toLowerCase();
  return SCORES_CATALOG.filter((s) => {
    if (state.selectedDomain === 'favorites' && !state.favorites.has(s.id)) {
      return false;
    }
    if (
      state.selectedDomain !== 'all' &&
      state.selectedDomain !== 'favorites' &&
      s.domainId !== state.selectedDomain
    ) {
      return false;
    }
    if (q) {
      const domainName = DOMAIN_MAP.get(s.domainId)?.name || '';
      const hay = `${s.id} ${s.name} ${s.shortName} ${domainName} ${s.keywords} ${s.summary} ${s.reference}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderScoresGrid() {
  const grid = document.getElementById('scores-grid');
  const empty = document.getElementById('scores-empty-state');
  const countLabel = document.getElementById('results-count-label');
  const clearBtn = document.getElementById('clear-search-btn');
  if (!grid) return;

  if (clearBtn) {
    clearBtn.hidden = state.searchQuery.trim().length === 0;
  }

  const filtered = getFilteredScores();
  if (countLabel) {
    countLabel.textContent =
      filtered.length === SCORES_CATALOG.length
        ? `Showing all ${SCORES_CATALOG.length} scores`
        : `Showing ${filtered.length} of ${SCORES_CATALOG.length} scores`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = filtered
    .map((s) => {
      const domain = DOMAIN_MAP.get(s.domainId);
      const isFav = state.favorites.has(s.id);
      const isActive = state.activeScoreId === s.id;
      const accentBadge =
        domain?.accent === 'rose'
          ? 'badge--rose'
          : domain?.accent === 'amber'
            ? 'badge--amber'
            : domain?.accent === 'emerald'
              ? 'badge--emerald'
              : 'badge--cyan';

      return `
        <article class="score-card ${isActive ? 'score-card--active' : ''}" data-score-card="${esc(s.id)}">
          <div>
            <div class="score-card-top">
              <div>
                <span class="badge ${accentBadge}">${esc(domain?.shortName || s.domainId)}</span>
                <h3 class="score-card-title">${esc(s.name)}</h3>
              </div>
              <button
                type="button"
                class="fav-btn"
                data-fav-toggle="${esc(s.id)}"
                aria-pressed="${String(isFav)}"
                aria-label="${isFav ? 'Remove from' : 'Add to'} starred favorites: ${esc(s.name)}"
              >${isFav ? '★' : '☆'}</button>
            </div>
            <p class="score-card-summary" style="margin-top:0.45rem;">${esc(s.summary)}</p>
          </div>
          <div class="btn-row" style="justify-content: space-between; margin-top:0.35rem;">
            <span class="score-card-ref">${s.pmid ? `PMID ${esc(s.pmid)}` : 'Validated Scale'}</span>
            <button type="button" class="${isActive ? 'btn-primary' : 'btn-secondary'}" data-open-score="${esc(s.id)}">
              ${isActive ? 'Active in Workbench' : 'Open Calculator'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Interactive Score Workbench
   ========================================================================== */
function selectScore(scoreId, customInputs = null, shouldScroll = true) {
  const scoreDef = getScoreById(scoreId) || SCORES_CATALOG[0];
  state.activeScoreId = scoreDef.id;
  state.activeInputs = customInputs ? { ...getDefaultInputs(scoreDef), ...customInputs } : getDefaultInputs(scoreDef);

  renderCalculatorWorkbench();
  renderScoresGrid();

  if (shouldScroll) {
    const panel = document.getElementById('calculator-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }
}

function renderCalculatorWorkbench() {
  const scoreDef = getScoreById(state.activeScoreId) || SCORES_CATALOG[0];
  const domain = DOMAIN_MAP.get(scoreDef.domainId);
  const isFav = state.favorites.has(scoreDef.id);

  document.getElementById('calc-domain-badge').textContent = domain?.name || scoreDef.domainId;
  document.getElementById('calc-pmid-badge').textContent = scoreDef.pmid ? `PMID ${scoreDef.pmid}` : 'Clinical Benchmark';
  document.getElementById('calc-title').textContent = scoreDef.name;
  document.getElementById('calc-summary').textContent = scoreDef.summary;
  document.getElementById('calc-reference').textContent = scoreDef.reference;

  const favBtn = document.getElementById('calc-fav-btn');
  if (favBtn) {
    favBtn.setAttribute('aria-pressed', String(isFav));
    favBtn.textContent = isFav ? '★' : '☆';
    favBtn.setAttribute('aria-label', `${isFav ? 'Unstar' : 'Star'} ${scoreDef.name}`);
  }

  const form = document.getElementById('calc-inputs-form');
  if (form) {
    form.innerHTML = scoreDef.inputs
      .map((inp) => {
        const inputDomId = `calc-input-${scoreDef.id}-${inp.id}`;
        const val = state.activeInputs[inp.id] ?? inp.defaultValue;

        if (inp.type === 'checkbox') {
          return `
            <label class="check-item" for="${esc(inputDomId)}">
              <input type="checkbox" id="${esc(inputDomId)}" data-input-key="${esc(inp.id)}" ${val ? 'checked' : ''} />
              <span>${esc(inp.label)}</span>
            </label>
          `;
        }

        if (inp.type === 'number') {
          return `
            <div class="field-group">
              <label class="field-label" for="${esc(inputDomId)}">${esc(inp.label)}</label>
              <input
                type="number"
                id="${esc(inputDomId)}"
                class="input-control"
                data-input-key="${esc(inp.id)}"
                value="${esc(String(val))}"
                ${inp.min !== undefined ? `min="${esc(String(inp.min))}"` : ''}
                ${inp.max !== undefined ? `max="${esc(String(inp.max))}"` : ''}
                ${inp.step !== undefined ? `step="${esc(String(inp.step))}"` : ''}
              />
            </div>
          `;
        }

        const optsHtml = (inp.options || [])
          .map(
            (opt) =>
              `<option value="${esc(opt.value)}" ${String(val) === String(opt.value) ? 'selected' : ''}>${esc(opt.label)}</option>`
          )
          .join('');
        return `
          <div class="field-group">
            <label class="field-label" for="${esc(inputDomId)}">${esc(inp.label)}</label>
            <select id="${esc(inputDomId)}" class="select-control" data-input-key="${esc(inp.id)}">
              ${optsHtml}
            </select>
          </div>
        `;
      })
      .join('');
  }

  updateCalculatorOutput();
}

function updateCalculatorOutput() {
  const res = computeScore(state.activeScoreId, state.activeInputs);
  document.getElementById('calc-kpi-total').textContent = res.total;
  document.getElementById('calc-kpi-grade').textContent = res.gradeLabel;

  const sevMap = { ok: 'LOW / FAVORABLE', warn: 'MODERATE / CAUTION', danger: 'HIGH / URGENT' };
  document.getElementById('calc-kpi-severity').textContent = sevMap[res.severity] || res.severity.toUpperCase();
  document.getElementById('calc-kpi-outcome').textContent = res.mortalityOrOutcome;

  const box = document.getElementById('calc-action-box');
  box.className = `alert-box alert-box--${res.severity}`;
  document.getElementById('calc-action-text').textContent = res.actionSummary;
}

/* ==========================================================================
   Active Case Bundle Manager & Exports
   ========================================================================== */
function getActiveExportPayload() {
  const caseId = state.caseId || 'NEURO-CALL-01';
  if (state.exportFormat === 'plain') {
    return {
      text: formatBundlePlainText(caseId, state.bundleEntries, state.activePresetName),
      filename: `${caseId.toLowerCase()}-neuroscores.txt`,
      mime: 'text/plain;charset=utf-8'
    };
  }
  if (state.exportFormat === 'csv') {
    return {
      text: formatBundleCsv(caseId, state.bundleEntries, state.activePresetName),
      filename: `${caseId.toLowerCase()}-neuroscores.csv`,
      mime: 'text/csv;charset=utf-8'
    };
  }
  if (state.exportFormat === 'json') {
    return {
      text: formatBundleJson(caseId, state.bundleEntries, state.activePresetName),
      filename: `${caseId.toLowerCase()}-neuroscores.json`,
      mime: 'application/json;charset=utf-8'
    };
  }
  return {
    text: formatBundleMarkdown(caseId, state.bundleEntries, state.activePresetName),
    filename: `${caseId.toLowerCase()}-neuroscores.md`,
    mime: 'text/markdown;charset=utf-8'
  };
}

function renderBundlePanel() {
  const badge = document.getElementById('bundle-count-badge');
  const list = document.getElementById('bundle-items-list');
  const preview = document.getElementById('export-preview-code');
  const tabpanel = document.getElementById('export-tabpanel');
  const printable = document.getElementById('printable-report');

  if (badge) {
    badge.textContent = `${state.bundleEntries.length} score${state.bundleEntries.length === 1 ? '' : 's'} pinned`;
  }

  if (list) {
    if (state.bundleEntries.length === 0) {
      list.innerHTML =
        '<div class="alert-box">Pin computed scores from the left workbench or click one of the 6 On-Call Bundle Presets above.</div>';
    } else {
      list.innerHTML = state.bundleEntries
        .map((e, idx) => {
          const sevBadge =
            e.severity === 'danger' ? 'badge--rose' : e.severity === 'warn' ? 'badge--amber' : 'badge--emerald';
          return `
            <div class="bundle-item">
              <div class="bundle-item-head">
                <div>
                  <strong>${esc(e.scoreName)}</strong>
                  <div style="font-size:0.76rem; color:var(--text-muted);">${esc(e.domainName)}</div>
                </div>
                <div class="btn-row">
                  <span class="badge ${sevBadge}">${esc(e.total)}</span>
                  <button type="button" class="btn-ghost" data-remove-bundle-idx="${idx}" aria-label="Remove ${esc(e.scoreName)} from bundle">×</button>
                </div>
              </div>
              <div style="font-size:0.8rem; color:var(--text-secondary);">${esc(e.gradeLabel)} — ${esc(e.mortalityOrOutcome)}</div>
            </div>
          `;
        })
        .join('');
    }
  }

  const payload = getActiveExportPayload();
  if (preview) {
    preview.textContent = payload.text;
  }

  const tabs = document.querySelectorAll('[data-export-format]');
  tabs.forEach((tab) => {
    const selected = tab.getAttribute('data-export-format') === state.exportFormat;
    tab.setAttribute('aria-selected', String(selected));
    if (selected && tabpanel && tab.id) {
      tabpanel.setAttribute('aria-labelledby', tab.id);
    }
  });

  if (printable) {
    printable.innerHTML = formatPrintableBundleHtml(state.caseId, state.bundleEntries, state.activePresetName);
  }
}

function renderReferencesGrid() {
  const grid = document.getElementById('references-grid');
  if (!grid) return;
  grid.innerHTML = VERIFIED_EVIDENCE_REFS.map(
    (ref) => `
      <article class="ref-card">
        <div><strong>${esc(ref.citation)}</strong></div>
        <div style="margin:0.25rem 0;">${esc(ref.title)}</div>
        <a href="https://pubmed.ncbi.nlm.nih.gov/${esc(ref.pmid)}/" target="_blank" rel="noopener noreferrer">
          PubMed PMID ${esc(ref.pmid)} ↗
        </a>
      </article>
    `
  ).join('');
}

async function copyToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toggleFavorite(scoreId) {
  if (state.favorites.has(scoreId)) {
    state.favorites.delete(scoreId);
  } else {
    state.favorites.add(scoreId);
  }
  saveFavorites();
  renderDomainFilterPills();
  renderScoresGrid();
  if (scoreId === state.activeScoreId) {
    renderCalculatorWorkbench();
  }
}

function resetFilters() {
  state.searchQuery = '';
  state.selectedDomain = 'all';
  const searchInput = document.getElementById('score-search');
  if (searchInput) searchInput.value = '';
  renderDomainFilterPills();
  renderScoresGrid();
}

function printAdmissionBundle() {
  const printable = document.getElementById('printable-report');
  if (printable) {
    printable.innerHTML = formatPrintableBundleHtml(state.caseId, state.bundleEntries, state.activePresetName);
  }
  window.print();
}

function applyUrlDeepLinkAndHandover() {
  let deepLinked = false;
  try {
    const hash = window.location.hash || '';
    if (hash.startsWith('#handover=')) {
      const payload = decodeHandoverPayload(hash.slice('#handover='.length));
      if (payload) {
        state.caseId = payload.caseId;
        const caseInput = document.getElementById('case-id-input');
        if (caseInput) caseInput.value = state.caseId;
        state.activePresetName = payload.activePresetName || 'Shared Handover Bundle';
        const restored = [];
        for (const pair of payload.entries) {
          if (Array.isArray(pair) && getScoreById(pair[0])) {
            const entry = buildBundleEntry(pair[0], pair[1] || {});
            if (entry) restored.push(entry);
          }
        }
        if (restored.length) {
          state.bundleEntries = restored;
          saveBundle();
        }
        if (payload.activeScoreId && getScoreById(payload.activeScoreId)) {
          state.activeScoreId = payload.activeScoreId;
          state.activeInputs = getDefaultInputs(getScoreById(payload.activeScoreId));
          deepLinked = true;
        }
      }
    }
    const params = new URLSearchParams(window.location.search);
    const reqScore = params.get('score');
    if (reqScore && getScoreById(reqScore)) {
      state.activeScoreId = reqScore;
      state.activeInputs = getDefaultInputs(getScoreById(reqScore));
      deepLinked = true;
    }
  } catch {
    // Ignore malformed URL parameters
  }
  return deepLinked;
}

function initApp() {
  loadPersistedState();
  const deepLinked = applyUrlDeepLinkAndHandover();
  applyTheme(state.theme);
  renderPresetsGrid();
  renderDomainFilterPills();
  renderScoresGrid();
  renderCalculatorWorkbench();
  renderBundlePanel();
  renderReferencesGrid();
  if (deepLinked) {
    const wb = document.getElementById('calculator-panel');
    if (wb && typeof wb.scrollIntoView === 'function') {
      wb.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  // Theme Toggle
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // Case ID Input
  document.getElementById('case-id-input')?.addEventListener('input', (e) => {
    state.caseId = e.target.value.trim() || 'NEURO-CALL-01';
    renderBundlePanel();
  });

  // Print Buttons
  document.getElementById('print-bundle-btn')?.addEventListener('click', printAdmissionBundle);
  document.getElementById('bundle-print-btn')?.addEventListener('click', printAdmissionBundle);

  // Presets Grid Delegation
  document.getElementById('presets-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-preset-id]');
    if (!btn) return;
    activatePreset(btn.getAttribute('data-preset-id'));
  });

  // Instant Search ('/' & 'Escape' keyboard shortcuts)
  const searchInput = document.getElementById('score-search');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value || '';
    renderScoresGrid();
  });

  document.getElementById('clear-search-btn')?.addEventListener('click', () => {
    state.searchQuery = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    renderScoresGrid();
  });

  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    const isEditable =
      activeTag === 'INPUT' ||
      activeTag === 'TEXTAREA' ||
      activeTag === 'SELECT' ||
      document.activeElement?.isContentEditable;

    if (e.key === '/' && !isEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (document.activeElement === searchInput) {
        if (state.searchQuery !== '') {
          e.preventDefault();
          state.searchQuery = '';
          searchInput.value = '';
          renderScoresGrid();
        } else {
          searchInput.blur();
        }
      } else if (state.searchQuery !== '') {
        e.preventDefault();
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderScoresGrid();
      }
    }
  });

  // Domain Filter Pills
  document.getElementById('domain-filter-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-domain-filter]');
    if (!btn) return;
    const domId = btn.getAttribute('data-domain-filter') || 'all';
    state.selectedDomain = state.selectedDomain === domId && domId !== 'all' ? 'all' : domId;
    renderDomainFilterPills();
    renderScoresGrid();
  });

  // Empty State Reset
  document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);

  // Scores Grid Click Delegation (Open Calculator or Toggle Star)
  document.getElementById('scores-grid')?.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-toggle]');
    if (favBtn) {
      toggleFavorite(favBtn.getAttribute('data-fav-toggle'));
      return;
    }
    const openBtn = e.target.closest('[data-open-score]');
    if (openBtn) {
      selectScore(openBtn.getAttribute('data-open-score'), null, true);
      return;
    }
    const card = e.target.closest('[data-score-card]');
    if (card) {
      selectScore(card.getAttribute('data-score-card'), null, true);
    }
  });

  // Workbench Favorite Toggle
  document.getElementById('calc-fav-btn')?.addEventListener('click', () => {
    toggleFavorite(state.activeScoreId);
  });

  // Workbench Input Changes
  const calcForm = document.getElementById('calc-inputs-form');
  const handleInputEvent = (e) => {
    const key = e.target.getAttribute('data-input-key');
    if (!key) return;
    if (e.target.type === 'checkbox') {
      state.activeInputs[key] = e.target.checked;
    } else if (e.target.type === 'number') {
      const rawStr = e.target.value.trim();
      if (rawStr === '') {
        delete state.activeInputs[key];
      } else {
        const parsed = parseFloat(rawStr);
        if (Number.isFinite(parsed)) {
          state.activeInputs[key] = parsed;
        }
      }
    } else {
      state.activeInputs[key] = e.target.value;
    }
    updateCalculatorOutput();
  };
  calcForm?.addEventListener('input', handleInputEvent);
  calcForm?.addEventListener('change', handleInputEvent);

  // Workbench Reset & Pin
  document.getElementById('calc-reset-btn')?.addEventListener('click', () => {
    selectScore(state.activeScoreId, null, false);
  });

  document.getElementById('calc-pin-btn')?.addEventListener('click', () => {
    const entry = buildBundleEntry(state.activeScoreId, state.activeInputs);
    if (!entry) return;
    const existingIdx = state.bundleEntries.findIndex((b) => b.scoreId === entry.scoreId);
    if (existingIdx >= 0) {
      state.bundleEntries[existingIdx] = entry;
    } else {
      state.bundleEntries.push(entry);
    }
    saveBundle();
    renderBundlePanel();
  });

  // Bundle Removal & Clear
  document.getElementById('bundle-items-list')?.addEventListener('click', (e) => {
    const rmBtn = e.target.closest('[data-remove-bundle-idx]');
    if (!rmBtn) return;
    const idx = parseInt(rmBtn.getAttribute('data-remove-bundle-idx'), 10);
    if (Number.isInteger(idx) && idx >= 0 && idx < state.bundleEntries.length) {
      state.bundleEntries.splice(idx, 1);
      saveBundle();
      renderBundlePanel();
    }
  });

  document.getElementById('bundle-clear-btn')?.addEventListener('click', () => {
    state.bundleEntries = [];
    state.activePresetId = null;
    state.activePresetName = '';
    saveBundle();
    renderPresetsGrid();
    renderBundlePanel();
  });

  // Export Format Tabs
  document.getElementById('export-tabs')?.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-export-format]');
    if (!tab) return;
    state.exportFormat = tab.getAttribute('data-export-format') || 'markdown';
    const status = document.getElementById('copy-status');
    if (status) status.textContent = '';
    renderBundlePanel();
  });

  document.getElementById('copy-export-btn')?.addEventListener('click', async () => {
    const payload = getActiveExportPayload();
    const ok = await copyToClipboard(payload.text);
    const status = document.getElementById('copy-status');
    if (status) {
      status.textContent = ok ? '✓ Copied to clipboard' : 'Copy manually from preview';
    }
  });

  document.getElementById('download-export-btn')?.addEventListener('click', () => {
    const payload = getActiveExportPayload();
    downloadFile(payload.text, payload.filename, payload.mime);
    const status = document.getElementById('copy-status');
    if (status) status.textContent = `✓ Downloaded ${payload.filename}`;
  });

  document.getElementById('download-fhir-btn')?.addEventListener('click', () => {
    const safeId = state.caseId.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    const fhirJson = formatBundleFhirR4(state.caseId, state.bundleEntries, state.activePresetName);
    downloadFile(fhirJson, `${safeId}-fhir-r4-bundle.json`, 'application/fhir+json');
    const status = document.getElementById('copy-status');
    if (status) status.textContent = `✓ Exported HL7 FHIR R4 Bundle (${state.bundleEntries.length} Observation(s))`;
  });

  document.getElementById('share-handover-btn')?.addEventListener('click', async () => {
    const token = encodeHandoverPayload({
      caseId: state.caseId,
      activeScoreId: state.activeScoreId,
      activePresetName: state.activePresetName,
      entries: state.bundleEntries
    });
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const shareUrl = `${baseUrl}#handover=${token}`;
    try {
      window.history.replaceState(null, '', `#handover=${token}`);
    } catch {
      // Ignore history restrictions in sandboxed previews
    }
    const ok = await copyToClipboard(shareUrl);
    const status = document.getElementById('copy-status');
    if (status) {
      status.textContent = ok
        ? '✓ Copied zero-PHI offline handover link to clipboard'
        : '✓ Handover URL updated in browser address bar';
    }
  });

  // Offline PWA Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(attachSwUpdateToast).catch(() => {
      // Ignore registration failures in unsupported sandboxed contexts
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

function attachSwUpdateToast(reg) {
  if (!reg) return;
  const showBanner = (worker) => {
    if (document.querySelector('[data-sw-update-toast]')) return;
    const bar = document.createElement('div');
    bar.setAttribute('data-sw-update-toast', '1');
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-live', 'polite');
    bar.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;display:flex;align-items:center;gap:0.6rem;padding:0.65rem 0.9rem;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #38bdf8;box-shadow:0 8px 24px rgba(0,0,0,0.4);font-size:0.84rem;';
    const msg = document.createElement('span');
    msg.textContent = 'New offline update ready.';
    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'Reload';
    reloadBtn.style.cssText = 'padding:0.3rem 0.65rem;border-radius:6px;border:0;background:#38bdf8;color:#061320;font-weight:700;cursor:pointer;';
    reloadBtn.addEventListener('click', () => {
      if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Later';
    dismissBtn.style.cssText = 'padding:0.3rem 0.5rem;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;';
    dismissBtn.addEventListener('click', () => bar.remove());
    bar.append(msg, reloadBtn, dismissBtn);
    document.body.appendChild(bar);
  };
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const nw = reg.installing;
    if (!nw) return;
    nw.addEventListener('statechange', () => {
      if (nw.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(nw);
      }
    });
  });
}
