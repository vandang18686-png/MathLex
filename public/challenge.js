(() => {
  const get = (id) => document.getElementById(`challenge-${id}`);
  const bank = window.MATH_CHALLENGES;
  const { chapters, chapterByLesson, lessons } = window.MATH_CURRICULUM;
  const levelLabels = ['Cơ bản', 'Vận dụng', 'Nâng cao'];
  const gradeSelect = get('grade');
  const chapterSelect = get('chapter');
  const lessonSelect = get('lesson');
  const levelSelect = get('level');
  const sizeSelect = get('length');
  const questionBank = Object.entries(bank).flatMap(([grade, items]) =>
    items.map((item) => ({ ...item, grade, lessonKey: `${grade}-${item.lesson}` })));
  const setup = get('setup');
  const runner = get('runner');
  const summary = get('summary');
  const answers = get('answers');
  const check = get('check');
  const next = get('next');
  const hint = get('hint');
  const feedback = get('feedback');
  const hintToggle = get('hint-toggle');
  const letters = ['A', 'B', 'C', 'D'];
  let round;
  let elapsed = 0;
  let runningSince = null;

  function shuffle(items) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function updateClock() {
    const active = runningSince === null ? 0 : performance.now() - runningSince;
    get('time').textContent = formatTime(elapsed + active);
  }

  function syncClock() {
    const running = location.hash === '#challenge' && !document.hidden && round && !round.finished;
    if (running && runningSince === null) runningSince = performance.now();
    if (!running && runningSince !== null) {
      elapsed += performance.now() - runningSince;
      runningSince = null;
    }
    updateClock();
  }

  function show(panel) {
    for (const item of [setup, runner, summary]) item.hidden = item !== panel;
  }

  function setHint(open) {
    hint.hidden = !open;
    hintToggle.setAttribute('aria-expanded', String(open));
    hintToggle.textContent = open ? 'Ẩn gợi ý' : 'Xem gợi ý';
  }

  function renderQuestion() {
    const item = round.items[round.index];
    get('position').textContent = `Câu ${round.index + 1} / ${round.items.length}`;
    get('progress').value = round.index;
    get('topic').textContent = `Lớp ${item.grade} · Bài ${item.lesson} · ${levelLabels[item.level]} · `;
    get('topic-name').textContent = item.topic;
    challengeText(get('question'), item.question, item);
    answers.replaceChildren(...item.choices.map((choice, i) => {
      const label = document.createElement('label');
      label.className = 'challenge-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'challenge-answer';
      input.value = String(i);
      const letter = document.createElement('span');
      letter.className = 'choice-letter';
      letter.textContent = letters[i];
      const text = document.createElement('span');
      text.lang = 'en';
      challengeText(text, choice, item);
      label.append(input, letter, text);
      return label;
    }));
    challengeText(hint, item.hint, item);
    setHint(false);
    check.disabled = true;
    check.hidden = false;
    next.hidden = true;
    feedback.hidden = true;
    get('question').focus();
  }

  function matchesGrade(grade) {
    return !gradeSelect.value || String(grade) === gradeSelect.value;
  }

  function matchesChapter(key) {
    return !chapterSelect.value || chapterByLesson.get(key) === chapterSelect.value;
  }

  function populateChapters() {
    const options = chapters.filter((item) => matchesGrade(item.grade)).map((item) => {
      const prefix = gradeSelect.value ? '' : `Lớp ${item.grade} · `;
      return new Option(prefix + item.label, item.key);
    });
    chapterSelect.replaceChildren(new Option('Tất cả chương', ''), ...options);
  }

  function populateLessons() {
    const options = [];
    for (const item of lessons) {
      const key = `${item.grade}-${item.lesson}`;
      if (!matchesGrade(item.grade) || !matchesChapter(key)) continue;
      const prefix = gradeSelect.value || chapterSelect.value ? '' : `Lớp ${item.grade} · `;
      options.push(new Option(`${prefix}Bài ${item.lesson} · ${item.lessonTitle}`, key));
    }
    lessonSelect.replaceChildren(new Option('Tất cả bài học', ''), ...options);
  }

  function questionsInScope() {
    return questionBank.filter((item) =>
      matchesGrade(item.grade) &&
      matchesChapter(item.lessonKey) &&
      (!lessonSelect.value || lessonSelect.value === item.lessonKey) &&
      (!levelSelect.value || Number(levelSelect.value) === item.level));
  }

  function updateSizes() {
    const previous = Number(sizeSelect.value);
    const total = questionsInScope().length;
    const sizes = [...new Set([Math.min(5, total), Math.min(10, total)])].filter(Boolean);
    sizeSelect.replaceChildren(...sizes.map((size) => new Option(
      total <= 10 && size === total ? `Tất cả ${total} câu` : `${size} câu`, String(size))));
    if (sizes.includes(previous)) sizeSelect.value = String(previous);
    sizeSelect.disabled = !total;
    get('start').disabled = !total;
    get('available').textContent = total ? `${total} câu phù hợp` : 'Chưa có câu hỏi phù hợp.';
  }

  function questionsForRound(pool, size) {
    const levels = levelLabels.map((_, level) => shuffle(pool.filter((item) => item.level === level)));
    const selected = [];
    // Draw across levels before ordering the round, so a short mixed round includes all available levels.
    for (let i = 0; selected.length < size; i++) {
      for (const items of levels) {
        if (items[i] && selected.length < size) selected.push(items[i]);
      }
    }
    return selected.sort((a, b) => a.level - b.level);
  }

  function startRound(pool, size) {
    if (!size || size > pool.length) return;
    round = {
      items: questionsForRound(pool, size).map((item) => ({ ...item, choices: shuffle(item.options) })),
      index: 0,
      results: [],
      finished: false,
    };
    elapsed = 0;
    runningSince = null;
    get('progress').max = round.items.length;
    show(runner);
    renderQuestion();
    syncClock();
  }

  function gradeAnswer(event) {
    event.preventDefault();
    if (!round || round.results.length > round.index) return;
    const selected = answers.querySelector('input:checked');
    if (!selected) return;
    const item = round.items[round.index];
    const response = item.choices[Number(selected.value)];
    const correct = response === item.options[0];
    round.results.push({ item, response, correct });
    for (const input of answers.querySelectorAll('input')) {
      input.disabled = true;
      const choice = item.choices[Number(input.value)];
      if (choice === item.options[0]) input.parentElement.dataset.result = 'correct';
      else if (input.checked) input.parentElement.dataset.result = 'wrong';
    }
    get('progress').value = round.index + 1;
    get('answer-status').textContent = correct ? 'Chính xác' : 'Chưa chính xác';
    challengeText(get('correct-answer'), item.options[0], item);
    challengeText(get('explanation'), item.solution, item);
    feedback.hidden = false;
    check.hidden = true;
    next.hidden = false;
    const finalQuestion = round.results.length === round.items.length;
    next.textContent = finalQuestion ? 'Xem kết quả' : 'Câu tiếp theo';
    if (finalQuestion) {
      round.finished = true;
      syncClock();
    }
    get('answer-status').focus();
  }

  function finishRound() {
    const missed = round.results.filter((result) => !result.correct);
    get('score').textContent = `${round.items.length - missed.length} / ${round.items.length}`;
    get('duration').textContent = formatTime(elapsed);
    get('review-list').replaceChildren(...missed.map(({ item, response }) => {
      const row = document.createElement('li');
      const question = document.createElement('p');
      question.lang = 'en';
      challengeText(question, item.question, item);
      const answer = document.createElement('p');
      challengeText(answer, `Em chọn ${response}. Đáp án đúng là ${item.options[0]}.`, item);
      const explanation = document.createElement('p');
      challengeText(explanation, item.solution, item);
      row.append(question, answer, explanation);
      return row;
    }));
    get('review').hidden = !missed.length;
    get('review').open = false;
    get('retry').hidden = !missed.length;
    get('retry').textContent = 'Làm lại ' + missed.length + ' câu sai';
    get('restart').classList.toggle('challenge-primary', !missed.length);
    show(summary);
    get('summary-title').focus();
  }

  gradeSelect.addEventListener('change', () => {
    populateChapters();
    populateLessons();
    updateSizes();
  });
  chapterSelect.addEventListener('change', () => {
    populateLessons();
    updateSizes();
  });
  lessonSelect.addEventListener('change', updateSizes);
  levelSelect.addEventListener('change', updateSizes);
  populateChapters();
  populateLessons();
  updateSizes();

  setup.addEventListener('submit', (event) => {
    event.preventDefault();
    startRound(questionsInScope(), Number(sizeSelect.value));
  });
  answers.addEventListener('change', () => { check.disabled = false; });
  get('answer-form').addEventListener('submit', gradeAnswer);
  hintToggle.addEventListener('click', () => setHint(hint.hidden));
  next.addEventListener('click', () => {
    if (round.finished) finishRound();
    else {
      round.index++;
      renderQuestion();
    }
  });

  function configure() {
    round = undefined;
    syncClock();
    show(setup);
    gradeSelect.focus();
  }

  get('cancel').addEventListener('click', configure);
  get('retry').addEventListener('click', () => {
    const missed = round.results.filter(r => !r.correct).map(r => r.item);
    startRound(missed, missed.length);
  });
  get('restart').addEventListener('click', configure);
  window.addEventListener('hashchange', syncClock);
  document.addEventListener('visibilitychange', syncClock);
  window.setInterval(() => { if (runningSince !== null) updateClock(); }, 1000);
})();
