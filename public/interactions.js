const slides = [...document.querySelectorAll('[data-slide]')];
if (slides.length) {
  let index = 0;
  const prev = document.getElementById('slide-prev'),
    next = document.getElementById('slide-next'),
    overview = document.getElementById('slide-overview'),
    notes = document.getElementById('speaker-notes');
  function select(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, j) => (s.hidden = j !== index));
    for (const n of document.querySelectorAll('[data-note]'))
      n.hidden = Number(n.dataset.note) !== index;
    for (const b of document.querySelectorAll('[data-slide-jump]'))
      b.setAttribute(
        'aria-current',
        Number(b.dataset.slideJump) === index ? 'step' : 'false',
      );
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    document.getElementById('slide-position').textContent =
      'Slide ' + (index + 1) + ' of ' + slides.length;
    history.replaceState(null, '', '#slide-' + (index + 1));
  }
  prev.addEventListener('click', () => select(index - 1));
  next.addEventListener('click', () => select(index + 1));
  for (const b of document.querySelectorAll('[data-slide-jump]'))
    b.addEventListener('click', () => {
      select(Number(b.dataset.slideJump));
      overview.hidden = true;
      document
        .getElementById('deck-overview')
        .setAttribute('aria-expanded', 'false');
    });
  for (const [button, panel] of [
    [document.getElementById('deck-overview'), overview],
    [document.getElementById('deck-notes'), notes],
  ])
    button.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input,select,textarea,button,a')) return;
    const actions = {
      ArrowRight: index + 1,
      PageDown: index + 1,
      ArrowLeft: index - 1,
      PageUp: index - 1,
      Home: 0,
      End: slides.length - 1,
    };
    if (e.key in actions) {
      e.preventDefault();
      select(actions[e.key]);
    }
  });
  document.documentElement.classList.add('deck-ready');
  select(
    /^#slide-\d+$/.test(location.hash) ? Number(location.hash.slice(7)) - 1 : 0,
  );
}
