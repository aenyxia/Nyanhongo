// Draws the answer area of a multiple choice, typed or sentence-ordering question. Used by Grammar and Daily Challenge.
// attr is the tab's click attribute ('g' gives data-g). It gets: pick (data-i), tile, untile, check.
(function () {
  const E = s => NekoApp.esc(s);
  function body(q, answered, picked, attr, inputId) {
    const a = answered, on = (name, i) => `data-${attr}="${name}"${i === undefined ? '' : ` data-i="${i}"`}`;
    if (q.kind === 'mc') return '<div class="opts">' + q.options.map((o, i) => {
      const cls = a ? (o === q.answer ? 'right' : o === a.response ? 'wrong' : '') : '';
      return `<button class="opt ${cls}" ${on('pick', i)} ${a ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span class="jp">${E(o)}</span></button>`;
    }).join('') + '</div>';
    if (q.kind === 'text') return `<div class="row"><input id="${inputId}" class="g-input jp" lang="ja"${NekoKana.attr()} autocomplete="off" aria-label="Your answer" placeholder="Type in Japanese" ${a ? `disabled value="${E(a.response)}"` : ''}>
        ${a ? '' : `<button class="btn primary" ${on('check')}>Check</button>`}</div>
        <div class="row" style="margin-top:10px">${NekoKana.toggle(!!a)}</div>${NekoKana.panel(inputId, !!a)}`;
    const pool = q.tiles.map((t, i) => picked.includes(i) ? '' : `<button class="tile jp" ${on('tile', i)} ${a ? 'disabled' : ''}>${E(t)}</button>`).join('');
    const line = picked.map(i => `<button class="tile jp on" ${on('untile', i)} ${a ? 'disabled' : ''}>${E(q.tiles[i])}</button>`).join('');
    return `<div class="line" aria-label="Your sentence">${line || '<span class="note">Tap the pieces in order</span>'}</div><div class="tiles">${pool}</div>
        ${a ? '' : `<button class="btn primary" ${on('check')} ${picked.length === q.tiles.length ? '' : 'disabled'}>Check</button>`}`;
  }
  window.NekoQuizView = { body };
})();
