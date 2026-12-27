// The two things to try on the front page: wrapping a box with a slider, and working out the paper.
(() => {
  const stage = document.getElementById('wrap'), picture = stage.querySelector('img'), drive = stage.querySelector('.drive');
  const slider = drive.querySelector('input'), play = drive.querySelector('button'), steps = [...stage.querySelectorAll('.steps li')], each = +stage.dataset.each;
  const count = +slider.max + 1, frames = Array.from({ length: count }, () => new Image());
  const source = (i) => `assets/wrap/${String(i).padStart(2, '0')}.webp`;
  let timer = 0, loaded = false;
  const load = () => { if (!loaded) { loaded = true; frames.forEach((f, i) => { f.src = source(i); }); } };
  const show = () => {
    const i = +slider.value, step = Math.floor(i / each);
    picture.src = source(i);
    steps.forEach((s, n) => { s.hidden = n !== step; });
    slider.setAttribute('aria-valuetext', steps[step].textContent);
    slider.style.setProperty('--at', `${i / (count - 1) * 100}%`);
  };
  const stop = () => { clearTimeout(timer); timer = 0; play.classList.remove('on'); play.setAttribute('aria-label', 'Play'); };
  const next = () => {
    const i = +slider.value;
    if (i >= count - 1) { stop(); return; }
    slider.value = i + 1;
    show();
    // A rest at the end of each step, so there is time to read it.
    timer = setTimeout(next, (i + 2) % each === 0 ? 1500 : 110);
  };
  play.addEventListener('click', () => {
    if (timer) { stop(); return; }
    load();
    if (+slider.value >= count - 1) slider.value = 0;
    play.classList.add('on'); play.setAttribute('aria-label', 'Pause');
    show();
    timer = setTimeout(next, 200);
  });
  slider.addEventListener('input', () => { load(); stop(); show(); });
  for (const e of ['pointerenter', 'focusin', 'touchstart']) stage.addEventListener(e, load, { once: true, passive: true });
  drive.hidden = false;
  show();

  const form = document.getElementById('sides'), answer = document.getElementById('answer'), svg = document.querySelector('#cut svg');
  const number = (x) => (Math.round(x * 10) / 10).toString();
  const draw = () => {
    const sides = ['a', 'b', 'c'].map((k) => parseFloat(form[k].value));
    const good = sides.every((s) => s >= 0.5 && s <= 150);
    answer.classList.toggle('wrong', !good);
    if (!good) { answer.innerHTML = '<b>…</b><span>Every side has to be between 0.5 and 150 cm.</span>'; return; }
    const s = classicSheet(...sides), w = s.width, h = s.height, big = Math.max(w, h * 1.25), t = big / 26, line = big / 330;
    const y = (v) => h - v, dash = `stroke-dasharray="${line * 5} ${line * 4}"`;
    svg.setAttribute('viewBox', `${-t * 2.6} ${-t * 0.5} ${w + t * 3.2} ${h + t * 3}`);
    svg.setAttribute('aria-label', `A sheet ${number(w)} by ${number(h)} centimeters, with the box in the middle`);
    svg.innerHTML = `<rect class="cut-sheet" width="${w}" height="${h}" stroke-width="${line * 2.4}"/>
<rect class="cut-hem" width="${s.hem}" height="${h}"/>
<rect class="cut-box" x="${s.box.x}" y="${y(s.box.y + s.box.height)}" width="${s.box.width}" height="${s.box.height}"/>
<g class="cut-fold" stroke-width="${line}" ${dash}>${s.across.map((x) => `<path d="M${x} 0V${h}"/>`).join('')}${s.along.map((v) => `<path d="M0 ${y(v)}H${w}"/>`).join('')}</g>
<text x="${s.box.x + s.box.width / 2}" y="${y(s.box.y + s.box.height / 2)}" font-size="${Math.min(t, s.box.width / 3)}" text-anchor="middle" dominant-baseline="middle">box</text>
<text class="cut-size" x="${w / 2}" y="${h + t * 1.6}" font-size="${t * 1.2}" text-anchor="middle">${number(w)} cm</text>
<text class="cut-size" transform="translate(${-t * 0.9} ${h / 2}) rotate(-90)" font-size="${t * 1.2}" text-anchor="middle">${number(h)} cm</text>`;
    answer.innerHTML = `<b>${number(w)} × ${number(h)} cm</b><span>${s.fits ? `With a ribbon and a bow, add ${Math.ceil(s.ribbon)} cm of ribbon.` : 'That’s too thin for folded ends. The app has a pouch for it.'}</span>`;
  };
  form.addEventListener('input', draw);
  form.addEventListener('submit', (e) => e.preventDefault());
  draw();
})();
