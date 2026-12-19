/* =============================================================
   HOKKAI Hot Chocolate — builds the page
   from assets/js/content.js
============================================================= */
(function () {
  const C = window.HOKKAI;
  const pad = (n) => String(n).padStart(2, '0');
  const ICONS = {
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';


  /* a living wave edge (hero bottom / footer top). Each layer is twice as wide
     as the screen and repeats every half, so sliding it by -50% loops forever. */
  function wavePath(period, amp, base, H) {
    let d = `M0 ${base}`;
    for (let x = 0; x < 2880; x += period) {
      const h = period / 2;
      d += ` Q ${x + h / 2} ${base - amp} ${x + h} ${base} Q ${x + h * 1.5} ${base + amp} ${x + period} ${base}`;
    }
    return d + ` V ${H} H 0 Z`;
  }
  function wave(cls) {
    const H = 120;
    const L = [[1440, 16, 52], [960, 13, 66], [720, 10, 80]];
    return `<div class="wave ${cls}" aria-hidden="true">${L.map(([per, amp, base], i) =>
      `<svg class="wave__l wave__l${i + 1}" viewBox="0 0 2880 ${H}" preserveAspectRatio="none"><path d="${wavePath(per, amp, base, H)}"/></svg>`).join('')}</div>`;
  }

  function hero(k, d) {
    const h = d.hero;
    const word = `<span>${h.marquee}</span>`.repeat(4);
    const badge = h.badge + ' · ';
    return `
<section class="hero hero--${k}" id="${k}-top" data-hero>
  <div class="hero__bg" aria-hidden="true"><i class="hero__blob b1"></i><i class="hero__blob b2"></i><i class="hero__blob b3"></i><i class="hero__grain"></i></div>
  <div class="hero__marquee" aria-hidden="true"><div>${word}${word}</div></div>
  <div class="hero__media">
    <div class="hvid" data-hvid role="img" aria-label="${h.alt}">
      <i class="hvid__glow" aria-hidden="true"></i>
      <video class="hvid__v" muted playsinline loop autoplay preload="auto" disablepictureinpicture aria-hidden="true" data-webm="${h.video.webm}"></video>
      <canvas class="hvid__c" aria-hidden="true" data-frames="${h.video.frames}" data-count="${h.video.count}" data-fps="${h.video.fps}" data-pingpong="${h.video.pingpong ? 1 : 0}"></canvas>
      <img class="hvid__poster" src="${h.video.poster}" alt="" aria-hidden="true"/>
      <i class="hvid__shadow" aria-hidden="true"></i>    </div>
  </div>
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <p class="pilltag" data-rise><span class="tag">${h.tag}</span>${h.eyebrow}</p>
      <h1 class="display display--bold" data-rise>${h.title}</h1>
      <p class="lead" data-rise>${h.text}</p>
      <div class="actions" data-rise>
        <a class="btn btn--dark btn--lg" href="${h.cta[1]}" data-jump>${h.cta[0]} ${arrow}</a>
      </div>
      <ul class="hero__facts" data-rise>${h.facts.map((f) => `<li><strong>${f[0]}</strong><span>${f[1]}</span></li>`).join('')}</ul>
    </div>
  </div>
  <div class="hero__badge" aria-hidden="true">
    <svg viewBox="0 0 120 120"><defs><path id="hb-${k}" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"/></defs><text><textPath href="#hb-${k}" textLength="286" lengthAdjust="spacing">${badge}</textPath></text></svg>
    <span>${h.badgeMid}</span>
  </div>
  <div class="hero__scroll" aria-hidden="true"><span></span>Scroll</div>
  ${wave('wave--hero')}
</section>`;
  }

  const HI = {
    scoop: '<circle cx="12" cy="8.5" r="5"/><path d="M7.6 11 12 21l4.4-10"/><path d="M9.5 6.5c.8-.9 2-1.3 3.2-1"/>',
    drop: '<path d="M12 3.5c3.4 4.3 5.5 7.4 5.5 10a5.5 5.5 0 0 1-11 0c0-2.6 2.1-5.7 5.5-10Z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.4 2.3"/>',
    milk: '<path d="M8.5 3.5h7M9 3.5v3L6.5 10v10.5h11V10L15 6.5v-3"/><path d="M6.5 13.5c2-1 3.5 1 5.5 0s3.5-1 5.5 0"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
  };
  const num = (big) => {
    // "85 g" → counts up from 0; words stay as they are
    const m = String(big).match(/^(\d+)(.*)$/);
    return m ? `<span class="js-count" data-to="${m[1]}">0</span>${m[2]}` : big;
  };

  function promise(k, d) {
    const h = d.highlights;
    if (!h) return '';
    const V = h.varieties;
    return `
<section class="promise promise--choc" id="${k}-promise" data-promise="choc">
  <div class="promise__bg" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap promise__grid">
    <div class="promise__copy">
      <div class="promise__head" data-reveal>
        <p class="sorigin" aria-label="${h.label}">
          <span class="sorigin__bean" aria-hidden="true"><svg viewBox="0 0 40 40"><defs><radialGradient id="beanG" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#a5643b"/><stop offset=".55" stop-color="#5e2f17"/><stop offset="1" stop-color="#2c140a"/></radialGradient></defs><ellipse cx="20" cy="20" rx="11" ry="16" fill="url(#beanG)"/><path d="M20 5.5c-3.6 4.6-3.6 24.4 0 29" fill="none" stroke="#2a1309" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="15.5" cy="13" rx="2.4" ry="4.6" fill="#fff" opacity=".18"/></svg><i></i><i></i><i></i></span>
          <b class="sorigin__word">${h.label}</b>
          <svg class="sorigin__drip" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h240v6c-8 0-10 3-12 9-2 7-8 7-9 0-1-6-4-8-12-8H120c-6 0-8 2-9 10s-3 18-7 18-6-10-7-18-3-10-10-10H52c-6 0-8 3-9 7-1 5-6 5-7 0s-3-7-9-7H0Z"/></svg>
        </p>
        <h2 class="h2">${h.title}</h2>
      </div>
      <div class="ppure" data-reveal>
        <b class="ppure__big"><span class="js-count" data-to="100">0</span><small>%</small></b>
        <div><p class="ppure__small">${h.pure.small}</p><p class="ppure__text">${h.pure.text}</p></div>
      </div>
      <div class="pvars" role="tablist" aria-label="Choose a variety" data-reveal>
        ${V.map((v, i) => `
        <button class="pvar${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-pvar="${i}" style="--p:${v.pct}">
          <b class="pvar__pct">${v.pct}<small>%</small></b>
          <span class="pvar__txt"><strong>${v.name}</strong><small>${v.text}</small></span>
          <i class="pvar__bar" aria-hidden="true"></i>
        </button>`).join('')}
      </div>
    </div>
    <div class="promise__visual promise__visual--cup" data-reveal>
      <div class="promise__disc" aria-hidden="true"></div>
      <div class="pbig" aria-hidden="true">${V.map((v, i) => `<span class="${i === 0 ? 'is-on' : ''}">${v.pct}%</span>`).join('')}</div>
      <figure class="pchip c1" aria-hidden="true"><img src="assets/img/choc-cacao.jpg" alt="" loading="lazy"/></figure>
      <div class="porigin">
        <span class="porigin__pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg></span>
        <span class="porigin__txt"><small>${h.origin.label}</small><b>: ${h.origin.place.split('').map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')}</b></span>
      </div>
      <div class="pelems" aria-hidden="true">
        <img class="pel pel--pod" src="assets/img/elements/cacao-pod.webp" alt="" loading="lazy"/>
        <img class="pel pel--beans" src="assets/img/elements/cacao-beans.webp" alt="" loading="lazy"/>
        <img class="pel pel--nib" src="assets/img/elements/cacao-nib.webp" alt="" loading="lazy"/>
        <img class="pel pel--nib2" src="assets/img/elements/cacao-nib.webp" alt="" loading="lazy"/>
        <img class="pel pel--curl" src="assets/img/elements/shaving-1.webp" alt="" loading="lazy"/>
        <img class="pel pel--curl2" src="assets/img/elements/shaving-2.webp" alt="" loading="lazy"/>
        <i class="pel-dust"></i><i class="pel-dust"></i><i class="pel-dust"></i><i class="pel-dust"></i><i class="pel-dust"></i>
      </div>
      <figure class="pchip c2" aria-hidden="true"><img src="assets/img/choc-bar.jpg" alt="" loading="lazy"/></figure>
      <div class="pmug">
        <svg class="pmug__steam" viewBox="0 0 200 160" aria-hidden="true"><path d="M60 150c-14-18 14-28 0-48s10-30 0-44"/><path d="M100 146c-14-18 14-28 0-48s10-30 0-44"/><path d="M140 150c-14-18 14-28 0-48s10-30 0-44"/></svg>
        <img class="pmug__img" src="assets/img/p/choc-mug-cut.webp" alt="A glass mug of HOKKAI hot chocolate topped with cocoa cream and chocolate shavings" loading="lazy"/>
        <i class="pmug__shadow" aria-hidden="true"></i>
      </div>
      <p class="pcup__tag" aria-live="polite"><b>${V[0].pct}%</b> ${V[0].name}</p>
    </div>
  </div>
</section>`;
  }

  /* ---------- the process: a full-screen walk-through, like the hall ---------- */
  // each step of the making becomes a station you walk past (see content.js → process)
  window.HOKKAI_PROC_ITEMS = window.HOKKAI_PROC_ITEMS || {};
  function procItems(k, d) {
    const p = d.process;
    return p.stages.map((s, i) => ({
      slug: `step-${i + 1}`, name: s.title, cat: `Step ${pad(i + 1)}`, year: s.stat.join(' '), price: s.stat[0],
      img: `assets/img/process/${k}-${pad(i + 1)}.jpg`, ratio: '16/9', line: s.line, stat: s.stat,
    }));
  }
  // the process film: frames of your process video, played by scrolling
  const FILM = { choc: { frames: 362, from: 0, fps: 30 } };
  function proc(k, d) {
    const p = d.process, items = procItems(k, d), N = items.length;
    window.HOKKAI_PROC_ITEMS[k] = items;
    const secs = (FILM[k].frames - FILM[k].from) / FILM[k].fps;
    return `
<section class="pz pz--${k}" id="${k}-process" data-pz="${k}" style="--n:${N};--film:${Math.round(secs * 64)}vh;--film-m:${Math.round(secs * 54)}svh">
  <div class="pz__stage">
    <div class="pz__floats" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((n) => `<figure class="pz__float f${n}"><img alt="" src="${items[(n + 1) % N].img}"/></figure>`).join('')}</div>
    <div class="pz__win"><canvas class="pz__canvas" role="img" aria-label="${p.label}: ${items.map((it) => it.name).join(', ')}"></canvas><i class="pz__ring" aria-hidden="true"></i><i class="pz__bar" aria-hidden="true"></i></div>
    <div class="pz__shade" aria-hidden="true"></div>
    <p class="pz__load" aria-hidden="true"><span>Loading the film</span><b>0%</b></p>
    <div class="pz__intro">
      <p class="label">${p.label}</p>
      <h2 class="pz__headline">${p.giant.replace('<br/>', ' ')}</h2>
      <p class="pz__introtext">${p.intro}</p>
      <p class="pz__cue"><span></span>Scroll to play the film</p>
    </div>
    <article class="pz__card" aria-live="polite">
      <p class="pz__num"><b class="js-pz-num">01</b> / ${pad(N)}</p>
      <h3 class="pz__title js-pz-title">${items[0].name}</h3>
      <p class="pz__line js-pz-line">${items[0].line}</p>
      <p class="pz__stat"><strong class="js-pz-stat">${items[0].stat[0]}</strong> <span class="js-pz-stat2">${items[0].stat[1]}</span></p>
    </article>
    <ol class="pz__steps">${items.map((it, i) => `<li><button data-pz-go="${i}" aria-label="Step ${pad(i + 1)}: ${it.name}"><i></i><span>${pad(i + 1)} ${it.name}</span></button></li>`).join('')}</ol>
  </div>
</section>`;
  }

  /* ---------- Take home: the product showcase (from flavour-showcase, now hot chocolate + cart) ---------- */
  function shop(k, d) {
    const s = d.shop, p = s.products[0];
    const close = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    const bag = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
    return `
<section class="flavour-showcase" id="${k}-shop" aria-roledescription="carousel" aria-label="HOKKAI hot chocolate — take home">
  <div class="flavour-showcase__top">
    <p class="flavour-showcase__kicker">${s.label}</p>
    <h2 class="flavour-showcase__title">${s.title}</h2>
  </div>
  <h2 class="flavour-showcase__headline" aria-hidden="true"><span class="flavour-showcase__headline-text">${p.headline}</span></h2>
  <div class="flavour-showcase__steam" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="flavour-showcase__stage" aria-hidden="true"></div>
  <div class="flavour-showcase__info" aria-live="polite">
    <p class="flavour-showcase__cat">${p.category}</p>
    <h3 class="flavour-showcase__name">${p.name}</h3>
    <p class="flavour-showcase__tagline">${p.tagline}</p>
    <p class="flavour-showcase__desc">${p.description}</p>
    <p class="flavour-showcase__price"><b data-fs-price>₹ ${p.price}</b> <small data-fs-size>${p.size}</small></p>
  </div>
  <div class="flavour-showcase__controls">
    <div class="flavour-showcase__nav">
      <button type="button" class="flavour-showcase__arrow" data-fs-prev aria-label="Previous product">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
      </button>
      <button type="button" class="flavour-showcase__arrow" data-fs-next aria-label="Next product">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </button>
      <p class="flavour-showcase__counter" aria-label="Product 1 of ${s.products.length}"><span data-fs-current>01</span> / <span data-fs-total>${pad(s.products.length)}</span></p>
    </div>
    <div class="flavour-showcase__buy">
      <button type="button" class="flavour-showcase__cta" data-fs-open aria-haspopup="dialog">Details <span aria-hidden="true">↗</span></button>
      <button type="button" class="flavour-showcase__cta flavour-showcase__cta--solid" data-fs-add>${bag}<span>Add to cart</span></button>
    </div>
  </div>
  <div class="flavour-showcase__thumbs" role="tablist" aria-label="Choose a hot chocolate">${s.products.map((q, i) => `<button type="button" role="tab" data-fs-go="${i}" aria-label="${q.name}"><img src="${q.image}" alt="" loading="lazy"/></button>`).join('')}</div>

  <dialog class="flavour-showcase__dialog" aria-labelledby="fs-dialog-title">
    <div class="flavour-showcase__dialog-card">
      <div class="flavour-showcase__portrait"><img src="${p.image}" alt="" class="flavour-showcase__portrait-img"></div>
      <div class="flavour-showcase__dialog-body">
        <p class="flavour-showcase__dialog-cat">${p.category}</p>
        <h3 class="flavour-showcase__dialog-title" id="fs-dialog-title">${p.name}</h3>
        <p class="flavour-showcase__dialog-tagline">${p.tagline}</p>
        <p class="flavour-showcase__dialog-desc"></p>
        <p class="flavour-showcase__dialog-label">Ingredients</p>
        <p class="flavour-showcase__dialog-ingredients"></p>
        <div class="flavour-showcase__dialog-buy">
          <div class="flavour-showcase__qty"><button type="button" data-fs-qty="-1" aria-label="One less">−</button><output data-fs-qtyv>1</output><button type="button" data-fs-qty="1" aria-label="One more">+</button></div>
          <button type="button" class="flavour-showcase__dialog-add" data-fs-dadd>${bag}<span>Add to cart · <b data-fs-dprice>₹ ${p.price}</b></span></button>
        </div>
      </div>
      <button type="button" class="flavour-showcase__close" data-fs-close aria-label="Close product details">${close}</button>
    </div>
  </dialog>
</section>`;
  }

  /* ---------- Occasions: a chocolate pour wipes from one occasion to the next ---------- */
  function occasions(k, d) {
    const o = d.occasions, n = o.items.length;
    const split = (t) => t.split(' ').map((w, i) => `<span class="w"><span style="--w:${i}">${w}</span></span>`).join(' ');
    const ring = o.items.map((it) => it.word).join(' · ') + ' · ';
    return `
<section class="occ2" id="${k}-occasions" data-occ style="--n:${n}">
  <div class="occ2__pin">
    <div class="occ2__tint" aria-hidden="true"></div>
    <div class="occ2__words" aria-hidden="true">${o.items.map((it, i) => `<span data-i="${i}">${it.word}</span>`).join('')}</div>
    <div class="occ2__grid wrap">
      <div class="occ2__copy">
        <p class="label pill">${o.label}</p>
        <h2 class="h2 occ2__title">${o.title}</h2>
        <div class="occ2__infos">
          ${o.items.map((it, i) => `
          <div class="oinfo2" data-i="${i}">
            <p class="oinfo2__num"><span>${pad(i + 1)}</span> / ${pad(n)} · ${it.kicker}</p>
            <h3 class="h3 oinfo2__name">${split(it.name)}</h3>
            <p class="oinfo2__text">${it.text}</p>
            <div class="oinfo2__foot">
              <div class="oinfo2__price"><small>From</small><strong data-count="${it.from.replace(/[^0-9]/g, '')}">${it.from}</strong></div>
              <button class="btn btn--dark btn--sm" data-open="enquiry" data-product="${it.name}">Plan this ${arrow}</button>
            </div>
          </div>`).join('')}
        </div>
        <ol class="occ2__list">${o.items.map((it, i) => `<li><button data-occ-go="${i}"><b>${pad(i + 1)}</b><span>${it.name}</span><i></i></button></li>`).join('')}</ol>
      </div>
      <div class="occ2__stage">
        <svg class="occ2__ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="occRing" d="M100 100m-88 0a88 88 0 1 1 176 0a88 88 0 1 1 -176 0"/></defs><text><textPath href="#occRing" textLength="548" lengthAdjust="spacing">${(ring + ring).toUpperCase()}</textPath></text></svg>
        <div class="occ2__arch">
          <canvas class="occ2__cv" role="img" aria-label="${o.items.map((it) => it.name).join(', ')}"></canvas>
          ${o.items.map((it, i) => `<img class="occ2__src" data-i="${i}" src="${it.img}" alt="" style="object-position:${it.pos}"/>`).join('')}
          <span class="occ2__gloss" aria-hidden="true"></span>
        </div>
        <div class="occ2__steam" aria-hidden="true"><i></i><i></i><i></i></div>
        <p class="occ2__big" aria-hidden="true"><span class="js-occ-num">01</span></p>
      </div>
    </div>
  </div>
</section>`;
  }

  const SOCIAL = {
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
    wa: '<path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6Z"/><path d="M9.2 8.6c.2 2.9 2.9 5.7 6 6l1-1.2-1.9-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-1.9Z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
  };
  const sico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${SOCIAL[k]}</svg>`;

  function footer(k, d) {
    const f = d.footer, ct = C.contact;
    const wa = `https://wa.me/${ct.tel.replace(/[^0-9]/g, '')}`;
    const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ct.place)}`;
    const star = '<i class="foot__star" aria-hidden="true">✦</i>';
    const run = f.ribbon.map((t) => `<span>${t}</span>${star}`).join('');
    return `
<footer class="foot foot--${k}" data-foot="${k}">
  <div class="foot__bg" aria-hidden="true"><img src="${f.bg}" alt="" loading="lazy" data-px-in="0.12"/><i class="foot__glow g1"></i><i class="foot__glow g2"></i></div>
  ${wave('wave--foot')}
  <div class="foot__ribbon" aria-label="${f.ribbon.join(', ')}"><div class="foot__run" aria-hidden="true">${run}${run}${run}</div></div>
  <div class="foot__card wrap">
    <div class="foot__main" data-reveal>
      <h2 class="foot__say">${f.say}</h2>
      <div class="foot__act">
        <button class="fbtn fbtn--solid" data-open="enquiry">Make an enquiry ${arrow}</button>
        <a class="fbtn" href="${wa}" target="_blank" rel="noopener">${sico('wa')} WhatsApp</a>
      </div>
      <div class="foot__info">
      <div><h6>Find Us</h6><a class="flink" href="${map}" target="_blank" rel="noopener">${ct.place}</a><p class="foot__hours"><i class="foot__live"></i>${f.open.replace(/ · Bengaluru$/, '')}</p></div>
      <div><h6>Say hello</h6><a class="flink" href="tel:${ct.tel}">${ct.phone}</a><a class="flink" href="mailto:${ct.email}">${ct.email}</a></div>
      </div>
    </div>
    <div class="foot__stack" data-reveal aria-hidden="true">
      ${f.cards.map(([img, name], i) => `<figure class="foot__polaroid p${i}"><img src="${img}" alt="" loading="lazy"/><figcaption>${name}</figcaption></figure>`).join('')}
      <span class="foot__sticker">100%<small>pure cacao</small></span>
    </div>
  </div>
  <div class="foot__bar wrap">
    <a href="#${k}-top" class="foot__logo" data-jump aria-label="HOKKAI — back to top">
      <img src="assets/img/brand/hokkai-logo-light.png" alt="HOKKAI Gelato" width="640" height="166" loading="lazy"/>
    </a>
    <nav class="foot__social" aria-label="HOKKAI elsewhere">
      <a href="#" target="_blank" rel="noopener" aria-label="Instagram ${f.insta}">${sico('insta')}</a>
      <a href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${sico('wa')}</a>
      <a href="mailto:${ct.email}" aria-label="Email ${ct.email}">${sico('mail')}</a>
      <a href="${map}" target="_blank" rel="noopener" aria-label="Find us — ${ct.place}">${sico('pin')}</a>
    </nav>
    <p class="foot__copy">© <span class="js-year"></span> ${d.brand}</p>
  </div>
</footer>`;
  }

  const root = document.getElementById('worlds');
  const k = C.site, d = C[k];
  root.innerHTML = `<main class="world" id="${k}" data-world="${k}">
      ${hero(k, d)}${promise(k, d)}${proc(k, d)}${shop(k, d)}${occasions(k, d)}${footer(k, d)}
    </main>`;
  document.querySelectorAll('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
