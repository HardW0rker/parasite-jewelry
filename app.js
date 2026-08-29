// Rendering and flow logic for the questionnaire. Plain DOM, no framework, no build step.

const STORAGE_KEY = 'parasite-questionnaire-v2';
// web3forms.com key — delivers to inacheskidova@yandex.ru, the address it was created for.
const WEB3FORMS_ACCESS_KEY = '47fce55a-534f-42ed-b87a-4d5d2af0e990';

// 0→4 intensity gradient shared by the matrix legend and every row's rating dots,
// pale to dark so "how strong" reads visually instead of needing five lines of text.
const SCALE_COLORS = ['#efe3ca', '#ddc196', '#c79a5f', '#8f6435', '#4a3520'];

let answers = {};
let currentId = '__intro__';
let currentLang = 'ru';
// 'idle' | 'sending' | 'sent' | 'error' — the thank-you screen submits on its own, and
// only 'idle' lets it fire, so a re-render never sends a second copy of the same run.
let sendStatus = 'idle';

function t(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[currentLang] || field.en || field.ru || '';
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, currentId, lang: currentLang, sent: sendStatus === 'sent' }));
  } catch (e) {
    // localStorage unavailable (private mode, quota) — progress simply won't persist
  }
}

function restore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    answers = parsed.answers || {};
    currentId = parsed.currentId || '__intro__';
    sendStatus = parsed.sent ? 'sent' : 'idle';
    if (LANGS.includes(parsed.lang)) currentLang = parsed.lang;
  } catch (e) {
    answers = {};
    currentId = '__intro__';
    sendStatus = 'idle';
  }
}

function resetAll() {
  if (!confirm(t(UI.resetConfirm))) return;
  answers = {};
  currentId = '__intro__';
  sendStatus = 'idle';
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  render();
}

function optionByValue(options, value) {
  return options.find((o) => o.value === value);
}

function getFlow() {
  return QUESTIONS.filter((q) => !q.showIf || q.showIf(answers));
}

function currentPosition(flow) {
  if (currentId === '__intro__') return -1;
  if (currentId === '__done__') return flow.length;
  return flow.findIndex((q) => q.id === currentId);
}

function sectionTitle(sectionId) {
  const section = SECTIONS.find((s) => s.id === sectionId);
  return section ? t(section.title) : '';
}

// ---------- validation ----------

function validate(q) {
  if (q.kind === 'text') {
    const value = (answers[q.id] || '').trim();
    if (q.required && !value) return t(UI.errorText);
    if (q.inputType === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return t(UI.errorEmail);
    return null;
  }
  if (q.kind === 'matrix') {
    const missing = q.items.some((item) => answers.matrix?.[item.code] === undefined);
    if (missing) return t(UI.errorMatrix);
    return null;
  }
  if (q.kind === 'suggestion' || (q.kind === 'choice' && !q.multiple)) {
    if (!q.required) return null;
    if (!answers[q.id]) return t(UI.errorChoice);
    if (answers[q.id] === 'other' && !(answers[q.id + '_other'] || '').trim()) return t(UI.errorOther);
    return null;
  }
  if (q.kind === 'choice' && q.multiple) {
    if (!q.required) return null;
    const values = answers[q.id] || [];
    if (values.length === 0) return t(UI.errorChoiceMulti);
    if (values.includes('other') && !(answers[q.id + '_other'] || '').trim()) return t(UI.errorOther);
    return null;
  }
  return null;
}

// ---------- navigation ----------

function goNext() {
  const flow = getFlow();
  const pos = currentPosition(flow);
  if (pos >= 0) {
    const q = flow[pos];
    const error = validate(q);
    if (error) {
      showError(error);
      return;
    }
  }
  const nextPos = pos + 1;
  currentId = nextPos >= flow.length ? '__done__' : flow[nextPos].id;
  persist();
  render();
}

function goBack() {
  const flow = getFlow();
  const pos = currentPosition(flow);
  const prevPos = pos - 1;
  currentId = prevPos < 0 ? '__intro__' : flow[prevPos].id;
  render();
}

function showError(message) {
  const el = document.getElementById('screen-error');
  if (el) el.textContent = message;
}

// Some answers (e.g. "contact = yes") reveal a conditional question further down the
// flow; the Next/Finish label was computed at screen-render time, so it can go stale
// the instant such an answer is picked. Recompute it after any answer-changing click.
function refreshNavLabel() {
  if (currentId === '__intro__' || currentId === '__done__') return;
  const btn = document.getElementById('next-btn');
  if (!btn) return;
  const flow = getFlow();
  const pos = flow.findIndex((q) => q.id === currentId);
  if (pos < 0) return;
  btn.textContent = pos === flow.length - 1 ? t(UI.finish) : t(UI.next);
}

// ---------- rendering ----------

const app = document.getElementById('app');

function render() {
  document.documentElement.lang = currentLang;
  document.title = t(INTRO.title);
  window.scrollTo(0, 0);
  app.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'shell';

  shell.appendChild(renderHeader());

  const stage = document.createElement('main');
  stage.className = 'stage';
  stage.id = 'stage';

  if (currentId === '__intro__') {
    stage.appendChild(renderIntro());
  } else if (currentId === '__done__') {
    stage.appendChild(renderThankYou());
  } else {
    const flow = getFlow();
    const q = flow.find((item) => item.id === currentId);
    if (!q) {
      currentId = '__intro__';
      render();
      return;
    }
    stage.appendChild(renderQuestionScreen(q, flow));
  }

  shell.appendChild(stage);
  app.appendChild(shell);

  // The thank-you screen has no send button — it submits itself as soon as it is mounted.
  // Fires only from 'idle', so a language switch or a reload of a finished run repaints
  // the status instead of resending.
  if (currentId === '__done__') {
    paintSendStatus();
    if (sendStatus === 'idle') sendResults();
  }
}

function renderHeader() {
  const header = document.createElement('header');
  header.className = 'topbar';

  const progress = document.createElement('div');
  progress.className = 'progress';
  const fill = document.createElement('div');
  fill.className = 'progress-fill';
  const flow = getFlow();
  let percent = 0;
  if (currentId === '__done__') percent = 100;
  else if (currentId !== '__intro__') {
    const pos = flow.findIndex((q) => q.id === currentId);
    percent = Math.round(((pos + 1) / (flow.length + 1)) * 100);
  }
  fill.style.width = `${percent}%`;
  progress.appendChild(fill);
  header.appendChild(progress);

  const row = document.createElement('div');
  row.className = 'topbar-row';

  const label = document.createElement('span');
  label.className = 'section-label';
  if (currentId !== '__intro__' && currentId !== '__done__') {
    const q = flow.find((item) => item.id === currentId);
    label.textContent = q ? sectionTitle(q.section) : '';
  } else {
    label.textContent = '';
  }
  row.appendChild(label);

  const actions = document.createElement('div');
  actions.className = 'topbar-actions';

  const langSwitch = document.createElement('div');
  langSwitch.className = 'lang-switch';
  LANGS.forEach((lang) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn' + (lang === currentLang ? ' active' : '');
    btn.textContent = lang.toUpperCase();
    btn.addEventListener('click', () => {
      if (currentLang === lang) return;
      currentLang = lang;
      persist();
      render();
    });
    langSwitch.appendChild(btn);
  });
  actions.appendChild(langSwitch);

  if (Object.keys(answers).length > 0) {
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'reset-link';
    reset.textContent = t(UI.resetLink);
    reset.addEventListener('click', resetAll);
    actions.appendChild(reset);
  }

  row.appendChild(actions);
  header.appendChild(row);
  return header;
}

const INTRO_ART_SVG = `
  <svg viewBox="0 0 160 160" width="130" height="130" aria-hidden="true">
    <path class="drop" d="M80,20 C110,60 135,95 135,115 A55,55 0 1,1 25,115 C25,95 50,60 80,20 Z" />
    <g class="parasite">
      <path d="M45,122 C57,104 40,92 50,76 C58,63 76,68 70,80 C65,90 83,96 91,83 C96,74 112,79 109,94" />
      <circle cx="45" cy="122" r="3.5" />
      <circle cx="70" cy="80" r="3" />
      <circle cx="109" cy="94" r="3.5" />
    </g>
  </svg>
`;

// A friendly face on the same drop+squiggle language as INTRO_ART_SVG, so the reveal
// screen feels like meeting a character rather than reading a lab result.
const MASCOT_SVG = `
  <svg viewBox="0 0 160 160" width="92" height="92" aria-hidden="true">
    <path class="mascot-antenna" d="M80,26 C74,16 82,8 78,2" />
    <circle class="mascot-antenna-tip" cx="78" cy="2" r="3.5" />
    <path class="mascot-body" d="M80,28 C114,32 140,60 138,96 C136,132 110,150 80,150 C50,150 24,132 22,96 C20,60 46,32 80,28 Z" />
    <path class="mascot-limb" d="M46,132 C40,140 34,143 27,141" />
    <path class="mascot-limb" d="M114,132 C120,140 126,143 133,141" />
    <circle class="mascot-blush" cx="52" cy="103" r="7" />
    <circle class="mascot-blush" cx="108" cy="103" r="7" />
    <circle class="mascot-eye" cx="64" cy="88" r="6.5" />
    <circle class="mascot-eye" cx="96" cy="88" r="6.5" />
    <circle class="mascot-eye-shine" cx="66.5" cy="85.5" r="1.8" />
    <circle class="mascot-eye-shine" cx="98.5" cy="85.5" r="1.8" />
    <path class="mascot-mouth" d="M67,104 Q80,116 93,104" />
  </svg>
`;

function renderIntro() {
  const wrap = document.createElement('div');
  wrap.className = 'screen intro-screen';

  const art = document.createElement('div');
  art.className = 'intro-art';
  art.innerHTML = INTRO_ART_SVG;
  wrap.appendChild(art);

  const title = document.createElement('h1');
  title.textContent = t(INTRO.title);
  wrap.appendChild(title);

  INTRO.paragraphs.forEach((p) => {
    const para = document.createElement('p');
    para.textContent = t(p);
    wrap.appendChild(para);
  });

  const promise = document.createElement('div');
  promise.className = 'promise-box';
  const promiseIcon = document.createElement('span');
  promiseIcon.className = 'promise-icon';
  promiseIcon.textContent = '✨';
  promiseIcon.setAttribute('aria-hidden', 'true');
  promise.appendChild(promiseIcon);
  const promiseText = document.createElement('p');
  promiseText.textContent = t(INTRO.promise);
  promise.appendChild(promiseText);
  wrap.appendChild(promise);

  const cta = document.createElement('button');
  cta.type = 'button';
  cta.className = 'btn btn-primary';
  cta.textContent = t(INTRO.cta);
  cta.addEventListener('click', goNext);
  wrap.appendChild(cta);

  return wrap;
}

function renderQuestionScreen(q, flow) {
  const wrap = document.createElement('div');
  wrap.className = 'screen question-screen';

  const heading = document.createElement('h2');
  heading.textContent = t(q.text);
  if (q.required) {
    const asterisk = document.createElement('span');
    asterisk.className = 'required-mark';
    asterisk.textContent = ' *';
    asterisk.setAttribute('aria-hidden', 'true');
    heading.appendChild(asterisk);
  }
  wrap.appendChild(heading);

  if (q.hint) {
    const hint = document.createElement('p');
    hint.className = 'hint';
    hint.textContent = t(q.hint);
    wrap.appendChild(hint);
  }

  const body = document.createElement('div');
  body.className = 'question-body';

  if (q.kind === 'suggestion') renderSuggestion(q, body);
  else if (q.kind === 'matrix') renderMatrix(q, body);
  else if (q.kind === 'text') renderText(q, body);
  else if (q.kind === 'choice') renderChoice(q, body);

  wrap.appendChild(body);

  const error = document.createElement('p');
  error.id = 'screen-error';
  error.className = 'error';
  wrap.appendChild(error);

  const nav = document.createElement('div');
  nav.className = 'nav-row';

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'btn btn-ghost';
  back.textContent = t(UI.back);
  back.addEventListener('click', goBack);
  nav.appendChild(back);

  const pos = flow.findIndex((item) => item.id === q.id);
  const next = document.createElement('button');
  next.type = 'button';
  next.id = 'next-btn';
  next.className = 'btn btn-primary';
  next.textContent = pos === flow.length - 1 ? t(UI.finish) : t(UI.next);
  next.addEventListener('click', goNext);
  nav.appendChild(next);

  wrap.appendChild(nav);
  return wrap;
}

function renderOtherInput(q, container, currentlyOn) {
  let field = container.querySelector('.other-field');
  if (!currentlyOn) {
    if (field) field.remove();
    return;
  }
  if (field) return;
  field = document.createElement('input');
  field.type = 'text';
  field.className = 'other-field';
  field.placeholder = t(UI.otherPlaceholder);
  field.value = answers[q.id + '_other'] || '';
  field.addEventListener('input', (e) => {
    answers[q.id + '_other'] = e.target.value;
    persist();
  });
  container.appendChild(field);
  field.focus();
}

function renderChoice(q, container) {
  const list = document.createElement('div');
  list.className = q.cards ? 'options card-grid' : 'options';

  const isMultiple = !!q.multiple;
  const selectedValues = () => (isMultiple ? (answers[q.id] || []) : [answers[q.id]].filter(Boolean));

  const buildOptionButton = (opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = q.cards ? 'card-option' : 'option';
    if (selectedValues().includes(opt.value)) btn.classList.add('selected');

    const head = document.createElement('span');
    head.className = 'option-head';

    if (!q.cards) {
      const indicator = document.createElement('span');
      indicator.className = isMultiple ? 'option-indicator indicator-checkbox' : 'option-indicator indicator-radio';
      indicator.setAttribute('aria-hidden', 'true');
      head.appendChild(indicator);
    }

    const icon = q.icons && q.icons[opt.value];
    if (icon) {
      const iconEl = document.createElement('span');
      iconEl.className = 'option-icon';
      iconEl.textContent = icon;
      iconEl.setAttribute('aria-hidden', 'true');
      head.appendChild(iconEl);
    }

    const labelEl = document.createElement('span');
    labelEl.className = 'option-label';
    labelEl.textContent = opt.value === 'other' ? t(UI.otherOptionLabel) : t(opt.label);
    head.appendChild(labelEl);
    btn.appendChild(head);

    // Cards are picked by icon, not by reading — the description moves to a hover/long-press
    // tooltip instead of sitting on the card face.
    if (q.cards && opt.desc) {
      btn.title = opt.descFull ? `${t(opt.desc)} — ${t(opt.descFull)}` : t(opt.desc);
    }

    btn.addEventListener('click', () => {
      if (isMultiple) {
        const values = new Set(answers[q.id] || []);
        if (values.has(opt.value)) {
          values.delete(opt.value);
          btn.classList.remove('selected');
        } else {
          if (q.max && values.size >= q.max) return;
          values.add(opt.value);
          btn.classList.add('selected');
        }
        answers[q.id] = Array.from(values);
      } else {
        answers[q.id] = opt.value;
        list.querySelectorAll('.option.selected, .card-option.selected').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
      }
      if (q.other) {
        const stillOther = isMultiple ? (answers[q.id] || []).includes('other') : answers[q.id] === 'other';
        renderOtherInput(q, container, stillOther);
      }
      showError('');
      persist();
      refreshNavLabel();
    });

    return btn;
  };

  if (q.groups) {
    const grouped = new Set();
    q.groups.forEach((group) => {
      const groupOptions = q.options.filter((o) => group.values.includes(o.value));
      if (!groupOptions.length) return;
      groupOptions.forEach((o) => grouped.add(o.value));
      const heading = document.createElement('div');
      heading.className = 'option-group-title';
      heading.textContent = t(group.title);
      list.appendChild(heading);
      groupOptions.forEach((opt) => list.appendChild(buildOptionButton(opt)));
    });
    q.options.filter((o) => !grouped.has(o.value)).forEach((opt) => list.appendChild(buildOptionButton(opt)));
  } else {
    q.options.forEach((opt) => list.appendChild(buildOptionButton(opt)));
  }

  container.appendChild(list);

  const otherActive = isMultiple ? (answers[q.id] || []).includes('other') : answers[q.id] === 'other';
  if (q.other) renderOtherInput(q, container, otherActive);
}

function renderMatrix(q, container) {
  if (!answers.matrix) answers.matrix = {};
  q.items.forEach((item) => {
    if (answers.matrix[item.code] === undefined) answers.matrix[item.code] = 0;
  });

  const legend = document.createElement('div');
  legend.className = 'scale-infographic';
  q.scale.forEach((s) => {
    const step = document.createElement('div');
    step.className = 'scale-step';

    const dot = document.createElement('span');
    dot.className = 'scale-dot';
    dot.dataset.level = String(s.value);
    dot.style.background = SCALE_COLORS[s.value];
    dot.textContent = String(s.value);
    dot.title = t(s.label);
    step.appendChild(dot);

    const word = document.createElement('span');
    word.className = 'scale-word';
    word.textContent = t(s.short);
    step.appendChild(word);

    legend.appendChild(step);
  });
  container.appendChild(legend);

  const rows = document.createElement('div');
  rows.className = 'matrix-rows';

  const buildRow = (item) => {
    const opt = findByCode(PARASITE_OPTIONS, item.code);
    const row = document.createElement('div');
    row.className = 'matrix-row';

    const info = document.createElement('div');
    info.className = 'matrix-info';
    const title = document.createElement('div');
    title.className = 'matrix-title';
    const icon = q.icons && opt && q.icons[opt.value];
    if (icon) {
      const iconEl = document.createElement('span');
      iconEl.className = 'option-icon';
      iconEl.textContent = icon;
      iconEl.setAttribute('aria-hidden', 'true');
      title.appendChild(iconEl);
    }
    const titleText = document.createElement('span');
    titleText.textContent = opt ? t(opt.label) : t(UI.otherOptionLabel);
    title.appendChild(titleText);
    info.appendChild(title);
    const desc = document.createElement('div');
    desc.className = 'matrix-desc';
    desc.textContent = t(item.desc);
    info.appendChild(desc);
    row.appendChild(info);

    const scaleRow = document.createElement('div');
    scaleRow.className = 'matrix-scale';
    q.scale.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scale-btn';
      btn.dataset.level = String(s.value);
      btn.style.background = SCALE_COLORS[s.value];
      btn.textContent = String(s.value);
      btn.title = t(s.label);
      if (answers.matrix[item.code] === s.value) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        answers.matrix[item.code] = s.value;
        scaleRow.querySelectorAll('.scale-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        showError('');
        persist();
        refreshNavLabel();
      });
      scaleRow.appendChild(btn);
    });
    row.appendChild(scaleRow);

    if (item.other) {
      const otherInput = document.createElement('input');
      otherInput.type = 'text';
      otherInput.className = 'other-field matrix-other';
      otherInput.placeholder = t(UI.matrixOtherPlaceholder);
      otherInput.value = answers.matrixOther || '';
      otherInput.addEventListener('input', (e) => {
        answers.matrixOther = e.target.value;
        persist();
      });
      row.appendChild(otherInput);
    }

    return row;
  };

  if (q.groups) {
    const grouped = new Set();
    q.groups.forEach((group) => {
      const groupItems = q.items.filter((it) => {
        const opt = findByCode(PARASITE_OPTIONS, it.code);
        return opt && group.values.includes(opt.value);
      });
      if (!groupItems.length) return;
      groupItems.forEach((it) => grouped.add(it.code));
      const heading = document.createElement('div');
      heading.className = 'matrix-group-title';
      heading.textContent = t(group.title);
      rows.appendChild(heading);
      groupItems.forEach((item) => rows.appendChild(buildRow(item)));
    });
    q.items.filter((it) => !grouped.has(it.code)).forEach((item) => rows.appendChild(buildRow(item)));
  } else {
    q.items.forEach((item) => rows.appendChild(buildRow(item)));
  }

  container.appendChild(rows);
}

function renderText(q, container) {
  if (q.suggestions || q.dynamicSuggestions) {
    renderCombobox(q, container);
    return;
  }
  const field = document.createElement(q.long ? 'textarea' : 'input');
  if (!q.long) field.type = q.inputType === 'email' ? 'email' : 'text';
  field.className = q.long ? 'textarea-field' : 'text-field';
  field.placeholder = t(UI.answerPlaceholder);
  field.value = answers[q.id] || '';
  field.addEventListener('input', (e) => {
    answers[q.id] = e.target.value;
    showError('');
    persist();
  });
  if (!q.long) {
    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') goNext();
    });
  }
  container.appendChild(field);
}

const COMBOBOX_MAX_MATCHES = 8;

function suggestionSource(q) {
  if (q.dynamicSuggestions) return q.dynamicSuggestions(answers);
  return q.suggestions || [];
}

function renderCombobox(q, container) {
  const wrap = document.createElement('div');
  wrap.className = 'combobox';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'text-field combobox-input';
  input.autocomplete = 'off';
  input.placeholder = t(UI.answerPlaceholder);
  input.value = answers[q.id] || '';

  const list = document.createElement('ul');
  list.className = 'combobox-list';
  list.hidden = true;

  let matches = [];
  let activeIndex = -1;

  const closeList = () => {
    list.hidden = true;
    list.innerHTML = '';
    matches = [];
    activeIndex = -1;
  };

  const highlight = (idx) => {
    const items = list.querySelectorAll('.combobox-option');
    items.forEach((el) => el.classList.remove('active'));
    activeIndex = idx;
    if (idx >= 0 && items[idx]) {
      items[idx].classList.add('active');
      items[idx].scrollIntoView({ block: 'nearest' });
    }
  };

  const selectValue = (item) => {
    const display = t(item);
    input.value = display;
    answers[q.id] = display;
    if (q.onSelect) q.onSelect(item, answers);
    showError('');
    persist();
    closeList();
  };

  const openList = (query) => {
    const needle = query.trim().toLowerCase();
    const source = suggestionSource(q);
    matches = source
      .filter((item) => !needle || t(item).toLowerCase().includes(needle))
      .slice(0, COMBOBOX_MAX_MATCHES);

    list.innerHTML = '';
    if (matches.length === 0) {
      closeList();
      return;
    }
    matches.forEach((item) => {
      const el = document.createElement('li');
      el.className = 'combobox-option';
      el.textContent = t(item);
      el.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectValue(item);
      });
      list.appendChild(el);
    });
    activeIndex = -1;
    list.hidden = false;
  };

  input.addEventListener('input', (e) => {
    answers[q.id] = e.target.value;
    if (q.onInput) q.onInput(answers);
    showError('');
    persist();
    openList(e.target.value);
  });

  input.addEventListener('focus', () => openList(input.value));

  input.addEventListener('keydown', (e) => {
    if (list.hidden) {
      if (e.key === 'Enter') goNext();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      highlight(Math.min(activeIndex + 1, matches.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      highlight(Math.max(activeIndex - 1, 0));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0) {
        e.preventDefault();
        selectValue(matches[activeIndex]);
      } else {
        goNext();
      }
    } else if (e.key === 'Escape') {
      closeList();
    }
  });

  input.addEventListener('blur', () => {
    setTimeout(closeList, 100);
  });

  wrap.appendChild(input);
  wrap.appendChild(list);
  container.appendChild(wrap);
}

/**
 * The form/scent pair the questionnaire proposes for the respondent's main parasite:
 * the curated SUGGESTIONS entry when the parasite is a known one, otherwise their own
 * form/scent picks echoed back. Derived on the fly and never stored in `answers`, so
 * both the suggestion screen and the emailed copy have to go through here to agree.
 *
 * @example resolveSuggestedCombination() // { form: 'Ветвящийся рост…', scent: 'Древесный…', text: 'Для финансовой тревоги…' }
 */
function resolveSuggestedCombination() {
  const known = answers.mainParasite && SUGGESTIONS[answers.mainParasite];
  if (known) return { form: t(known.form), scent: t(known.scent), text: t(known.text) };
  const formOpt = optionByValue(FORM_OPTIONS, answers.formAssoc);
  const scentOpt = optionByValue(SCENT_OPTIONS, answers.scentAssoc);
  return {
    form: formOpt ? t(formOpt.label) : '—',
    scent: scentOpt ? t(scentOpt.label) : '—',
    text: t(UI.revealFallbackText),
  };
}

function renderSuggestion(q, container) {
  const suggested = resolveSuggestedCombination();
  const box = document.createElement('div');
  box.className = 'suggestion-box';
  box.innerHTML = `
    <p><strong>${t(UI.revealFormLabel)}:</strong> ${suggested.form}</p>
    <p><strong>${t(UI.revealScentLabel)}:</strong> ${suggested.scent}</p>
    <p class="suggestion-text">${suggested.text}</p>
  `;
  container.appendChild(box);

  renderChoice(q, container);
}

function renderMatrixSummary() {
  const wrap = document.createElement('div');
  wrap.className = 'summary';

  const title = document.createElement('h2');
  title.textContent = t(UI.summaryTitle);
  wrap.appendChild(title);

  const hint = document.createElement('p');
  hint.className = 'hint';
  hint.textContent = t(UI.summaryHint);
  wrap.appendChild(hint);

  const matrixQ = QUESTIONS.find((q) => q.id === 'matrix');
  const rows = matrixQ.items
    .map((item) => {
      const opt = findByCode(PARASITE_OPTIONS, item.code);
      const rating = answers.matrix?.[item.code] ?? 0;
      const label = opt
        ? t(opt.label)
        : (answers.matrixOther ? `${t(UI.otherOptionLabel)} — ${answers.matrixOther}` : t(UI.otherOptionLabel));
      const icon = opt ? PARASITE_ICONS[opt.value] : '➕';
      return { label, icon, rating };
    })
    .sort((a, b) => b.rating - a.rating);

  const list = document.createElement('div');
  list.className = 'summary-rows';
  rows.forEach((row) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'summary-row';

    const iconEl = document.createElement('span');
    iconEl.className = 'summary-icon';
    iconEl.textContent = row.icon;
    iconEl.setAttribute('aria-hidden', 'true');
    rowEl.appendChild(iconEl);

    const labelEl = document.createElement('span');
    labelEl.className = 'summary-label';
    labelEl.textContent = row.label;
    rowEl.appendChild(labelEl);

    const track = document.createElement('span');
    track.className = 'summary-bar-track';
    const fillEl = document.createElement('span');
    fillEl.className = 'summary-bar-fill';
    fillEl.style.width = `${(row.rating / 4) * 100}%`;
    track.appendChild(fillEl);
    rowEl.appendChild(track);

    const valueEl = document.createElement('span');
    valueEl.className = 'summary-value';
    valueEl.textContent = String(row.rating);
    rowEl.appendChild(valueEl);

    list.appendChild(rowEl);
  });
  wrap.appendChild(list);

  return wrap;
}

/**
 * The respondent's main parasite as a display name, honouring the "other" free-text entry.
 *
 * @example resolveParasiteName() // 'Финансовая тревога'
 */
function resolveParasiteName() {
  if (answers.mainParasite === 'other') {
    return (answers.mainParasite_other || '').trim() || t(UI.otherOptionLabel);
  }
  const opt = optionByValue(PARASITE_OPTIONS, answers.mainParasite);
  return opt ? t(opt.label) : t(UI.otherOptionLabel);
}

// Resolves a form/scent-style answer to its icon+label, honouring an "other" free-text
// override and preferring the altForm/altScent correction over the original pick.
function resolveChoiceDisplay(options, primaryId, altId, icons) {
  const altValue = answers[altId];
  const value = altValue || answers[primaryId];
  if (!value) return null;
  const sourceId = altValue ? altId : primaryId;
  if (value === 'other') {
    const text = (answers[sourceId + '_other'] || '').trim();
    return { icon: null, label: text || t(UI.otherOptionLabel) };
  }
  const opt = optionByValue(options, value);
  if (!opt) return null;
  return { icon: icons[opt.value], label: t(opt.label) };
}

function buildRevealTrait(label, display) {
  const el = document.createElement('div');
  el.className = 'reveal-trait';

  const labelEl = document.createElement('span');
  labelEl.className = 'reveal-trait-label';
  labelEl.textContent = label;
  el.appendChild(labelEl);

  const valueEl = document.createElement('span');
  valueEl.className = 'reveal-trait-value';
  if (display.icon) {
    const iconEl = document.createElement('span');
    iconEl.className = 'option-icon';
    iconEl.textContent = display.icon;
    iconEl.setAttribute('aria-hidden', 'true');
    valueEl.appendChild(iconEl);
  }
  const textEl = document.createElement('span');
  textEl.textContent = display.label;
  valueEl.appendChild(textEl);
  el.appendChild(valueEl);

  return el;
}

function renderRevealCard() {
  const wrap = document.createElement('div');
  wrap.className = 'reveal-card';

  const mascot = document.createElement('div');
  mascot.className = 'mascot';
  mascot.innerHTML = MASCOT_SVG;
  wrap.appendChild(mascot);

  const title = document.createElement('h2');
  title.textContent = t(UI.revealTitle);
  wrap.appendChild(title);

  const intro = document.createElement('p');
  intro.className = 'reveal-intro';
  intro.textContent = t(UI.revealIntro);
  wrap.appendChild(intro);

  const parasiteName = resolveParasiteName();
  const parasiteOpt = optionByValue(PARASITE_OPTIONS, answers.mainParasite);
  const parasiteIcon = (parasiteOpt && PARASITE_ICONS[parasiteOpt.value]) || '🪱';

  const header = document.createElement('div');
  header.className = 'reveal-header';
  const headerIcon = document.createElement('span');
  headerIcon.className = 'reveal-parasite-icon';
  headerIcon.textContent = parasiteIcon;
  headerIcon.setAttribute('aria-hidden', 'true');
  header.appendChild(headerIcon);
  const headerName = document.createElement('span');
  headerName.className = 'reveal-parasite-name';
  headerName.textContent = parasiteName;
  header.appendChild(headerName);
  wrap.appendChild(header);

  const traits = document.createElement('div');
  traits.className = 'reveal-traits';
  const formDisplay = resolveChoiceDisplay(FORM_OPTIONS, 'formAssoc', 'altForm', FORM_ICONS);
  const scentDisplay = resolveChoiceDisplay(SCENT_OPTIONS, 'scentAssoc', 'altScent', SCENT_ICONS);
  if (formDisplay) traits.appendChild(buildRevealTrait(t(UI.revealFormLabel), formDisplay));
  if (scentDisplay) traits.appendChild(buildRevealTrait(t(UI.revealScentLabel), scentDisplay));
  if (formDisplay || scentDisplay) wrap.appendChild(traits);

  const suggestion = answers.mainParasite && SUGGESTIONS[answers.mainParasite];
  const narrative = document.createElement('p');
  narrative.className = 'reveal-narrative';
  narrative.textContent = suggestion ? t(suggestion.text) : t(UI.revealFallbackText);
  wrap.appendChild(narrative);

  const quoteText = (answers.oneSentence || '').trim();
  if (quoteText) {
    const quoteLabel = document.createElement('div');
    quoteLabel.className = 'reveal-quote-label';
    quoteLabel.textContent = t(UI.revealQuoteLabel);
    wrap.appendChild(quoteLabel);
    const quote = document.createElement('blockquote');
    quote.className = 'reveal-quote';
    quote.textContent = `«${quoteText}»`;
    wrap.appendChild(quote);
  }

  return wrap;
}

function renderThankYou() {
  const wrap = document.createElement('div');
  wrap.className = 'screen intro-screen';

  const title = document.createElement('h1');
  title.textContent = t(UI.thankYouTitle);
  wrap.appendChild(title);

  wrap.appendChild(renderRevealCard());

  const p1 = document.createElement('p');
  p1.textContent = t(UI.thankYouBody);
  wrap.appendChild(p1);

  const actions = document.createElement('div');
  actions.className = 'thankyou-actions';

  const restart = document.createElement('button');
  restart.type = 'button';
  restart.className = 'btn btn-ghost';
  restart.textContent = t(UI.restartBtn);
  restart.addEventListener('click', resetAll);
  actions.appendChild(restart);

  wrap.appendChild(actions);

  const sendHint = document.createElement('p');
  sendHint.id = 'send-hint';
  sendHint.className = 'send-hint';
  wrap.appendChild(sendHint);

  const retrySlot = document.createElement('div');
  retrySlot.id = 'send-retry';
  retrySlot.className = 'thankyou-actions';
  wrap.appendChild(retrySlot);

  wrap.appendChild(renderMatrixSummary());
  return wrap;
}

// ---------- export ----------

function formatAnswerForExport(q) {
  if (q.kind === 'matrix') {
    return q.items.map((item) => {
      const opt = findByCode(PARASITE_OPTIONS, item.code);
      return {
        code: item.code,
        label: opt ? t(opt.label) : t(UI.otherOptionLabel),
        rating: answers.matrix?.[item.code] ?? null,
        note: item.other ? (answers.matrixOther || undefined) : undefined,
      };
    });
  }
  if (q.kind === 'text') {
    return answers[q.id] || null;
  }
  if (q.kind === 'suggestion' || (q.kind === 'choice' && !q.multiple)) {
    const value = answers[q.id];
    const opt = optionByValue(q.options, value);
    if (!opt) return null;
    return {
      value: opt.value,
      label: opt.value === 'other' ? t(UI.otherOptionLabel) : t(opt.label),
      code: opt.code,
      otherText: opt.value === 'other' ? (answers[q.id + '_other'] || null) : undefined,
    };
  }
  if (q.kind === 'choice' && q.multiple) {
    const values = answers[q.id] || [];
    return values.map((v) => {
      const opt = optionByValue(q.options, v);
      return {
        value: v,
        label: v === 'other' ? t(UI.otherOptionLabel) : (opt ? t(opt.label) : v),
        code: opt ? opt.code : undefined,
        otherText: v === 'other' ? (answers[q.id + '_other'] || null) : undefined,
      };
    });
  }
  return null;
}

// Renders one formatAnswerForExport() result (matrix array / text string / single or
// multiple choice object) as a compact human-readable line for the email body.
function formatAnswerAsText(q, answer) {
  if (answer == null || answer === '') return '';
  if (q.kind === 'matrix') {
    return answer
      .filter((item) => item.rating)
      .map((item) => `${item.label}: ${item.rating}${item.note ? ` (${item.note})` : ''}`)
      .join('; ');
  }
  if (q.kind === 'text') return String(answer);
  const formatOne = (a) => a.label + (a.otherText ? ` (${a.otherText})` : '');
  return Array.isArray(answer) ? answer.map(formatOne).join(', ') : formatOne(answer);
}

// The reveal card as plain text. The portrait is assembled from the answers at render
// time and never stored, so without this the email would carry the raw answers and none
// of the result the respondent actually saw.
function buildPortraitLines() {
  const lines = [`${t(UI.revealParasiteLabel)}: ${resolveParasiteName()}`];

  const formDisplay = resolveChoiceDisplay(FORM_OPTIONS, 'formAssoc', 'altForm', FORM_ICONS);
  const scentDisplay = resolveChoiceDisplay(SCENT_OPTIONS, 'scentAssoc', 'altScent', SCENT_ICONS);
  if (formDisplay) lines.push(`${t(UI.revealFormLabel)}: ${formDisplay.label}`);
  if (scentDisplay) lines.push(`${t(UI.revealScentLabel)}: ${scentDisplay.label}`);

  const suggestion = answers.mainParasite && SUGGESTIONS[answers.mainParasite];
  lines.push(`${t(UI.revealNarrativeLabel)}: ${suggestion ? t(suggestion.text) : t(UI.revealFallbackText)}`);

  const quote = (answers.oneSentence || '').trim();
  if (quote) lines.push(`${t(UI.revealQuoteLabel)}: «${quote}»`);

  return lines;
}

function buildEmailBody() {
  const lines = [t(UI.revealTitle), `(${currentLang.toUpperCase()})`, ''];
  lines.push(...buildPortraitLines());
  lines.push('', '——————————', t(UI.exportAnswersHeading), '');

  QUESTIONS.forEach((q) => {
    const text = formatAnswerAsText(q, formatAnswerForExport(q));
    if (!text) return;
    lines.push(t(q.text));
    // [Cond] The verdict on its own ("отчасти — я бы изменил(а) форму") judges a
    // combination that lives only in SUGGESTIONS, so the email has to carry it too.
    if (q.kind === 'suggestion') {
      const suggested = resolveSuggestedCombination();
      lines.push(`${t(UI.exportSuggestedLabel)} — ${t(UI.revealFormLabel)}: ${suggested.form} / ${t(UI.revealScentLabel)}: ${suggested.scent}`);
    }
    lines.push(text);
    lines.push('');
  });

  return lines.join('\n');
}

// Paints sendStatus onto the thank-you screen: the hint line, plus a retry button that
// exists only while the last automatic attempt is failed.
function paintSendStatus() {
  const hint = document.getElementById('send-hint');
  const retrySlot = document.getElementById('send-retry');
  if (!hint || !retrySlot) return;

  const HINTS = { idle: UI.sendHint, sending: UI.sendingHint, sent: UI.sendSuccess, error: UI.sendError };
  hint.textContent = t(HINTS[sendStatus]);
  hint.classList.toggle('send-error', sendStatus === 'error');

  retrySlot.innerHTML = '';
  if (sendStatus !== 'error') return;
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'btn btn-primary';
  retry.textContent = t(UI.retryBtn);
  retry.addEventListener('click', sendResults);
  retrySlot.appendChild(retry);
}

/** Attempts made automatically before the respondent is shown an error and a retry button. */
const SEND_ATTEMPTS = 3;
/** Grows with the attempt number: 1.5s before the second try, 3s before the third. */
const SEND_RETRY_DELAY_MS = 1500;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// One submission attempt. Throws on anything short of a confirmed success, so the retry
// loop treats a dead connection and a rejected submission the same way.
async function postResults() {
  // FormData keeps this a CORS "simple request" (no preflight OPTIONS round-trip) —
  // matches Web3Forms' own plain-HTML-form submission path rather than their JSON one.
  const formData = new FormData();
  formData.append('access_key', WEB3FORMS_ACCESS_KEY);
  formData.append('subject', t(UI.revealTitle));
  formData.append('from_name', 'Parasite questionnaire respondent');
  formData.append('message', buildEmailBody());
  if (answers.email) formData.append('email', answers.email);

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
    // Nobody presses a button any more — the send starts on its own the moment the
    // thank-you screen appears, so keepalive lets it finish even if the respondent
    // closes the tab a second later.
    keepalive: true,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Web3Forms error');
}

async function sendResults() {
  if (sendStatus === 'sending' || sendStatus === 'sent') return;

  sendStatus = 'sending';
  paintSendStatus();

  for (let attempt = 1; attempt <= SEND_ATTEMPTS; attempt++) {
    try {
      await postResults();
      sendStatus = 'sent';
      persist();
      paintSendStatus();
      return;
    } catch (e) {
      // Stay in 'sending' between tries: a failure the loop can still recover from is
      // not something to alarm the respondent with.
      if (attempt < SEND_ATTEMPTS) await wait(SEND_RETRY_DELAY_MS * attempt);
    }
  }

  sendStatus = 'error';
  paintSendStatus();
}

// ---------- boot ----------

restore();
render();
