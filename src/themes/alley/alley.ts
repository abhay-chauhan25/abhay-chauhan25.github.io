const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sections rise as they arrive.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('[data-rise]').forEach((el) => io.observe(el));

// The directory board: pointing at a floor shows that project in the card below it.
const stage = document.querySelector<HTMLElement>('[data-stage]');
if (stage) {
  const rows = [...stage.querySelectorAll<HTMLElement>('[data-pick]')];
  const slides = [...stage.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...stage.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const show = (slug: string) => {
    rows.forEach((r) => r.classList.toggle('is-on', r.dataset.pick === slug));
    slides.forEach((s) => s.classList.toggle('is-on', s.dataset.slide === slug));
    dots.forEach((d) => d.setAttribute('aria-pressed', String(d.dataset.dot === slug)));
  };
  rows.forEach((r) => {
    r.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(r.dataset.pick!));
    r.addEventListener('focus', () => show(r.dataset.pick!));
  });
  dots.forEach((d) => d.addEventListener('click', () => show(d.dataset.dot!)));
  // the other floors' pictures are fetched once the page has settled, so the swap is instant
  addEventListener('load', () => {
    const warm = () => stage.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
    'requestIdleCallback' in window ? requestIdleCallback(warm, { timeout: 2500 }) : setTimeout(warm, 1200);
  });
}

// The rail lights the section being read.
const spies = [...document.querySelectorAll<HTMLAnchorElement>('[data-spy]')];
const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
if (sections.length > 1) {
  const light = (id: string) =>
    spies.forEach((a) => (a.dataset.spy === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) light((e.target as HTMLElement).dataset.section!);
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}

// Local time in Atlanta, where I am.
const clock = document.querySelector<HTMLTimeElement>('[data-clock]');
if (clock) {
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' });
  const tick = () => {
    const now = new Date();
    clock.textContent = fmt.format(now);
    clock.dateTime = now.toISOString();
  };
  tick();
  setInterval(tick, 20_000);
}

// Before and after figures: a range input drives the clip.
document.querySelectorAll<HTMLElement>('[data-compare]').forEach((el) => {
  const input = el.querySelector('input')!;
  const set = () => el.style.setProperty('--split', input.value + '%');
  input.addEventListener('input', set);
  set();
});

// Silent clips load and play only while on screen.
if (!reduced && !(navigator as any).connection?.saveData) {
  const clips = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.loop!;
          v.play().then(() => v.classList.add('is-playing')).catch(() => {});
        } else v.pause();
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll<HTMLVideoElement>('video[data-loop]').forEach((v) => clips.observe(v));
}
