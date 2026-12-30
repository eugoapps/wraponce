// Wrapping a box with a slider, on the front page.
(() => {
  const stage = document.getElementById('wrap'), picture = stage.querySelector('img'), drive = stage.querySelector('.drive');
  const slider = drive.querySelector('input'), play = drive.querySelector('button'), steps = [...stage.querySelectorAll('.steps li')], each = +stage.dataset.each;
  const count = +slider.max + 1, frames = Array.from({ length: count }, () => new Image());
  const source = (i) => `${stage.dataset.frames}${String(i).padStart(2, '0')}.webp`;
  let timer = 0, loaded = false;
  const load = () => { if (!loaded) { loaded = true; frames.forEach((f, i) => { f.src = source(i); }); } };
  const show = () => {
    const i = +slider.value, step = Math.floor(i / each);
    picture.src = source(i);
    steps.forEach((s, n) => { s.hidden = n !== step; });
    slider.setAttribute('aria-valuetext', steps[step].innerText);
    slider.style.setProperty('--at', `${i / (count - 1) * 100}%`);
  };
  const stop = () => { clearTimeout(timer); timer = 0; play.classList.remove('on'); play.setAttribute('aria-label', stage.dataset.play); };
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
    play.classList.add('on'); play.setAttribute('aria-label', stage.dataset.pause);
    show();
    timer = setTimeout(next, 200);
  });
  slider.addEventListener('input', () => { load(); stop(); show(); });
  for (const e of ['pointerenter', 'focusin', 'touchstart']) stage.addEventListener(e, load, { once: true, passive: true });
  drive.hidden = false;
  show();
})();
