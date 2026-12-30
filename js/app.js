(() => {
  'use strict';

  const STORAGE_KEY = 'simulador-cadeiras-ufc-v1';

  const DAYS = [
    { id: 'seg', label: 'Segunda', short: 'Seg' },
    { id: 'ter', label: 'Terça', short: 'Ter' },
    { id: 'qua', label: 'Quarta', short: 'Qua' },
    { id: 'qui', label: 'Quinta', short: 'Qui' },
    { id: 'sex', label: 'Sexta', short: 'Sex' }
  ];

  const SLOTS = [
    { id: '08-10', label: '08:00 – 10:00', short: '08h–10h', shift: 'Manhã' },
    { id: '10-12', label: '10:00 – 12:00', short: '10h–12h', shift: 'Manhã' },
    { id: '14-16', label: '14:00 – 16:00', short: '14h–16h', shift: 'Tarde', dividerBefore: 'Intervalo · 12:00 – 14:00' },
    { id: '16-18', label: '16:00 – 18:00', short: '16h–18h', shift: 'Tarde' },
    { id: '18-20', label: '18:00 – 20:00', short: '18h–20h', shift: 'Noite', dividerBefore: 'Turno da Noite' },
    { id: '20-22', label: '20:00 – 22:00', short: '20h–22h', shift: 'Noite' }
  ];

  const BLOCKS_4H = {
    '08-12': { label: '08:00 – 12:00', slots: ['08-10', '10-12'] },
    '14-18': { label: '14:00 – 18:00', slots: ['14-16', '16-18'] },
    '18-22': { label: '18:00 – 22:00', slots: ['18-20', '20-22'] }
  };

  const COLORS = ['blue', 'green', 'yellow', 'purple', 'coral', 'indigo'];

  const SAMPLE_COURSES = [
    {
      id: 'sample-1',
      name: 'Estruturas de Dados',
      code: 'CK0226 · T01',
      mode: 'two-days',
      color: 'blue',
      active: true,
      sessions: [
        { day: 'seg', slot: '08-10' },
        { day: 'qua', slot: '08-10' }
      ]
    },
    {
      id: 'sample-2',
      name: 'Cálculo Fundamental I',
      code: 'CB0534 · T02',
      mode: 'two-days',
      color: 'green',
      active: true,
      sessions: [
        { day: 'ter', slot: '10-12' },
        { day: 'qui', slot: '10-12' }
      ]
    },
    {
      id: 'sample-3',
      name: 'Laboratório de Programação',
      code: 'CK0211 · T01',
      mode: 'one-day',
      block: '14-18',
      color: 'purple',
      active: true,
      sessions: [
        { day: 'sex', slot: '14-16' },
        { day: 'sex', slot: '16-18' }
      ]
    },
    {
      id: 'sample-4',
      name: 'Banco de Dados',
      code: 'CK0117 · T01',
      mode: 'two-days',
      color: 'yellow',
      active: true,
      sessions: [
        { day: 'seg', slot: '08-10' },
        { day: 'qua', slot: '10-12' }
      ]
    }
  ];

  const state = {
    courses: [],
    editingId: null,
    mode: 'two-days',
    selectedTwoDays: ['seg', 'qua'],
    selectedSharedSlot: '08-10',
    differentSlots: false,
    selectedOneDay: 'sex',
    selectedBlock: '08-12',
    selectedColor: 'blue'
  };

  const els = {
    modal: document.getElementById('course-modal'),
    btnOpenModalNav: document.getElementById('btn-open-modal-nav'),
    btnOpenModalSidebar: document.getElementById('btn-open-modal-sidebar'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    form: document.getElementById('course-form'),
    formKicker: document.getElementById('form-kicker'),
    formTitle: document.getElementById('form-title'),
    courseId: document.getElementById('course-id'),
    courseName: document.getElementById('course-name'),
    courseCode: document.getElementById('course-code'),
    modeButtons: document.querySelectorAll('.toggle-btn[data-mode]'),
    panelTwoDays: document.getElementById('mode-two-days'),
    panelOneDay: document.getElementById('mode-one-day'),
    twoDaysSelector: document.getElementById('two-days-selector'),
    twoDaysHint: document.getElementById('two-days-hint'),
    sharedSlotGroup: document.getElementById('shared-slot-group'),
    sharedSlotSelector: document.getElementById('shared-slot-selector'),
    differentSlotsToggle: document.getElementById('different-slots-toggle'),
    individualSlotsGroup: document.getElementById('individual-slots-group'),
    labelSlotDay1: document.getElementById('label-slot-day-1'),
    labelSlotDay2: document.getElementById('label-slot-day-2'),
    slotDay1: document.getElementById('slot-day-1'),
    slotDay2: document.getElementById('slot-day-2'),
    oneDaySelector: document.getElementById('one-day-selector'),
    blockSlotSelector: document.getElementById('block-slot-selector'),
    colorSelector: document.getElementById('color-selector'),
    formPreviewAlert: document.getElementById('form-preview-alert'),
    formError: document.getElementById('form-error'),
    btnSubmitText: document.getElementById('btn-submit-text'),
    coursesList: document.getElementById('courses-list'),
    coursesCountPill: document.getElementById('courses-count-pill'),
    btnClearAll: document.getElementById('btn-clear-all'),
    scheduleBody: document.getElementById('schedule-body'),
    conflictBanner: document.getElementById('conflict-banner'),
    conflictBannerIcon: document.getElementById('conflict-banner-icon'),
    conflictBannerTitle: document.getElementById('conflict-banner-title'),
    conflictBannerDesc: document.getElementById('conflict-banner-desc'),
    conflictChips: document.getElementById('conflict-chips'),
    metricCourses: document.getElementById('metric-courses'),
    metricHours: document.getElementById('metric-hours'),
    metricStatusCard: document.getElementById('metric-status-card'),
    metricStatusText: document.getElementById('metric-status-text'),
    btnLoadSample: document.getElementById('btn-load-sample'),
    btnPrint: document.getElementById('btn-print'),
    toast: document.getElementById('toast-notice'),
    toastIcon: document.getElementById('toast-icon'),
    toastMessage: document.getElementById('toast-message'),
    toastProgressBar: document.getElementById('toast-progress-bar')
  };

  let toastTimer = null;

  function showToast(message, variant = 'default', duration = 3800) {
    const icons = {
      ok: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
      conflict: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      default: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
    };

    els.toast.classList.remove('toast-default', 'toast-ok', 'toast-conflict', 'is-animating');
    els.toast.classList.add(`toast-${variant}`);
    els.toastIcon.innerHTML = icons[variant] || icons.default;
    els.toastMessage.textContent = message;
    els.toastProgressBar.style.animationDuration = `${duration}ms`;

    void els.toastProgressBar.offsetWidth;
    els.toast.classList.add('is-visible', 'is-animating');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('is-visible', 'is-animating');
    }, duration);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function dayInfo(dayId) {
    return DAYS.find((d) => d.id === dayId) || { id: dayId, label: dayId, short: dayId };
  }

  function slotInfo(slotId) {
    return SLOTS.find((s) => s.id === slotId) || { id: slotId, label: slotId, short: slotId };
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.courses = parsed;
        }
      }
    } catch (_) {
      state.courses = [];
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.courses));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function nextColor() {
    return COLORS[state.courses.length % COLORS.length];
  }

  function openModal() {
    els.modal.classList.remove('is-hidden');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      els.courseName.focus();
    });
  }

  function closeModal() {
    els.modal.classList.add('is-hidden');
    document.body.classList.remove('modal-open');
    setFormError('');
  }

  function openNewCourseModal() {
    resetForm(false);
    openModal();
  }

  function buildFormSessions() {
    if (state.mode === 'one-day') {
      const block = BLOCKS_4H[state.selectedBlock];
      if (!state.selectedOneDay || !block) return [];
      return block.slots.map((slot) => ({ day: state.selectedOneDay, slot }));
    }

    if (state.selectedTwoDays.length !== 2) return [];
    const sortedDays = [...state.selectedTwoDays].sort(
      (a, b) => DAYS.findIndex((d) => d.id === a) - DAYS.findIndex((d) => d.id === b)
    );

    if (state.differentSlots) {
      return [
        { day: sortedDays[0], slot: els.slotDay1.value },
        { day: sortedDays[1], slot: els.slotDay2.value }
      ];
    }

    return sortedDays.map((day) => ({ day, slot: state.selectedSharedSlot }));
  }

  function computeGridMap(courses = state.courses, excludeId = null) {
    const map = new Map();
    for (const course of courses) {
      if (!course.active || course.id === excludeId) continue;
      for (const session of course.sessions) {
        const key = `${session.day}|${session.slot}`;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(course);
      }
    }
    return map;
  }

  function computeConflicts(gridMap) {
    const conflicts = [];
    const conflictingCourseIds = new Set();

    for (const day of DAYS) {
      for (const slot of SLOTS) {
        const key = `${day.id}|${slot.id}`;
        const items = gridMap.get(key) || [];
        if (items.length > 1) {
          conflicts.push({ key, day, slot, courses: items });
          items.forEach((c) => conflictingCourseIds.add(c.id));
        }
      }
    }

    return { conflicts, conflictingCourseIds };
  }

  function formatCourseSchedule(course) {
    if (course.mode === 'one-day') {
      const day = dayInfo(course.sessions[0]?.day);
      const block = BLOCKS_4H[course.block];
      const range = block ? block.label : '4h seguidas';
      return `${day.short} · ${range} (4h)`;
    }

    if (course.sessions.length === 2) {
      const [s1, s2] = course.sessions;
      const d1 = dayInfo(s1.day).short;
      const d2 = dayInfo(s2.day).short;
      if (s1.slot === s2.slot) {
        return `${d1} e ${d2} · ${slotInfo(s1.slot).short}`;
      }
      return `${d1} ${slotInfo(s1.slot).short} · ${d2} ${slotInfo(s2.slot).short}`;
    }

    return course.sessions.map((s) => `${dayInfo(s.day).short} ${slotInfo(s.slot).short}`).join(' · ');
  }

  function updateFormUI() {
    els.modeButtons.forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    els.panelTwoDays.classList.toggle('is-hidden', state.mode !== 'two-days');
    els.panelOneDay.classList.toggle('is-hidden', state.mode !== 'one-day');

    const sortedTwo = [...state.selectedTwoDays].sort(
      (a, b) => DAYS.findIndex((d) => d.id === a) - DAYS.findIndex((d) => d.id === b)
    );

    els.twoDaysSelector.querySelectorAll('.pill-choice').forEach((btn) => {
      btn.classList.toggle('is-selected', state.selectedTwoDays.includes(btn.dataset.day));
    });

    if (sortedTwo.length === 2) {
      els.twoDaysHint.textContent = `${dayInfo(sortedTwo[0]).short} e ${dayInfo(sortedTwo[1]).short}`;
      els.labelSlotDay1.textContent = `Horário · ${dayInfo(sortedTwo[0]).label}`;
      els.labelSlotDay2.textContent = `Horário · ${dayInfo(sortedTwo[1]).label}`;
    } else if (sortedTwo.length === 1) {
      els.twoDaysHint.textContent = `${dayInfo(sortedTwo[0]).short} + escolha mais 1`;
    } else {
      els.twoDaysHint.textContent = 'Selecione 2 dias';
    }

    els.sharedSlotSelector.querySelectorAll('.pill-choice').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.slot === state.selectedSharedSlot);
    });

    els.differentSlotsToggle.checked = state.differentSlots;
    els.sharedSlotGroup.classList.toggle('is-hidden', state.differentSlots);
    els.individualSlotsGroup.classList.toggle('is-hidden', !state.differentSlots);

    els.oneDaySelector.querySelectorAll('.pill-choice').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.day === state.selectedOneDay);
    });

    els.blockSlotSelector.querySelectorAll('.pill-choice').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.block === state.selectedBlock);
    });

    els.colorSelector.querySelectorAll('.color-swatch').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.color === state.selectedColor);
    });

    updateFormConflictPreview();
  }

  function updateFormConflictPreview() {
    const sessions = buildFormSessions();
    if (!sessions.length) {
      els.formPreviewAlert.classList.add('is-hidden');
      return;
    }

    const gridMap = computeGridMap(state.courses, state.editingId);
    const hits = [];

    for (const session of sessions) {
      const key = `${session.day}|${session.slot}`;
      const existing = gridMap.get(key) || [];
      if (existing.length > 0) {
        const names = existing.map((c) => c.name).join(', ');
        hits.push(`${dayInfo(session.day).short} ${slotInfo(session.slot).short} (${names})`);
      }
    }

    if (hits.length > 0) {
      els.formPreviewAlert.innerHTML = `<strong>Atenção:</strong> conflita com ${escapeHtml(hits.join(' · '))}. Você ainda pode adicionar para simular.`;
      els.formPreviewAlert.classList.remove('is-hidden');
    } else {
      els.formPreviewAlert.classList.add('is-hidden');
    }
  }

  function setFormError(message) {
    if (!message) {
      els.formError.classList.add('is-hidden');
      els.formError.textContent = '';
      return;
    }
    els.formError.textContent = message;
    els.formError.classList.remove('is-hidden');
  }

  function resetForm(keepScheduleSelection = false) {
    state.editingId = null;
    els.courseId.value = '';
    els.courseName.value = '';
    els.courseCode.value = '';
    els.formKicker.textContent = 'Nova disciplina';
    els.formTitle.textContent = 'Adicionar cadeira';
    els.btnSubmitText.textContent = 'Adicionar à grade';
    state.selectedColor = nextColor();

    if (!keepScheduleSelection) {
      state.mode = 'two-days';
      state.differentSlots = false;
    }

    setFormError('');
    updateFormUI();
  }

  function startEditCourse(id) {
    const course = state.courses.find((c) => c.id === id);
    if (!course) return;

    state.editingId = course.id;
    els.courseId.value = course.id;
    els.courseName.value = course.name;
    els.courseCode.value = course.code || '';
    state.mode = course.mode;
    state.selectedColor = course.color || 'blue';

    if (course.mode === 'one-day') {
      state.selectedOneDay = course.sessions[0]?.day || 'seg';
      state.selectedBlock = course.block || '08-12';
    } else {
      const days = course.sessions.map((s) => s.day);
      state.selectedTwoDays = days.length === 2 ? days : ['seg', 'qua'];
      const sameSlot = course.sessions.length === 2 && course.sessions[0].slot === course.sessions[1].slot;
      state.differentSlots = !sameSlot;
      if (sameSlot) {
        state.selectedSharedSlot = course.sessions[0].slot;
      } else if (course.sessions.length === 2) {
        els.slotDay1.value = course.sessions[0].slot;
        els.slotDay2.value = course.sessions[1].slot;
      }
    }

    els.formKicker.textContent = 'Editando disciplina';
    els.formTitle.textContent = 'Editar cadeira';
    els.btnSubmitText.textContent = 'Salvar alterações';
    setFormError('');
    updateFormUI();
    openModal();
  }

  function prefillFromEmptyCell(dayId, slotId) {
    resetForm(true);
    state.mode = 'two-days';
    state.differentSlots = false;
    state.selectedSharedSlot = slotId;

    const pairMap = {
      seg: ['seg', 'qua'],
      ter: ['ter', 'qui'],
      qua: ['seg', 'qua'],
      qui: ['ter', 'qui'],
      sex: ['qua', 'sex']
    };
    state.selectedTwoDays = pairMap[dayId] || [dayId, 'qua'];

    updateFormUI();
    openModal();
  }

  function renderMetrics(activeCourses, conflicts) {
    const totalHours = activeCourses.reduce((sum, c) => sum + c.sessions.length * 2, 0);
    const totalCredits = totalHours;

    els.metricCourses.textContent = String(activeCourses.length);
    els.metricHours.innerHTML = `${totalHours}h <span class="metric-sub">· ${totalCredits} créd.</span>`;

    if (conflicts.length > 0) {
      els.metricStatusCard.classList.remove('is-ok');
      els.metricStatusCard.classList.add('is-conflict');
      els.metricStatusText.textContent =
        conflicts.length === 1 ? '1 conflito' : `${conflicts.length} conflitos`;
    } else {
      els.metricStatusCard.classList.remove('is-conflict');
      els.metricStatusCard.classList.add('is-ok');
      els.metricStatusText.textContent = 'Sem conflitos';
    }
  }

  function renderConflictBanner(activeCourses, conflicts) {
    if (conflicts.length === 0) {
      els.conflictBanner.classList.add('is-hidden');
      els.conflictChips.classList.add('is-hidden');
      els.conflictChips.innerHTML = '';
      return;
    }

    els.conflictBanner.classList.remove('is-hidden');
    els.conflictBannerIcon.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>`;
    els.conflictBannerTitle.textContent =
      conflicts.length === 1
        ? '1 conflito de horário encontrado'
        : `${conflicts.length} conflitos de horário encontrados`;
    els.conflictBannerDesc.textContent =
      'Clique em um conflito abaixo para localizar na grade, ou desmarque uma das cadeiras na lateral.';

    els.conflictChips.innerHTML = conflicts
      .map((c) => {
        const names = c.courses.map((item) => item.name).join(' × ');
        return `
          <button type="button" class="conflict-chip" data-focus-cell="${c.key}">
            <strong>${c.day.short} · ${c.slot.short}</strong>
            <span>${escapeHtml(names)}</span>
          </button>`;
      })
      .join('');
    els.conflictChips.classList.remove('is-hidden');
  }

  function renderCoursesList(conflictingCourseIds) {
    els.coursesCountPill.textContent = String(state.courses.length);
    els.btnClearAll.classList.toggle('is-hidden', state.courses.length === 0);

    if (state.courses.length === 0) {
      els.coursesList.innerHTML = `
        <div class="empty-courses">
          <p>Nenhuma cadeira cadastrada ainda.</p>
          <button type="button" class="btn-outline btn-sm" id="btn-empty-sample">Carregar exemplo</button>
        </div>`;
      const sampleBtn = document.getElementById('btn-empty-sample');
      if (sampleBtn) {
        sampleBtn.addEventListener('click', loadSampleCourses);
      }
      return;
    }

    els.coursesList.innerHTML = state.courses
      .map((course) => {
        const hasConflict = course.active && conflictingCourseIds.has(course.id);
        const scheduleText = formatCourseSchedule(course);
        const codePart = course.code ? `${escapeHtml(course.code)} · ` : '';

        return `
          <div class="course-item ${course.active ? '' : 'is-inactive'} ${hasConflict ? 'has-conflict' : ''}">
            <div class="course-item-left">
              <input
                type="checkbox"
                class="course-toggle"
                data-toggle-id="${course.id}"
                ${course.active ? 'checked' : ''}
                aria-label="Ativar ou ocultar ${escapeHtml(course.name)}"
              />
              <div class="course-item-info">
                <div class="course-item-title-row">
                  <span class="course-dot dot-${course.color || 'blue'}" aria-hidden="true"></span>
                  <span class="course-item-name">${escapeHtml(course.name)}</span>
                </div>
                <div class="course-item-meta">${codePart}${escapeHtml(scheduleText)}</div>
                ${hasConflict ? '<div class="course-item-badges"><span class="tag-pill tag-coral">Conflito</span></div>' : ''}
              </div>
            </div>
            <div class="course-item-actions">
              <button type="button" class="icon-btn" data-edit-id="${course.id}" title="Editar cadeira" aria-label="Editar ${escapeHtml(course.name)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </button>
              <button type="button" class="icon-btn btn-danger" data-delete-id="${course.id}" title="Remover cadeira" aria-label="Remover ${escapeHtml(course.name)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/>
                  <path d="M14 11v6"/>
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                </svg>
              </button>
            </div>
          </div>`;
      })
      .join('');
  }

  function renderScheduleGrid(gridMap) {
    const rows = [];

    for (const slot of SLOTS) {
      if (slot.dividerBefore) {
        rows.push(`
          <tr class="divider-row">
            <td colspan="6">${slot.dividerBefore}</td>
          </tr>`);
      }

      const cells = DAYS.map((day) => {
        const key = `${day.id}|${slot.id}`;
        const items = gridMap.get(key) || [];

        if (items.length === 0) {
          return `
            <td class="slot-cell is-empty" data-cell-key="${key}">
              <button type="button" class="empty-cell-btn" data-empty-day="${day.id}" data-empty-slot="${slot.id}" aria-label="Adicionar cadeira em ${day.label} ${slot.label}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </td>`;
        }

        const isConflict = items.length > 1;
        const blocksHtml = items
          .map((course) => {
            const subParts = [];
            if (course.code) subParts.push(course.code);
            subParts.push(course.mode === 'one-day' ? '4h seguidas' : '2h');
            return `
              <button type="button" class="course-block block-${course.color || 'blue'}" data-edit-id="${course.id}" title="Clique para editar ${escapeHtml(course.name)}">
                <span class="course-block-name">${escapeHtml(course.name)}</span>
                <span class="course-block-sub">${escapeHtml(subParts.join(' · '))}</span>
              </button>`;
          })
          .join('');

        return `
          <td class="slot-cell ${isConflict ? 'is-conflict' : ''}" data-cell-key="${key}">
            <div class="cell-stack">
              ${isConflict ? `<span class="conflict-cell-badge">⚠ Conflito (${items.length})</span>` : ''}
              ${blocksHtml}
            </div>
          </td>`;
      }).join('');

      rows.push(`
        <tr>
          <td class="time-cell">
            <span class="time-range">${slot.label}</span>
            <span class="time-shift">${slot.shift}</span>
          </td>
          ${cells}
        </tr>`);
    }

    els.scheduleBody.innerHTML = rows.join('');
  }

  function renderAll() {
    const activeCourses = state.courses.filter((c) => c.active);
    const gridMap = computeGridMap(state.courses);
    const { conflicts, conflictingCourseIds } = computeConflicts(gridMap);

    renderMetrics(activeCourses, conflicts);
    renderConflictBanner(activeCourses, conflicts);
    renderCoursesList(conflictingCourseIds);
    renderScheduleGrid(gridMap);
    updateFormConflictPreview();

    return { activeCourses, conflicts };
  }

  function showScheduleStatusToast(actionLabel, conflicts) {
    if (conflicts.length === 0) {
      showToast(`${actionLabel} · Nenhum conflito de horário`, 'ok', 4000);
    } else {
      const suffix =
        conflicts.length === 1
          ? '1 conflito detectado na grade'
          : `${conflicts.length} conflitos detectados na grade`;
      showToast(`${actionLabel} · ${suffix}`, 'conflict', 4600);
    }
  }

  function loadSampleCourses() {
    state.courses = SAMPLE_COURSES.map((c) => ({
      ...c,
      sessions: c.sessions.map((s) => ({ ...s }))
    }));
    saveStorage();
    resetForm();
    const { conflicts } = renderAll();
    showScheduleStatusToast('Exemplo carregado', conflicts);
  }

  function bindEvents() {
    els.btnOpenModalNav.addEventListener('click', openNewCourseModal);
    els.btnOpenModalSidebar.addEventListener('click', openNewCourseModal);
    els.btnCloseModal.addEventListener('click', closeModal);
    els.btnCancelModal.addEventListener('click', closeModal);

    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('is-hidden')) {
        closeModal();
      }
    });

    els.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        setFormError('');
        updateFormUI();
      });
    });

    els.twoDaysSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-choice');
      if (!btn) return;
      const day = btn.dataset.day;
      if (state.selectedTwoDays.includes(day)) {
        if (state.selectedTwoDays.length > 1) {
          state.selectedTwoDays = state.selectedTwoDays.filter((d) => d !== day);
        }
      } else if (state.selectedTwoDays.length < 2) {
        state.selectedTwoDays = [...state.selectedTwoDays, day];
      } else {
        state.selectedTwoDays = [state.selectedTwoDays[1], day];
      }
      setFormError('');
      updateFormUI();
    });

    els.sharedSlotSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-choice');
      if (!btn) return;
      state.selectedSharedSlot = btn.dataset.slot;
      updateFormUI();
    });

    els.differentSlotsToggle.addEventListener('change', () => {
      state.differentSlots = els.differentSlotsToggle.checked;
      if (state.differentSlots) {
        els.slotDay1.value = state.selectedSharedSlot;
        els.slotDay2.value = state.selectedSharedSlot;
      }
      updateFormUI();
    });

    els.slotDay1.addEventListener('change', updateFormConflictPreview);
    els.slotDay2.addEventListener('change', updateFormConflictPreview);

    els.oneDaySelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-choice');
      if (!btn) return;
      state.selectedOneDay = btn.dataset.day;
      setFormError('');
      updateFormUI();
    });

    els.blockSlotSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-choice');
      if (!btn) return;
      state.selectedBlock = btn.dataset.block;
      updateFormUI();
    });

    els.colorSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-swatch');
      if (!btn) return;
      state.selectedColor = btn.dataset.color;
      updateFormUI();
    });

    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.courseName.value.trim();
      const code = els.courseCode.value.trim();

      if (!name) {
        setFormError('Informe o nome da cadeira.');
        els.courseName.focus();
        return;
      }

      if (state.mode === 'two-days' && state.selectedTwoDays.length !== 2) {
        setFormError('Selecione exatamente 2 dias da semana.');
        return;
      }

      const sessions = buildFormSessions();
      if (!sessions.length) {
        setFormError('Selecione os horários da cadeira.');
        return;
      }

      if (state.editingId) {
        const idx = state.courses.findIndex((c) => c.id === state.editingId);
        if (idx !== -1) {
          state.courses[idx] = {
            ...state.courses[idx],
            name,
            code,
            mode: state.mode,
            block: state.mode === 'one-day' ? state.selectedBlock : undefined,
            color: state.selectedColor,
            sessions
          };
        }
        saveStorage();
        closeModal();
        resetForm(true);
        const { conflicts } = renderAll();
        showScheduleStatusToast(`"${name}" atualizada`, conflicts);
      } else {
        const newCourse = {
          id: `course-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name,
          code,
          mode: state.mode,
          block: state.mode === 'one-day' ? state.selectedBlock : undefined,
          color: state.selectedColor,
          active: true,
          sessions
        };
        state.courses.push(newCourse);
        saveStorage();
        closeModal();
        resetForm(true);
        const { conflicts } = renderAll();
        showScheduleStatusToast(`"${name}" adicionada`, conflicts);
      }
    });

    els.coursesList.addEventListener('change', (e) => {
      const checkbox = e.target.closest('.course-toggle');
      if (!checkbox) return;
      const id = checkbox.dataset.toggleId;
      const course = state.courses.find((c) => c.id === id);
      if (course) {
        course.active = checkbox.checked;
        saveStorage();
        const { conflicts } = renderAll();
        showScheduleStatusToast(
          course.active ? `"${course.name}" ativada` : `"${course.name}" ocultada`,
          conflicts
        );
      }
    });

    els.coursesList.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) {
        startEditCourse(editBtn.dataset.editId);
        return;
      }

      const deleteBtn = e.target.closest('[data-delete-id]');
      if (deleteBtn) {
        const id = deleteBtn.dataset.deleteId;
        const target = state.courses.find((c) => c.id === id);
        state.courses = state.courses.filter((c) => c.id !== id);
        if (state.editingId === id) resetForm();
        saveStorage();
        renderAll();
        if (target) showToast(`"${target.name}" removida`);
      }
    });

    els.scheduleBody.addEventListener('click', (e) => {
      const emptyBtn = e.target.closest('[data-empty-day]');
      if (emptyBtn) {
        prefillFromEmptyCell(emptyBtn.dataset.emptyDay, emptyBtn.dataset.emptySlot);
        return;
      }

      const blockBtn = e.target.closest('[data-edit-id]');
      if (blockBtn) {
        startEditCourse(blockBtn.dataset.editId);
      }
    });

    els.conflictChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-focus-cell]');
      if (!chip) return;
      const cell = els.scheduleBody.querySelector(`[data-cell-key="${chip.dataset.focusCell}"]`);
      if (cell) {
        cell.scrollIntoView({ behavior: 'smooth', block: 'center' });
        cell.classList.remove('is-highlighted');
        void cell.offsetWidth;
        cell.classList.add('is-highlighted');
      }
    });

    els.btnClearAll.addEventListener('click', () => {
      if (state.courses.length === 0) return;
      state.courses = [];
      saveStorage();
      resetForm();
      renderAll();
      showToast('Grade limpa');
    });

    els.btnLoadSample.addEventListener('click', loadSampleCourses);
    els.btnPrint.addEventListener('click', () => window.print());
  }

  function applyPreviewModeIfRequested() {
    const mode = new URLSearchParams(window.location.search).get('preview');
    if (!mode) return false;

    state.courses = SAMPLE_COURSES.map((c) => ({
      ...c,
      sessions: c.sessions.map((s) => ({ ...s }))
    }));

    if (mode === 'conflict') {
      const { conflicts } = renderAll();
      showScheduleStatusToast('Exemplo carregado', conflicts);
      return true;
    }

    if (mode === 'modal') {
      renderAll();
      openNewCourseModal();
      els.courseName.value = 'Sistemas Operacionais';
      els.courseCode.value = 'CK0235 · T01';
      state.mode = 'one-day';
      state.selectedOneDay = 'ter';
      state.selectedBlock = '18-22';
      state.selectedColor = 'coral';
      updateFormUI();
      return true;
    }

    if (mode === 'clean') {
      state.courses[3].active = false;
      state.courses.push({
        id: 'sample-5',
        name: 'Sistemas Operacionais',
        code: 'CK0235 · T01',
        mode: 'one-day',
        block: '18-22',
        color: 'coral',
        active: true,
        sessions: [
          { day: 'ter', slot: '18-20' },
          { day: 'ter', slot: '20-22' }
        ]
      });
      const { conflicts } = renderAll();
      showScheduleStatusToast('"Banco de Dados" ocultada', conflicts);
      return true;
    }

    return false;
  }

  function init() {
    loadStorage();
    state.selectedColor = nextColor();
    bindEvents();
    updateFormUI();
    if (!applyPreviewModeIfRequested()) {
      renderAll();
    }
  }

  init();
})();
