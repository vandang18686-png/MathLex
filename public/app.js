(() => {
  const entries = window.MATH_TERMS;
  const byId = (id) => document.getElementById(id);
  const cards = byId('cards');
  const lessonFilter = byId('lesson');
  const search = byId('query');
  const savedButton = byId('saved');
  const gradeButtons = [...document.querySelectorAll('[data-grade]')];
  const player = byId('player');
  const audioStatus = byId('audio-status');
  const voice = byId('voice');
  const limitStep = 18;
  const saved = loadSaved();
  const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
  const lessonKey = (entry) => `${entry.grade}-${entry.lesson}`;
  const lessons = [...new Map(entries.map((entry) => [lessonKey(entry), entry])).values()];
  const lookup = new Map(entries.map((entry) => [entry.id, entry]));
  const state = { grade: '', lesson: '', savedOnly: false, limit: limitStep };
  try {
    voice.value = localStorage.getItem('mathlex-voice') === 'uk' ? 'uk' : 'us';
  } catch {
    voice.value = 'us';
  }
  let active = null;
  let feedbackTimer;

  function loadSaved() {
    try {
      const values = JSON.parse(localStorage.getItem('mathlex-saved') || '[]');
      return new Set(Array.isArray(values) ? values : []);
    } catch {
      return new Set();
    }
  }

  function storeSaved() {
    try { localStorage.setItem('mathlex-saved', JSON.stringify([...saved])); }
    catch { /* Keep the current session usable if storage is unavailable. */ }
  }

  function normal(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/[-–—]/g, ' ').trim();
  }

  function escape(value) {
    return value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function icon(name) {
    return `<svg class="icon" aria-hidden="true"><use href="#${name}-icon"></use></svg>`;
  }

  function audioTitle(field) {
    const accent = voice.value === 'uk' ? 'Anh–Anh' : 'Anh–Mỹ';
    return `${field === 'term' ? 'Nghe thuật ngữ' : 'Nghe ví dụ'} · ${accent}`;
  }

  function audioButton(entry, field) {
    const key = `${entry.id}-${field}`;
    const isPlaying = active === key;
    const label = `${isPlaying ? 'Dừng phát' : 'Nghe'} ${field === 'term' ? 'thuật ngữ' : 'ví dụ của'} ${entry.term}`;
    return `<button type="button" class="audio-button" data-audio="${field}" data-id="${entry.id}" aria-label="${escape(label)}" aria-pressed="${isPlaying}" title="${audioTitle(field)}">${icon(isPlaying ? 'pause' : 'speaker')}</button>`;
  }

  function card(entry) {
    const isSaved = saved.has(entry.id);
    const context = `Bài ${entry.lesson} · ${entry.lessonTitle}`;
    return `<article class="card" data-entry="${entry.id}" aria-labelledby="term-${entry.id}">
      <div class="card-meta">
        <div class="card-context"><span class="grade">Lớp ${entry.grade}</span><span class="lesson-name" title="${escape(context)}">${escape(context)}</span></div>
        <button type="button" class="icon-button save-term" data-save="${entry.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Bỏ lưu' : 'Lưu'} ${escape(entry.term)}" title="${isSaved ? 'Bỏ lưu' : 'Lưu thuật ngữ'}">${icon('bookmark')}</button>
      </div>
      <div class="term-line"><h3 id="term-${entry.id}" lang="en">${escape(entry.term)}</h3>${audioButton(entry,'term')}</div>
      <p class="meaning">${escape(entry.vi)}</p>
      <dl class="phonetics">
        <div><dt aria-label="Phiên âm Anh–Mỹ">US</dt><dd class="ipa">${escape(entry.us)}</dd></div>
        <div><dt aria-label="Phiên âm Anh–Anh">UK</dt><dd class="ipa">${escape(entry.uk)}</dd></div>
      </dl>
      <div class="example"><div><p class="example-label">Ví dụ</p><p class="example-text" lang="en">${escape(entry.example)}</p></div>${audioButton(entry,'example')}</div>
    </article>`;
  }

  function populateLessons() {
    lessonFilter.replaceChildren(new Option('Tất cả bài học', ''));
    for (const entry of lessons) {
      if (state.grade && String(entry.grade) !== state.grade) continue;
      const prefix = state.grade ? '' : `Lớp ${entry.grade} · `;
      lessonFilter.add(new Option(`${prefix}Bài ${entry.lesson} · ${entry.lessonTitle}`, lessonKey(entry)));
    }
    lessonFilter.value = state.lesson;
  }

  function updateSavedCount() {
    const count = byId('saved-count');
    count.textContent = String(saved.size);
    count.hidden = saved.size === 0;
  }

  function render() {
    const query = normal(search.value).split(/\s+/).filter(Boolean);
    let results = entries.filter((entry) =>
      (!state.grade || String(entry.grade) === state.grade) &&
      (!state.lesson || lessonKey(entry) === state.lesson) &&
      (!state.savedOnly || saved.has(entry.id)) &&
      query.every((word) => normal(`${entry.term} ${entry.vi} ${entry.lessonTitle}`).includes(word))
    );
    if (byId('order').value === 'az') results = results.toSorted((a,b) => collator.compare(a.term,b.term));
    const shown = results.slice(0,state.limit);
    byId('glossary-title').textContent = state.savedOnly ? 'Thuật ngữ đã lưu' : 'Bảng thuật ngữ';
    byId('result-count').textContent = results.length > shown.length ?
      `Hiển thị ${shown.length} / ${results.length} mục` : `${results.length} mục thuật ngữ`;
    cards.innerHTML = shown.map(card).join('');
    byId('empty').hidden = results.length > 0;
    byId('more-wrap').hidden = results.length <= shown.length;
    byId('empty-title').textContent = state.savedOnly && saved.size === 0 ? 'Chưa có thuật ngữ đã lưu' : 'Không tìm thấy thuật ngữ';
    byId('empty-details').textContent = state.savedOnly && saved.size === 0 ?
      'Chọn biểu tượng đánh dấu trên một thẻ để lưu.' : 'Thử từ khóa khác hoặc chọn lại khối lớp và bài học.';
    savedButton.setAttribute('aria-pressed', String(state.savedOnly));
    gradeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.grade === state.grade)));
    updateSavedCount();
  }

  function showFeedback(message) {
    clearTimeout(feedbackTimer);
    audioStatus.textContent = message;
    audioStatus.hidden = false;
    feedbackTimer = setTimeout(() => { audioStatus.hidden = true; }, 4500);
  }

  function updateAudioButtons() {
    for (const button of cards.querySelectorAll('[data-audio]')) {
      const entry = lookup.get(button.dataset.id);
      const field = button.dataset.audio;
      const playing = active === `${entry.id}-${field}`;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${playing ? 'Dừng phát' : 'Nghe'} ${field === 'term' ? 'thuật ngữ' : 'ví dụ của'} ${entry.term}`);
      button.title = audioTitle(field);
      button.innerHTML = icon(playing ? 'pause' : 'speaker');
    }
  }

  function audioDone() {
    active = null;
    updateAudioButtons();
  }

  function play(entry, field) {
    const key = `${entry.id}-${field}`;
    if (key === active) {
      player.pause();
      audioDone();
      return;
    }
    player.pause();
    active = key;
    const track = field === 'term' ? entry.termAudio : entry.exampleAudio;
    player.src = `audio-v2/${voice.value}/${track.slice(track.lastIndexOf('/')+1)}`;
    updateAudioButtons();
    player.play().catch((error) => {
      if (active !== key || error.name === 'AbortError') return;
      audioDone();
      showFeedback('Âm thanh chưa tải được. Hãy thử phát lại.');
    });
  }

  cards.addEventListener('click', (event) => {
    const audio = event.target.closest('[data-audio]');
    if (audio) {
      play(lookup.get(audio.dataset.id), audio.dataset.audio);
      return;
    }
    const button = event.target.closest('[data-save]');
    if (!button) return;
    const id = button.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    storeSaved();
    if (state.savedOnly) {
      render();
      (cards.querySelector('.save-term') || byId('reset')).focus();
    } else {
      button.setAttribute('aria-pressed', String(saved.has(id)));
      button.setAttribute('aria-label', `${saved.has(id) ? 'Bỏ lưu' : 'Lưu'} ${lookup.get(id).term}`);
      button.title = saved.has(id) ? 'Bỏ lưu' : 'Lưu thuật ngữ';
      updateSavedCount();
    }
  });

  function resetLimit() {
    state.limit = limitStep;
    render();
  }

  for (const button of gradeButtons) {
    button.addEventListener('click', () => {
      state.grade = button.dataset.grade;
      state.lesson = '';
      populateLessons();
      resetLimit();
    });
  }
  lessonFilter.addEventListener('change', () => {
    state.lesson = lessonFilter.value;
    resetLimit();
  });
  byId('order').addEventListener('change', resetLimit);
  search.addEventListener('input', resetLimit);
  byId('search-form').addEventListener('submit', (event) => event.preventDefault());
  savedButton.addEventListener('click', () => {
    state.savedOnly = !state.savedOnly;
    if (state.savedOnly) {
      state.grade = '';
      state.lesson = '';
      search.value = '';
      populateLessons();
    }
    resetLimit();
    byId('glossary-title').focus();
  });
  byId('more').addEventListener('click', () => {
    const previouslyShown = cards.children.length;
    state.limit += limitStep;
    render();
    cards.children[previouslyShown]?.querySelector('[data-audio]').focus();
  });
  byId('reset').addEventListener('click', () => {
    search.value = '';
    state.grade = '';
    state.lesson = '';
    state.savedOnly = false;
    populateLessons();
    resetLimit();
    search.focus();
  });
  byId('help').addEventListener('click', () => byId('guide').showModal());
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !byId('guide').open && !['INPUT','SELECT','TEXTAREA'].includes(event.target.tagName) &&
        !event.target.isContentEditable) {
      event.preventDefault();
      search.focus();
    }
  });
  voice.addEventListener('change', () => {
    player.pause();
    audioDone();
    try { localStorage.setItem('mathlex-voice', voice.value); }
    catch { /* Preference lasts for the current page when storage is unavailable. */ }
  });
  player.addEventListener('ended', audioDone);
  byId('total-count').textContent = String(entries.length);
  byId('lesson-count').textContent = String(lessons.length);
  populateLessons();
  render();
})();
