(() => {
  const entries = window.MATH_TERMS;
  const byId = (id) => document.getElementById(id);
  const cards = byId('cards');
  const lessonFilter = byId('lesson');
  const search = byId('query');
  const gradeButtons = [...document.querySelectorAll('[data-grade]')];
  const player = mathSound.player();
  const audioStatus = byId('audio-status');
  const voice = byId('voice');
  const studyVoice = byId('study-voice');
  const limitStep = 18;
  const saved = loadSaved();
  let savedOnly = false;
  const savedLink = byId('saved-link');
  function showSavedState() {
    byId('saved-count').textContent = saved.size;
    savedLink.setAttribute('aria-pressed', String(savedOnly));
    byId('glossary-title').textContent = savedOnly ? 'Thuật ngữ đã lưu' : 'Khám phá thuật ngữ';
  }
  savedLink.onclick = () => {
    savedOnly = !savedOnly || byId('glossary').hidden;
    if (byId('glossary').hidden) location.hash = 'glossary';
    search.value = state.grade = state.lesson = '';
    populateLessons();
    resetLimit();
  };
  byId('glossary-link').addEventListener('click', () => { savedOnly=false; resetLimit(); });
  const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
  const lessonKey = (entry) => `${entry.grade}-${entry.lesson}`;
  const lessons = [...new Map(entries.map((entry) => [lessonKey(entry), entry])).values()];
  const lookup = new Map(entries.map((entry) => [entry.id, entry]));
  const state = { grade: '', lesson: '', limit: limitStep };
  try {
    voice.value = localStorage.getItem('mathlex-voice') === 'uk' ? 'uk' : 'us';
  } catch {
    voice.value = 'us';
  }
  studyVoice.value = voice.value;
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

  function path(entry,field) {
    const track=field==='term'?entry.termAudio:entry.exampleAudio;
    return 'audio-v2/'+voice.value+'/'+track.split('/').pop()+'?v=math3';
  }
  const warmCards=mathSound.visible(cards,'[data-audio]',b=>[path(lookup.get(b.dataset.id),b.dataset.audio)]);
  let nearby=[];
  function warmStudy(){
    if(location.hash==='#flashcards')mathSound.warm(nearby.flatMap(e=>[path(e,'term'),path(e,'example')]));
  }
  function audioButton(entry, field) {
    const key = `${entry.id}-${field}`;
    const isPlaying = active === key;
    const label = `${isPlaying ? 'Dừng phát' : 'Nghe'} ${field === 'term' ? 'thuật ngữ' : 'ví dụ của'} ${entry.term}`;
    return `<span class="sp-actions"><button type="button" class="audio-button" data-audio="${field}" data-id="${entry.id}" aria-label="${escape(label)}" aria-pressed="${isPlaying}" title="${audioTitle(field)}">${icon(isPlaying ? 'pause' : 'speaker')}</button><button type="button" class="sp-mic" data-practice="${field}" data-id="${entry.id}" title="Luyện nói" aria-label="Luyện nói · ${escape(entry[field])}">${speaking.mic}</button></span>`;
  }

  function card(entry) {
    const isSaved = saved.has(entry.id);
    const context = `Bài ${entry.lesson} · ${entry.lessonTitle}`;
    const exampleTranslation = entry.exampleVi
      ? `<p class="example-translation" lang="vi">${escape(entry.exampleVi)}</p>`
      : '';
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
      <details><summary>Ví dụ song ngữ</summary><div class="example">
        <div>
          <p class="example-label">Ví dụ</p>
          <p class="example-text" lang="en">${escape(entry.example)}</p>
          ${exampleTranslation}
        </div>
        ${audioButton(entry,'example')}
      </div></details></article>`;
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

  function render() {
    const query = normal(search.value).split(/\s+/).filter(Boolean);
    showSavedState();
    let results = entries.filter((entry) => (!savedOnly || saved.has(entry.id)) &&
      (!state.grade || String(entry.grade) === state.grade) &&
      (!state.lesson || lessonKey(entry) === state.lesson) &&
      query.every((word) => normal(`${entry.term} ${entry.vi} ${entry.lessonTitle}`).includes(word))
    );
    if (byId('order').value === 'az') results = results.toSorted((a,b) => collator.compare(a.term,b.term));
    const shown = results.slice(0,state.limit);
    byId('result-count').textContent = results.length > shown.length ?
      `Hiển thị ${shown.length} / ${results.length} mục` : `${results.length} mục thuật ngữ`;
    cards.innerHTML = shown.map(card).join('');
    for (const cardNode of cards.children) {
      entryVectors(cardNode.dataset.entry, cardNode.querySelector('h3'), cardNode.querySelector('.meaning'),
        cardNode.querySelector('.example-text'), cardNode.querySelector('.example-translation'));
    }
    byId('empty').hidden = results.length > 0;
    byId('more-wrap').hidden = results.length <= shown.length;
    byId('empty-title').textContent = 'Không tìm thấy thuật ngữ';
    byId('empty-details').textContent = savedOnly && !saved.size ? 'Chọn biểu tượng đánh dấu trên thẻ để lưu thuật ngữ.' : 'Thử từ khóa khác hoặc chọn lại khối lớp và bài học.';
    gradeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.grade === state.grade)));
  }

  function showFeedback(message) {
    clearTimeout(feedbackTimer);
    audioStatus.textContent = message;
    audioStatus.hidden = false;
    feedbackTimer = setTimeout(() => { audioStatus.hidden = true; }, 4500);
  }

  function updateAudioButtons() {
    for (const button of document.querySelectorAll('[data-audio]')) {
      const entry = lookup.get(button.dataset.id);
      const field = button.dataset.audio;
      const playing = active === `${entry.id}-${field}`;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${playing ? 'Dừng phát' : 'Nghe'} ${field === 'term' ? 'thuật ngữ' : 'ví dụ của'} ${entry.term}`);
      button.title = audioTitle(field);
      if(button.getAttribute('aria-pressed')===String(playing))continue;
      button.innerHTML = icon(playing ? 'pause' : 'speaker');
    }
  }

  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-practice]');
    if(!button)return;
    const entry=lookup.get(button.dataset.id),field=button.dataset.practice;
    const file=(field==='term'?entry.termAudio:entry.exampleAudio).split('/').pop();
    speaking.open(entry[field],v=>'audio-v2/'+v+'/'+file+'?v=math3',voice.value);
  });
  window.addEventListener('practice-open',()=>{player.pause();audioDone()});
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
    player.src = path(entry,field);
    updateAudioButtons();
    player.play((location.hash==='#flashcards'?byId('flashcards'):cards).querySelector('[data-id="'+entry.id+'"][data-audio="'+field+'"][aria-pressed=true]:not([hidden])')).catch((error) => {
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
    showSavedState();
    if (savedOnly) render();
    const isSaved = saved.has(id);
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', `${isSaved ? 'Bỏ lưu' : 'Lưu'} ${lookup.get(id).term}`);
    button.title = isSaved ? 'Bỏ lưu' : 'Lưu thuật ngữ';
  });

  function setupStudy() {
    const { chapters, chapterByLesson } = window.MATH_CURRICULUM;
    const studyGrades = [...document.querySelectorAll('[data-study-grade]')];
    const ratings = new Map();
    const chapterSelect = byId('study-chapter');
    const studyLesson = byId('study-lesson');
    const studyView = byId('flashcards');
    const glossaryView = byId('glossary');
    const flip = byId('study-flip');
    const answer = byId('study-answer');
    const review = byId('study-review');
    const showAll = byId('study-show-all');
    const again = byId('study-again');
    const known = byId('study-known');
    const previous = byId('study-prev');
    const next = byId('study-next');
    let position = 0;
    let reviewOnly = false;
    let current;
    let studyGrade = '';

    try {
      const stored = JSON.parse(localStorage.getItem('mathlex-flashcard-ratings') || '{}');
      for (const [id, rating] of Object.entries(stored)) {
        if (lookup.has(id) && (rating === 'known' || rating === 'again')) ratings.set(id, rating);
      }
    } catch { /* Progress can still be kept for the current session. */ }

    function matchesStudyGrade(grade) {
      return !studyGrade || String(grade) === studyGrade;
    }

    function matchesStudyChapter(entry) {
      return !chapterSelect.value || chapterByLesson.get(lessonKey(entry)) === chapterSelect.value;
    }

    function populateStudyChapters() {
      chapterSelect.replaceChildren(new Option('Tất cả chương', ''));
      for (const chapter of chapters) {
        if (!matchesStudyGrade(chapter.grade)) continue;
        const prefix = studyGrade ? '' : `Lớp ${chapter.grade} · `;
        chapterSelect.add(new Option(prefix + chapter.label, chapter.key));
      }
    }

    function populateStudyLessons() {
      studyLesson.replaceChildren(new Option('Tất cả bài học', ''));
      for (const entry of lessons) {
        if (!matchesStudyGrade(entry.grade) || !matchesStudyChapter(entry)) continue;
        const prefix = studyGrade || chapterSelect.value ? '' : `Lớp ${entry.grade} · `;
        studyLesson.add(new Option(`${prefix}Bài ${entry.lesson} · ${entry.lessonTitle}`, lessonKey(entry)));
      }
    }

    function setRevealed(revealed) {
      answer.hidden = !revealed;
      flip.setAttribute('aria-expanded', String(revealed));
      byId('study-flip-label').textContent = revealed ? 'Úp thẻ' : 'Lật thẻ';
    }

    function stopPlayback() {
      player.pause();
      audioDone();
    }

    function renderStudy() {
      const scope = entries.filter((entry) =>
        matchesStudyGrade(entry.grade) && matchesStudyChapter(entry) &&
        (!studyLesson.value || studyLesson.value === lessonKey(entry)));
      const knownCount = scope.filter(({ id }) => ratings.get(id) === 'known').length;
      const deck = reviewOnly ? scope.filter(({ id }) => ratings.get(id) !== 'known') : scope;
      position = Math.max(0, Math.min(position, deck.length - 1));
      current = deck[position];
      nearby=deck.slice(position,position+3);
      warmStudy();
      byId('study-progress').textContent = `Đã nhớ ${knownCount} / ${scope.length} thuật ngữ`;
      review.setAttribute('aria-pressed', String(reviewOnly));
      byId('study-deck').hidden = !current;
      byId('study-empty').hidden = !!current;
      if (!current) return;

      byId('study-position').textContent = `Thẻ ${position + 1} / ${deck.length}`;
      const source = `Lớp ${current.grade} · Bài ${current.lesson} · ${current.lessonTitle}`;
      byId('study-source').textContent = source;
      byId('study-source').title = source;
      byId('study-term').textContent = current.term;
      byId('study-meaning').textContent = current.vi;
      byId('study-us').textContent = current.us;
      byId('study-uk').textContent = current.uk;
      byId('study-example').textContent = current.example;
      byId('study-example-vi').textContent = current.exampleVi || '';
      entryVectors(current.id, byId('study-term'), byId('study-meaning'), byId('study-example'), byId('study-example-vi'));
      byId('study-term-audio').innerHTML = audioButton(current, 'term');
      byId('study-example-audio').innerHTML = audioButton(current, 'example');
      again.setAttribute('aria-pressed', String(ratings.get(current.id) === 'again'));
      known.setAttribute('aria-pressed', String(ratings.get(current.id) === 'known'));
      previous.disabled = position === 0;
      next.disabled = position === deck.length - 1;
    }

    function moveTo(index) {
      position = index;
      stopPlayback();
      setRevealed(false);
      renderStudy();
    }

    function changeReview(enabled) {
      reviewOnly = enabled;
      moveTo(0);
    }

    function rate(rating) {
      ratings.set(current.id, rating);
      try { localStorage.setItem('mathlex-flashcard-ratings', JSON.stringify(Object.fromEntries(ratings))); }
      catch { /* Progress can still be kept for the current session. */ }
      if (reviewOnly && rating === 'known') {
        moveTo(position);
        (current ? flip : showAll).focus();
      } else {
        renderStudy();
      }
    }

    function switchMode() {
      const studying = location.hash === '#flashcards';
      const challenging = location.hash === '#challenge';
      const formulas = location.hash === '#formulas';
      const talking = location.hash === '#classroom';
      byId('classroom').hidden = !talking;
      byId('talk-link').setAttribute('aria-current',talking?'page':'false');
      const lookingUp = !talking && !studying && !challenging && !formulas;
      byId('formulas').hidden = !formulas;
      byId('formula-link').setAttribute('aria-current', formulas ? 'page' : 'false');
      if (formulas || talking) stopPlayback();
      if (studyView.hidden === studying || glossaryView.hidden === lookingUp) stopPlayback();
      studyView.hidden = !studying;
      glossaryView.hidden = !lookingUp;
      byId('challenge').hidden = !challenging;
      byId('search-form').hidden = !lookingUp;
      byId('glossary-link').setAttribute('aria-current', lookingUp ? 'page' : 'false');
      byId('study-link').setAttribute('aria-current', studying ? 'page' : 'false');
      byId('challenge-link').setAttribute('aria-current', challenging ? 'page' : 'false');
      if (studying) renderStudy();
    }

    for (const button of studyGrades) {
      button.addEventListener('click', () => {
        studyGrade = button.dataset.studyGrade;
        for (const grade of studyGrades) grade.setAttribute('aria-pressed', String(grade === button));
        populateStudyChapters();
        populateStudyLessons();
        moveTo(0);
      });
    }
    chapterSelect.addEventListener('change', () => {
      populateStudyLessons();
      moveTo(0);
    });
    studyLesson.addEventListener('change', () => moveTo(0));
    review.addEventListener('click', () => changeReview(!reviewOnly));
    showAll.addEventListener('click', () => {
      changeReview(false);
      flip.focus();
    });
    flip.addEventListener('click', () => setRevealed(answer.hidden));
    previous.addEventListener('click', () => {
      moveTo(position - 1);
      if (previous.disabled) flip.focus();
    });
    next.addEventListener('click', () => {
      moveTo(position + 1);
      if (next.disabled) flip.focus();
    });
    again.addEventListener('click', () => rate('again'));
    known.addEventListener('click', () => rate('known'));
    studyView.addEventListener('click', (event) => {
      const audio = event.target.closest('[data-audio]');
      if (audio) play(lookup.get(audio.dataset.id), audio.dataset.audio);
    });
    window.addEventListener('hashchange', switchMode);
    populateStudyChapters();
    populateStudyLessons();
    switchMode();
  }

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
  byId('search-form').addEventListener('submit', (event) => { event.preventDefault(); byId('glossary-title').focus(); byId('glossary').scrollIntoView(); });
  byId('more').addEventListener('click', () => {
    const previouslyShown = cards.children.length;
    state.limit += limitStep;
    render();
    cards.children[previouslyShown]?.querySelector('[data-audio]').focus();
  });
  byId('reset').addEventListener('click', () => {
    savedOnly = false;
    search.value = '';
    state.grade = '';
    state.lesson = '';
    populateLessons();
    resetLimit();
    search.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (!byId('search-form').hidden && event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !['INPUT','SELECT','TEXTAREA'].includes(event.target.tagName) &&
        !event.target.isContentEditable) {
      event.preventDefault();
      search.focus();
    }
  });
  function changeVoice(value) {
    voice.value = value;
    studyVoice.value = value;
    warmStudy();warmCards();
    player.pause();
    audioDone();
    try { localStorage.setItem('mathlex-voice', value); }
    catch { /* Preference lasts for the current page when storage is unavailable. */ }
  }

  voice.addEventListener('change', () => changeVoice(voice.value));
  studyVoice.addEventListener('change', () => changeVoice(studyVoice.value));
  player.onended=audioDone;
  byId('total-count').textContent = String(entries.length);
  byId('lesson-count').textContent = String(lessons.length);
  populateLessons();
  render();
  setupStudy();
})();
