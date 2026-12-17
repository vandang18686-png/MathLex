// Only decorate notation in vector contexts. Preserve text for search and grading.
function markVectors(node, pattern) {
  if (!node) return;
  const text = node.textContent;
  let cursor = 0;
  const fragment = document.createDocumentFragment();
  for (const match of text.matchAll(pattern)) {
    if (match.index && /[\p{L}′]/u.test(text[match.index - 1])) continue;
    if (match[0] === '0' && pattern.unicode && !/(u ≠ |vectơ khác )$/.test(text.slice(0, match.index))) continue;
    const span = document.createElement('span');
    span.className = 'math-vector';
    span.textContent = match[0];
    fragment.append(text.slice(cursor, match.index), span);
    cursor = match.index + match[0].length;
  }
  if (cursor) {
    fragment.append(text.slice(cursor));
    node.replaceChildren(fragment);
  }
}

function entryVectors(id, term, meaning, example, translation) {
  if (id === '22-5') {
    for (const el of [term, meaning]) markVectors(el, /\b[ij]\b/g);
  }
  if (id === '156-7') {
    for (const el of [example, translation]) markVectors(el, /\b[ijk]\b/g);
  }
  if (id === '153-7') markVectors(example, /\b0\b/g);
  if (['14-9','153-2','153-3','153-4','153-5'].includes(id)) {
    for (const el of [example, translation]) markVectors(el, /\bAB\b/g);
  }
}

function challengeText(node, text, item) {
  node.textContent = text;
  if (!/^(10-(7|8|9|10|11)|12-(6|7))$/.test(item.lessonKey)) return;
  // The midpoint refers to a segment, and ABCD names a polygon.
  if (!/midpoint of AB/i.test(text)) {
    markVectors(node, /(?:[A-D]{2}′?|[uv]|0)(?![\p{L}′ₙ₀-₉])/gu);
  }
}
