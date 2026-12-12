(() => {
  const bank = window.MATH_CHALLENGES;
  const get = (id) => document.getElementById(`challenge-${id}`);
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
    get('topic').textContent = `Lớp ${item.grade} · `;
    get('topic-name').textContent = item.topic;
    get('question').textContent = item.question;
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
      text.textContent = choice;
      label.append(input, letter, text);
      return label;
    }));
    hint.textContent = item.hint;
    setHint(false);
    check.disabled = true;
    check.hidden = false;
    next.hidden = true;
    feedback.hidden = true;
    get('question').focus();
  }

  function startRound(grade, size) {
    const grades = grade ? [grade] : Object.keys(bank);
    const pool = grades.flatMap((key) => bank[key].map((item) => ({ ...item, grade: key })));
    round = {
      items: shuffle(pool).slice(0, size).map((item) => ({ ...item, choices: shuffle(item.options) })),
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
    get('correct-answer').textContent = item.options[0];
    get('explanation').textContent = item.solution;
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
      question.textContent = item.question;
      const answer = document.createElement('p');
      answer.textContent = `Em chọn ${response}. Đáp án đúng là ${item.options[0]}.`;
      const explanation = document.createElement('p');
      explanation.textContent = item.solution;
      row.append(question, answer, explanation);
      return row;
    }));
    get('review').hidden = !missed.length;
    get('review').open = false;
    show(summary);
    get('summary-title').focus();
  }

  setup.addEventListener('submit', (event) => {
    event.preventDefault();
    startRound(get('grade').value, Number(get('length').value));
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
    get('grade').focus();
  }

  get('cancel').addEventListener('click', configure);
  get('restart').addEventListener('click', configure);
  window.addEventListener('hashchange', syncClock);
  document.addEventListener('visibilitychange', syncClock);
  window.setInterval(() => { if (runningSince !== null) updateClock(); }, 1000);
})();
