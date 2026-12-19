/* =============================================================
   HOKKAI — Occasions: "the pour"
   A pinned, scroll-driven scene. Each occasion lives in a tall arched
   window (like a café window). Scroll on, and a curtain of glossy
   molten chocolate pours down over the window — drips and all — and
   as it slides past it reveals the next occasion underneath.
   • the copy rises word by word, the price counts up
   • a ring of words turns with the scroll, steam rises over the arch
   • the list on the left fills like a progress bar; click to jump
   • the arch tilts gently toward the pointer
   Everything is driven by scroll, so it plays forwards and backwards.
============================================================= */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  // a tiny seeded random, so every pour has its own (but repeatable) drips
  const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  class Occasions {
    constructor(sec) {
      this.sec = sec;
      this.pin = sec.querySelector('.occ2__pin');
      this.arch = sec.querySelector('.occ2__arch');
      this.cv = sec.querySelector('.occ2__cv');
      this.ctx = this.cv.getContext('2d');
      this.srcs = [...sec.querySelectorAll('.occ2__src')];
      this.infos = [...sec.querySelectorAll('.oinfo2')];
      this.words = [...sec.querySelectorAll('.occ2__words span')];
      this.list = [...sec.querySelectorAll('[data-occ-go]')];
      this.ring = sec.querySelector('.occ2__ring');
      this.num = sec.querySelector('.js-occ-num');
      this.n = this.srcs.length;
      this.tints = window.HOKKAI[window.HOKKAI.site].occasions.items.map((it) => it.tint);
      this.cur = -1; this.ps = 0; this.lastT = performance.now(); this.time = 0;
      this.mx = 0; this.my = 0; this.tx = 0; this.ty = 0;
      this.active = false; this.drawn = '';
      // a real photographed molten-chocolate surface, used to paint the pour
      this.tex = new Image(); this.tex.src = 'assets/img/choc-flow.jpg'; this.tex.onload = () => { this.drawn = ''; };
      // drips for each pour (between occasion i and i+1)
      this.drips = [];
      for (let i = 0; i < this.n; i++) {
        const r = rnd(97 + i * 31), d = [];
        const k = 5 + Math.floor(r() * 3);
        for (let j = 0; j < k; j++) d.push({ x: (j + 0.2 + r() * 0.6) / k, w: 0.045 + r() * 0.045, l: 0.07 + r() * 0.2, sp: 0.6 + r() * 0.7 });
        this.drips.push(d);
      }
      new IntersectionObserver((es) => es.forEach((e) => { this.active = e.isIntersecting; if (e.isIntersecting) this.measure(); }), { rootMargin: '10% 0px' }).observe(sec);
      this.list.forEach((b) => b.addEventListener('click', () => this.go(+b.dataset.occGo)));
      this.srcs.forEach((im) => { if (!im.complete) im.addEventListener('load', () => { this.drawn = ''; }); });
      if (window.matchMedia('(pointer: fine)').matches && !reduce) {
        this.pin.addEventListener('pointermove', (e) => {
          const r = this.arch.getBoundingClientRect();
          this.tx = clamp((e.clientX - r.left) / r.width - 0.5, -0.8, 0.8);
          this.ty = clamp((e.clientY - r.top) / r.height - 0.5, -0.8, 0.8);
        });
        this.pin.addEventListener('pointerleave', () => { this.tx = this.ty = 0; });
      }
      this.measure();
    }

    measure() {
      this.top = this.sec.getBoundingClientRect().top + window.scrollY;
      this.len = Math.max(1, this.sec.offsetHeight - window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = this.arch.clientWidth, H = this.arch.clientHeight;
      if (!W || !H) return;
      this.W = W; this.H = H;
      this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.drawn = '';
    }

    go(i) {
      const y = this.top + (i / (this.n - 1)) * this.len;
      window.HokkaiScroll ? window.HokkaiScroll.to(y) : window.scrollTo(0, y);
    }

    count(el) {
      const to = +el.dataset.count || 0;
      const start = performance.now(), D = reduce ? 1 : 1100;
      const step = (now) => {
        const t = clamp((now - start) / D), e = 1 - Math.pow(1 - t, 3);
        el.textContent = '₹ ' + Math.round(to * e).toLocaleString('en-IN');
        if (t < 1 && el.isConnected) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // draws an image to fill the arch (like object-fit: cover)
    cover(im, zoom = 1, dy = 0) {
      if (!im || !im.complete || !im.naturalWidth) return;
      const W = this.W, H = this.H, s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * zoom;
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      this.ctx.drawImage(im, (W - w) / 2 + this.mx * -10, (H - h) / 2 + dy + this.my * -8, w, h);
    }

    // the outline of the poured chocolate sheet: everything above `front`,
    // with drips hanging below it, each ending in a round, heavy drop
    pourPath(front, drips, grow, wob, bulbs = true) {
      const W = this.W, H = this.H, c = this.ctx;
      c.beginPath();
      c.moveTo(-2, -H * 2);
      c.lineTo(W + 2, -H * 2);
      const step = Math.max(4, W / 90);
      for (let x = W + 2; x >= -2; x -= step) c.lineTo(x, this.edge(x, front, wob));
      c.closePath();
      drips.forEach((d) => {
        const x = d.x * W, w = Math.max(7, d.w * W), L = d.l * H * grow * d.sp;
        if (L < 3) return;
        const y0 = this.edge(x, front, wob) - 8, r = w / 2;
        // same winding as the sheet, so the drip merges with it
        c.moveTo(x + r + 9, y0);
        c.bezierCurveTo(x + r + 1, y0 + 2, x + r * 0.8, y0 + 10, x + r * 0.78, y0 + 18);
        c.lineTo(x + r * 0.62, y0 + L);
        c.arc(x, y0 + L, r * 0.62, 0, Math.PI, false);
        c.lineTo(x - r * 0.78, y0 + 18);
        c.bezierCurveTo(x - r * 0.8, y0 + 10, x - r - 1, y0 + 2, x - r - 9, y0);
        c.closePath();
        if (bulbs && L > 14) { const br = r * 0.95; c.moveTo(x + br, y0 + L + br * 0.2); c.arc(x, y0 + L + br * 0.2, br, 0, Math.PI * 2, false); }
      });
    }
    edge(x, front, wob) {
      return front + Math.sin(x * 0.016 + wob) * 7 + Math.sin(x * 0.043 - wob * 1.3) * 3.5 + Math.sin(x * 0.11 + wob * 0.7) * 1.2;
    }

    draw(i, t) {
      const c = this.ctx, W = this.W, H = this.H;
      if (!W) return;
      const A = this.srcs[i], B = this.srcs[Math.min(this.n - 1, i + 1)];
      c.clearRect(0, 0, W, H);
      this.cover(A, 1.08 - t * 0.04, t * 24);
      if (t <= 0.001 || A === B) return;
      const drips = this.drips[i];
      const sheet = H * 0.3, maxDrip = H * 0.36;
      // the sheet of chocolate slides from above the window to below it (drips included)
      const front = -12 + t * (H + sheet + maxDrip + 24);
      const tail = front - sheet;
      const grow = smooth(0, 0.3, t);
      const wob = this.time * 1.4;

      // a soft shadow the chocolate casts on the photo just below it
      const sh = c.createLinearGradient(0, front - 6, 0, front + 46);
      sh.addColorStop(0, 'rgba(25,8,2,.55)'); sh.addColorStop(1, 'rgba(25,8,2,0)');
      c.fillStyle = sh; c.fillRect(0, front - 6, W, 52);

      // 1) the molten chocolate: a real photographed chocolate surface, carried down with the sheet
      c.save();
      this.pourPath(front, drips, grow, wob);
      c.clip('nonzero');
      const tex = this.tex;
      if (tex && tex.complete && tex.naturalWidth) {
        const s = W / tex.naturalWidth * 1.05, th = tex.naturalHeight * s;
        // the folds flow a little faster than the sheet, like real pouring chocolate
        const ty = tail - th * 0.12 + Math.sin(this.time * 0.35) * th * 0.06;
        c.drawImage(tex, -W * 0.025, Math.min(ty, tail - 20), W * 1.05, th);
        if (ty + th < front + maxDrip) c.drawImage(tex, -W * 0.025, ty + th - 1, W * 1.05, th);
      } else { c.fillStyle = '#4a2312'; c.fillRect(0, tail - 40, W, sheet + maxDrip + 80); }
      // depth: darker toward the heavy lower lip, a bright rim just above it
      const g = c.createLinearGradient(0, tail, 0, front + maxDrip);
      const fr = (front - tail) / (front + maxDrip - tail);
      g.addColorStop(0, 'rgba(30,10,3,.18)');
      g.addColorStop(Math.max(0, fr - 0.3), 'rgba(30,10,3,0)');
      g.addColorStop(Math.max(0, fr - 0.1), 'rgba(255,214,170,.10)');
      g.addColorStop(fr, 'rgba(30,10,3,.22)');
      g.addColorStop(1, 'rgba(30,10,3,.4)');
      c.fillStyle = g; c.fillRect(0, tail - 40, W, sheet + maxDrip + 80);
      // light running down each drip, and a glint on each drop
      drips.forEach((d) => {
        const x = d.x * W, r = Math.max(7, d.w * W) / 2, L = d.l * H * grow * d.sp;
        if (L < 10) return;
        const y0 = this.edge(x, front, wob) - 8;
        const lg = c.createLinearGradient(0, y0, 0, y0 + L);
        lg.addColorStop(0, 'rgba(255,220,180,0)'); lg.addColorStop(0.6, 'rgba(255,220,180,.32)'); lg.addColorStop(1, 'rgba(255,220,180,.05)');
        c.fillStyle = lg; c.beginPath(); c.ellipse(x - r * 0.32, y0 + L * 0.55, r * 0.13, L * 0.42, 0, 0, 6.283); c.fill();
        const br = r * 0.95, by = y0 + L + br * 0.2;
        const rg = c.createRadialGradient(x - br * 0.35, by - br * 0.4, 0, x - br * 0.35, by - br * 0.4, br * 0.6);
        rg.addColorStop(0, 'rgba(255,236,214,.85)'); rg.addColorStop(1, 'rgba(255,236,214,0)');
        c.fillStyle = rg; c.beginPath(); c.arc(x - br * 0.35, by - br * 0.4, br * 0.6, 0, 6.283); c.fill();
      });
      c.restore();
      // a wet highlight along the leading lip
      c.save();
      c.beginPath();
      for (let x = -2; x <= W + 2; x += 6) { const y = this.edge(x, front, wob) - 7; x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.strokeStyle = 'rgba(255,225,190,.22)'; c.lineWidth = 3; c.filter = 'blur(2px)'; c.stroke();
      c.restore();

      // 2) the next occasion appears where the sheet has slid past, with a thin film of chocolate left on it
      c.save();
      this.pourPath(tail, [], grow, wob + 0.5, false);
      c.clip('nonzero');
      this.cover(B, 1.16 - t * 0.12, (1 - t) * -30);
      const film = c.createLinearGradient(0, tail - 70, 0, tail + 10);
      film.addColorStop(0, 'rgba(60,24,8,0)'); film.addColorStop(0.75, 'rgba(60,24,8,.35)'); film.addColorStop(1, 'rgba(45,16,5,.75)');
      c.fillStyle = film; c.fillRect(0, tail - 70, W, 120);
      c.restore();
      // the thin trailing edge catches the light
      c.save();
      c.beginPath();
      for (let x = -2; x <= W + 2; x += 6) { const y = this.edge(x, tail, wob + 0.5); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.strokeStyle = 'rgba(255,215,175,.3)'; c.lineWidth = 1.5; c.stroke();
      c.restore();
    }

    tick(now) {
      const dts = Math.min(0.1, (now - this.lastT) / 1000), dt = dts * 60;
      this.lastT = now;
      if (!this.active) return;
      this.time += dts;
      const p = clamp((window.scrollY - this.top) / this.len);
      this.ps += (p - this.ps) * (reduce ? 1 : 1 - Math.pow(1 - 0.14, dt));
      this.mx += (this.tx - this.mx) * 0.08; this.my += (this.ty - this.my) * 0.08;
      const raw = this.ps * (this.n - 1);
      const i = Math.min(this.n - 2, Math.floor(raw));
      const t = smooth(0.18, 0.82, raw - i);          // each occasion holds still for a moment
      const pouring = t > 0.001 && t < 0.999;
      const tag = i + '|' + t.toFixed(4) + '|' + this.mx.toFixed(3) + '|' + this.my.toFixed(3);
      if (pouring || tag !== this.drawn) { this.draw(i, t); this.drawn = tag; }

      this.arch.style.transform = `perspective(1200px) rotateY(${(this.mx * 7).toFixed(2)}deg) rotateX(${(-this.my * 5).toFixed(2)}deg)`;
      this.ring.style.transform = `rotate(${(this.ps * 300).toFixed(2)}deg)`;
      this.list.forEach((b, k) => b.style.setProperty('--fill', clamp(raw - k + 1).toFixed(3)));

      const a = t > 0.5 ? i + 1 : i;
      if (a !== this.cur) {
        this.cur = a;
        this.infos.forEach((el, k) => el.classList.toggle('is-on', k === a));
        this.words.forEach((el, k) => el.classList.toggle('is-on', k === a));
        this.list.forEach((el, k) => el.classList.toggle('is-on', k === a));
        this.sec.style.setProperty('--tint', this.tints[a]);
        this.num.textContent = pad(a + 1);
        this.num.parentElement.classList.remove('is-flip'); void this.num.offsetWidth; this.num.parentElement.classList.add('is-flip');
        const pr = this.infos[a].querySelector('[data-count]');
        if (pr) this.count(pr);
      }
      this.sec.classList.toggle('is-pouring', pouring);
    }
  }

  window.HokkaiOccasions = Occasions;
})();
