// Streamlines of ideal flow around the page's "bodies".
// Each [data-flow] region holds an <svg class="flow"> and one or more [data-body] elements.
// A body is treated as an ellipse circumscribing its box; the lines are contours of the
// stream function for flow past a cylinder, stretched to that ellipse. Several bodies are
// combined by adding their displacements, which is not exact but reads correctly.

const NS = 'http://www.w3.org/2000/svg';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

interface Body {
  cx: number;
  cy: number;
  R: number;
  k: number;
  /** half width of the box, used to place paint streaks */
  a: number;
  paint: boolean;
}

function solve(X: number, psi: number, R: number): number {
  // y * (1 - R^2 / (X^2 + y^2)) = psi, on the branch outside the cylinder
  const R2 = R * R;
  const X2 = X * X;
  const edge = X2 < R2 ? Math.sqrt(R2 - X2) : 0;
  let y = psi >= 0 ? Math.max(psi, edge + 1) : Math.min(psi, -edge - 1);
  for (let i = 0; i < 9; i++) {
    const r2 = X2 + y * y;
    const f = y - (R2 * y) / r2 - psi;
    const d = 1 - (R2 * (X2 - y * y)) / (r2 * r2);
    y -= f / (d || 1);
  }
  return y;
}

function displacement(b: Body, x: number, y0: number): number {
  const psi = y0 - b.cy;
  return solve((x - b.cx) / b.k, psi, b.R) - psi;
}

class Tunnel {
  el: HTMLElement;
  svg: SVGSVGElement;
  smoke: SVGPathElement[] = [];
  streaks: SVGPathElement[] = [];
  rake: SVGGElement;
  bodies: Body[] = [];
  lines: number[] = [];
  w = 0;
  h = 0;
  live: boolean;
  // pointer body
  px = 0;
  py = 0;
  pr = 0;
  tx = 0;
  ty = 0;
  tr = 0;
  raf = 0;

  constructor(el: HTMLElement) {
    this.el = el;
    this.svg = el.querySelector('svg.flow') as SVGSVGElement;
    this.rake = document.createElementNS(NS, 'g');
    this.rake.setAttribute('class', 'rake');
    this.svg.appendChild(this.rake);
    this.live = el.dataset.flow === 'live' && matchMedia('(hover: hover) and (pointer: fine)').matches;

    new ResizeObserver(() => this.layout()).observe(el);
    this.layout();

    if (this.live) {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        this.tx = e.clientX - r.left;
        this.ty = e.clientY - r.top;
        this.tr = (e.target as Element).closest('[data-body]') ? 0 : 54;
        if (this.pr < 1) {
          this.px = this.tx;
          this.py = this.ty;
        }
        this.tick();
      });
      el.addEventListener('pointerleave', () => {
        this.tr = 0;
        this.tick();
      });
    }

    new IntersectionObserver(
      (entries, io) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -18% 0px' },
    ).observe(el);
  }

  layout() {
    const box = this.el.getBoundingClientRect();
    this.w = box.width;
    this.h = box.height;
    if (!this.w || !this.h) return;
    this.svg.setAttribute('viewBox', `0 0 ${this.w} ${this.h}`);

    this.bodies = [...this.el.querySelectorAll<HTMLElement>('[data-body]')]
      .filter((b) => b.offsetParent !== null)
      .map((b) => {
        const r = b.getBoundingClientRect();
        const a = r.width / 2;
        const half = r.height / 2;
        return {
          cx: r.left - box.left + a,
          cy: r.top - box.top + half,
          R: half * Math.SQRT2 * 1.05,
          k: a / half,
          a,
          paint: b.dataset.body !== 'plain',
        };
      });

    const main = this.bodies.find((b) => b.paint) ?? this.bodies[0];
    const gap = this.w < 700 ? 15 : 19;
    const centre = main ? main.cy : this.h / 2;
    this.lines = [];
    for (let y = centre - gap / 2; y > -40; y -= gap) this.lines.unshift(y);
    for (let y = centre + gap / 2; y < this.h + 40; y += gap) this.lines.push(y);

    // smoke lines
    while (this.smoke.length < this.lines.length) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('class', 'smoke');
      this.svg.insertBefore(p, this.rake);
      this.smoke.push(p);
    }
    this.smoke.forEach((p, i) => (p.style.display = i < this.lines.length ? '' : 'none'));
    this.lines.forEach((y, i) => {
      const near = main ? Math.abs(y - main.cy) : 999;
      this.smoke[i].style.opacity = (0.15 + 0.4 * Math.exp(-near / 80)).toFixed(3);
    });

    // rake nozzles sit where each line starts
    this.rake.replaceChildren(
      ...this.lines
        .map((y) => y + this.offset(5, y))
        .filter((y) => y > 4 && y < this.h - 4)
        .map((y) => {
          const c = document.createElementNS(NS, 'circle');
          c.setAttribute('cx', '5');
          c.setAttribute('cy', y.toFixed(1));
          c.setAttribute('r', '1.8');
          return c;
        }),
    );

    // paint streaks trail from each painted body
    const wanted = this.bodies.filter((b) => b.paint).length * 6;
    while (this.streaks.length < wanted) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('class', 'streak');
      p.setAttribute('pathLength', '1');
      this.svg.appendChild(p);
      this.streaks.push(p);
    }
    this.streaks.forEach((p, i) => (p.style.display = i < wanted ? '' : 'none'));

    this.draw();
  }

  offset(x: number, y0: number, extra?: Body): number {
    let d = 0;
    for (const b of this.bodies) d += displacement(b, x, y0);
    if (extra) d += displacement(extra, x, y0);
    return d;
  }

  trace(y0: number, x0: number, x1: number, extra?: Body): string {
    const step = this.w < 700 ? 8 : 11;
    let d = '';
    for (let x = x0; ; x += step) {
      const xx = Math.min(x, x1);
      d += (d ? 'L' : 'M') + xx.toFixed(1) + ' ' + (y0 + this.offset(xx, y0, extra)).toFixed(1);
      if (xx >= x1) break;
    }
    return d;
  }

  draw() {
    const extra: Body | undefined =
      this.pr > 1 ? { cx: this.px, cy: this.py, R: this.pr, k: 1, a: this.pr, paint: false } : undefined;
    this.lines.forEach((y0, i) => this.smoke[i].setAttribute('d', this.trace(y0, 5, this.w + 4, extra)));

    const gap = this.lines.length > 1 ? this.lines[1] - this.lines[0] : 19;
    const spec: [number, number, number][] = [
      // [line offset from the body's centreline in gaps, stroke width, length as a share of the run-out]
      [-0.5, 5, 0.62],
      [0.5, 3.5, 0.86],
      [-1.5, 2.5, 1],
      [1.5, 6, 0.74],
      [-2.5, 2, 0.5],
      [2.5, 3, 0.4],
    ];
    let n = 0;
    for (const b of this.bodies) {
      if (!b.paint) continue;
      const start = b.cx + b.a * 0.96;
      let end = this.w;
      for (const o of this.bodies) {
        const nose = o.cx - o.k * o.R;
        if (o !== b && o.cx > b.cx && nose < end) end = nose - 12;
      }
      const room = end - start;
      for (const [off, width, share] of spec) {
        const p = this.streaks[n++];
        const y0 = b.cy + off * gap;
        if (room < 40) {
          p.setAttribute('d', '');
          continue;
        }
        p.setAttribute('d', this.trace(y0, start, start + room * share, extra));
        p.setAttribute('stroke-width', String(this.w < 700 ? width * 0.7 : width));
        p.style.setProperty('--i', String(n % 6));
      }
    }
  }

  tick() {
    if (this.raf) return;
    const frame = () => {
      this.raf = 0;
      const ease = reduce.matches ? 1 : 0.16;
      this.px += (this.tx - this.px) * ease;
      this.py += (this.ty - this.py) * ease;
      this.pr += (this.tr - this.pr) * ease;
      this.draw();
      const moving =
        Math.abs(this.tx - this.px) > 0.3 || Math.abs(this.ty - this.py) > 0.3 || Math.abs(this.tr - this.pr) > 0.3;
      if (moving) this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }
}

const tunnels = [...document.querySelectorAll<HTMLElement>('[data-flow]')].map((el) => new Tunnel(el));
// fonts change the size of text bodies
document.fonts?.ready.then(() => tunnels.forEach((t) => t.layout()));

// Hero: focusing a project in the index puts that project in the tunnel.
const stage = document.querySelector<HTMLElement>('[data-stage]');
if (stage) {
  const slides = [...stage.querySelectorAll<HTMLElement>('[data-slide]')];
  const picks = [...document.querySelectorAll<HTMLElement>('[data-pick]')];
  const show = (i: number) => {
    slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
    picks.forEach((p, n) => p.classList.toggle('is-active', n === i));
  };
  picks.forEach((p, i) => {
    p.addEventListener('pointerenter', () => show(i));
    p.addEventListener('focus', () => show(i));
  });
  // fetch the other covers once the page is idle, so the first swap is instant
  const warm = () => stage.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
  if (document.readyState === 'complete') setTimeout(warm, 1200);
  else addEventListener('load', () => setTimeout(warm, 1200));
}

// Before and after figures: a range input drives the clip.
document.querySelectorAll<HTMLElement>('[data-compare]').forEach((el) => {
  const input = el.querySelector('input')!;
  const set = () => el.style.setProperty('--split', input.value + '%');
  input.addEventListener('input', set);
  set();
});

// Silent clips load and play only while on screen.
if (!reduce.matches && !(navigator as any).connection?.saveData) {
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
