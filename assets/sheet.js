// The paper calculator: three sides in, the sheet with its folds out.
(() => {
  const form = document.getElementById('sides'), answer = document.getElementById('answer'), svg = document.querySelector('#cut svg');
  const words = JSON.parse(form.dataset.words), fields = ['a', 'b', 'c'].map((k) => form.elements[k]);
  const decimal = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1, useGrouping: false });
  let isInches = false;
  /** "24 ½" or "62", like in the app. */
  const number = (cm) => {
    if (!isInches) return decimal.format(cm);
    const eighths = Math.round(cm / 2.54 * 8), whole = Math.floor(eighths / 8), part = ['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞'][eighths % 8];
    return [whole || !part ? whole : '', part].filter((x) => x !== '').join(' ');
  };
  const unit = () => (isInches ? words.in : words.cm);
  const line = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  const draw = () => {
    const typed = fields.map((f) => parseFloat(f.value)), sides = typed.map((v) => (isInches ? v * 2.54 : v));
    const good = sides.every((s) => s >= 0.5 && s <= 153);
    answer.classList.toggle('wrong', !good);
    if (!good) {
      answer.replaceChildren(line('b', '…'), line('span', words.wrong.replace('{min}', `${isInches ? '¼' : decimal.format(0.5)}\u00a0${unit()}`).replace('{max}', `${isInches ? 60 : 150}\u00a0${unit()}`)));
      return;
    }
    const s = classicSheet(...sides, isInches ? 0.635 : 0.5), w = s.width, h = s.height, big = Math.max(w, h * 1.25), t = big / 26, thin = big / 330;
    const y = (v) => h - v, dash = `stroke-dasharray="${thin * 5} ${thin * 4}"`, size = `${number(w)} × ${number(h)}\u00a0${unit()}`;
    svg.setAttribute('viewBox', `${-t * 2.6} ${-t * 0.5} ${w + t * 3.2} ${h + t * 3}`);
    svg.setAttribute('aria-label', words.alt.replace('{sheet}', size));
    svg.innerHTML = `<rect class="cut-sheet" width="${w}" height="${h}" stroke-width="${thin * 2.4}"/>
<rect class="cut-hem" width="${s.hem}" height="${h}"/>
<rect class="cut-box" x="${s.box.x}" y="${y(s.box.y + s.box.height)}" width="${s.box.width}" height="${s.box.height}"/>
<g class="cut-fold" stroke-width="${thin}" ${dash}>${s.across.map((x) => `<path d="M${x} 0V${h}"/>`).join('')}${s.along.map((v) => `<path d="M0 ${y(v)}H${w}"/>`).join('')}</g>
<text x="${s.box.x + s.box.width / 2}" y="${y(s.box.y + s.box.height / 2)}" font-size="${Math.min(t, s.box.width / (words.box.length * 0.7 + 0.9))}" text-anchor="middle" dominant-baseline="middle">${words.box}</text>
<text class="cut-size" x="${w / 2}" y="${h + t * 1.6}" font-size="${t * 1.2}" text-anchor="middle">${number(w)} ${unit()}</text>
<text class="cut-size" transform="translate(${-t * 0.9} ${h / 2}) rotate(-90)" font-size="${t * 1.2}" text-anchor="middle">${number(h)} ${unit()}</text>`;
    answer.replaceChildren(line('b', size), line('span', s.fits ? words.ribbon.replace('{ribbon}', `${isInches ? Math.ceil(s.ribbon / 2.54) : Math.ceil(s.ribbon)}\u00a0${unit()}`) : words.thin));
  };
  form.addEventListener('input', draw);
  form.addEventListener('submit', (e) => e.preventDefault());
  // units.js says which one the reader wants. The numbers in the fields change with it, to the next half.
  document.addEventListener('units', ({ detail }) => {
    if ((detail === 'in') === isInches) return;
    isInches = detail === 'in';
    for (const f of fields) {
      const v = parseFloat(f.value);
      if (v) f.value = Math.max(0.5, Math.round((isInches ? v / 2.54 : v * 2.54) * 2) / 2);
      f.nextElementSibling.textContent = unit();
    }
    draw();
  });
  draw();
})();
