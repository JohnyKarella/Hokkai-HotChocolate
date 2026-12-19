/* =============================================================
   HOKKAI — all words, prices and pictures live here.
   Edit this file to change any text, product or price;
   the page is built from it (assets/js/render.js).
============================================================= */
window.HOKKAI = {
  site: 'choc',
  // the "Ice Cream" button in the menu bar switches to the HOKKAI Ice Cream website.
  // Change this to the live address once both sites are online, e.g. 'https://hokkai.in/'
  iceCreamUrl: 'https://hokkai-ice-cream.onrender.com/',

  choc: {
    brand: 'HOKKAI Chocolate',
    hero: {
      tag: 'New', eyebrow: '100% pure cacao hot chocolate',
      title: 'Liquid <em>velvet,</em> poured slow.',
      text: '100% pure cacao powder, whisked slowly into steamed whole milk — in three intensities: 100%, 85% and 51%.',
      img: 'assets/img/choc-cup.jpg', pos: '50% 50%', alt: 'Milk and chocolate shavings pouring into a cup of HOKKAI hot chocolate',
      // the looping transparent film on the right of the hero
      video: { webm: 'assets/video/hero-pour.webm', frames: 'assets/video/hero-frames', count: 288, fps: 20, pingpong: false, poster: 'assets/video/hero-poster.webp' },
      marquee: 'Chocolat', badge: '100% pure cacao · 3 varieties', badgeMid: '100%',
      facts: [['100%', 'pure cacao powder'], ['3', 'varieties'], ['100·85·51', '% cacao']],
      cta: ['See the menu', '#choc-shop'],
    },
    highlights: {
      label: 'Single Origin', title: 'One cacao, <em>three ways</em>',
      origin: { label: 'Origin Variety', place: 'VENEZUELA' },
      pure: { big: '100%', small: 'Pure cacao powder', text: 'Nothing but cacao — no fillers, no added flavour, no shortcuts. Whisked into steamed whole milk, cup by cup.', img: 'assets/img/choc-cacao.jpg' },
      varieties: [
        { pct: 100, name: 'Intense', text: 'Bold, deep and unsweetened — for true dark lovers.' },
        { pct: 85, name: 'Rich', text: 'Round and balanced, gently sweet. Our signature.' },
        { pct: 51, name: 'Smooth', text: 'Mellow, milky and comforting — loved by kids.' },
      ],
    },
    story: {
      label: 'The HOKKAI chocolat',
      title: 'Where cacao meets <em>granite</em>',
      quote: '“We don’t buy chocolate. We roast the beans, crack them, and grind them between stone wheels for three days — then we pour it.”',
      img: 'assets/img/choc-pour.jpg',
    },
    process: {
      label: 'The process', giant: 'Bean<br/><em>to cup</em>',
      intro: 'Six patient steps between a ripe cacao pod and the cup in your hands. Scroll to play the film.',
      hint: 'Walk with scroll, touch, arrow keys or WASD — or jump with Previous / Next',
      stackTitle: 'Six steps.<br/><em>One cup.</em>',
      details: {
        title: 'The <em>details.</em>',
        specs: [
          ['Cacao', '100% pure powder'], ['Varieties', '100% · 85% · 51%'], ['Milk', 'Whole, steamed'],
          ['Serve at', '68 °C'], ['Sugar', 'Raw cane only'], ['Made', 'Bengaluru, daily'],
        ],
      },
      cta: { title: 'Hold it <em>warm.</em>', text: 'Poured to order, every evening.', btn: 'See the menu', href: '#choc-shop' },
      stages: [
        { title: 'The Pod', line: 'Ripe Venezuelan cacao, opened by hand.', stat: ['1', 'single origin'] },
        { title: 'The Nibs', line: 'Fermented, sun-dried, roasted and cracked.', stat: ['135 °C', 'slow roast'] },
        { title: 'Stone-Ground', line: 'Granite wheels turn the nibs into liquid cacao.', stat: ['72 hrs', 'on stone'] },
        { title: 'Shaved', line: 'Set, then shaved into fine dark curls.', stat: ['100%', 'pure cacao'] },
        { title: 'The Pour', line: 'Whisked into steamed milk — 100, 85 or 51%.', stat: ['3', 'varieties'] },
        { title: 'Ready to Sip', line: 'Shavings on top. Hold it warm.', stat: ['300 ml', 'per cup'] },
      ],
    },
    // "Take home" — the product showcase (assets/js/flavour-showcase.js). Edit products here.
    // image: a cut-out photo (transparent PNG/WebP, product standing at the bottom of the frame)
    shop: {
      label: 'Take home', title: 'The pour, <em>for your kitchen</em>',
      products: [
        { id: 'signature-85', name: 'Signature 85%', headline: 'Signature', category: 'House Signature · 85% cacao', price: 280, size: '250 ml cup',
          background: '#6b3a24', text: '#fff1dc', tagline: 'Deep. Round. Velvety.',
          description: 'Our 85% single-origin Venezuelan cacao whisked into steamed whole milk and served in fine porcelain — the cup that made HOKKAI.',
          ingredients: '85% Venezuelan cacao, whole milk, raw cane sugar.', image: 'assets/img/products/signature.webp' },
        { id: 'velvet-51', name: 'Velvet Cacao 51%', headline: 'Velvet', category: 'Smooth · 51% cacao', price: 240, size: '300 ml glass',
          background: '#a0675a', text: '#fff4ea', tagline: 'Mellow. Milky. Comforting.',
          description: 'Our gentlest pour: 51% cacao, slow-steamed milk and a dusting of cocoa on the rim. Soft enough for kids, rich enough for you.',
          ingredients: '51% Venezuelan cacao, whole milk, raw cane sugar, cocoa dust.', image: 'assets/img/products/velvet.webp' },
        { id: 'dark-100', name: '100% Dark Pour', headline: 'Dark', category: 'Intense · 100% cacao', price: 320, size: '200 ml cup',
          background: '#3e4a3b', text: '#f6ecdc', tagline: 'Bold. Bittersweet. Unsweetened.',
          description: 'Pure 100% cacao, thick enough to coat a spoon, with a few shards of stone-ground chocolate on the side. For true dark lovers.',
          ingredients: '100% Venezuelan cacao, whole milk. No added sugar.', image: 'assets/img/products/dark.webp' },
        { id: 'cocoa-cream', name: 'Cocoa Cream Mug', headline: 'Cream', category: 'Classic · 85% cacao', price: 300, size: '320 ml mug',
          background: '#2f4a50', text: '#fff2e2', tagline: 'Frothy. Creamy. Classic.',
          description: 'A tall glass mug of frothy hot chocolate under a cloud of whipped cream and a snowfall of cocoa.',
          ingredients: '85% cacao, whole milk, fresh cream, cocoa powder.', image: 'assets/img/products/cream.webp' },
        { id: 'marshmallow-melt', name: 'Marshmallow Melt', headline: 'Melt', category: 'Kids\u2019 favourite · 51% cacao', price: 290, size: '250 ml mug',
          background: '#d9733f', text: '#fff6ec', tagline: 'Soft. Sweet. Gooey.',
          description: 'Hand-cut vanilla marshmallows melting slowly into our 51% hot chocolate, finished with a pinch of cinnamon.',
          ingredients: '51% cacao, whole milk, vanilla marshmallows, cinnamon.', image: 'assets/img/products/marshmallow.webp' },
        { id: 'spiced-cinnamon', name: 'Spiced Cinnamon', headline: 'Spiced', category: 'Winter special · 85% cacao', price: 310, size: '300 ml glass',
          background: '#7a4126', text: '#fff0de', tagline: 'Warm. Spiced. Fragrant.',
          description: 'Ceylon cinnamon, star anise and orange peel steeped in milk, then whisked with 85% cacao and crowned with cocoa foam.',
          ingredients: '85% cacao, whole milk, cinnamon, star anise, orange peel.', image: 'assets/img/products/cinnamon.webp' },
        { id: 'cookie-crumble', name: 'Cookie Crumble', headline: 'Crumble', category: 'Indulgent · 51% cacao', price: 360, size: '400 ml jar',
          background: '#c48f95', text: '#2c1710', tagline: 'Loaded. Crunchy. Indulgent.',
          description: 'A jar of hot chocolate with a ganache-dipped rim, sprinkles, cream, chocolate cookies and a chocolate stick — dessert in a mug.',
          ingredients: '51% cacao, whole milk, cream, chocolate cookies, white & dark sprinkles.', image: 'assets/img/products/cookie.webp' },
      ],
    },
    occasions: {
      label: 'Occasions', title: 'A warm cup for <em>every evening</em>',
      items: [
        { name: 'Winter Evening for Two', word: 'Evenings', kicker: 'For two', tint: '#f1d2b4', text: 'Two Signature cups, a plate of sea-salt cookies and the corner table by the window.', from: '₹ 650', img: 'assets/img/p/choc-cloud.jpg', pos: '50% 50%' },
        { name: 'Hot Chocolate Bar', word: 'Celebrate', kicker: 'Weddings & offices', tint: '#e9c49b', text: 'Our pour station at your wedding or office — three chocolates, toppings and a barista.', from: '₹ 9,500', img: 'assets/img/p/choc-molten.jpg', pos: '50% 50%' },
        { name: 'The Gift Tin', word: 'Gifting', kicker: 'Keepsake tin', tint: '#f3dcc2', text: 'Drinking chocolate, a bar and dark drops in a keepsake tin, with a handwritten card.', from: '₹ 1,250', img: 'assets/img/choc-conche.jpg', pos: '50% 50%' },
      ],
    },
    footer: {
      say: 'Stay <em>warm.</em>',
      kicker: 'Visit · Sip · Gift',
      bg: 'assets/img/p/choc-bars.jpg',
      cards: [['assets/img/p/choc-cloud.jpg', 'Chocolate Cloud'], ['assets/img/choc-cup.jpg', 'Signature · 80%'], ['assets/img/choc-bar.jpg', 'Stone-Ground Bar']],
      ribbon: ['100% pure cacao powder', 'Single origin · Venezuela', '100% · 85% · 51%', 'Whisked to order'],
      line: 'Poured to order every evening. Take a corner table, carry a tin home, or bring the chocolate bar to your celebration.',
      blurb: '100% pure cacao powder in three intensities — 100%, 85% and 51% — whisked slowly into whole milk.',
      news: 'Your email, for new pours',
      thanks: 'Lovely — your first cup is on us.',
      hint: 'Tap anywhere to drop a truffle',
      clear: 'Clear the tray',
      open: 'Pouring today · 4 pm – 11 pm · Bengaluru',
      insta: '@hokkai.chocolat',
    },
  },

  contact: { phone: '+91 00000 00000', tel: '+910000000000', email: 'hello@hokkai.in', place: 'HOKKAI Parlour, Bengaluru', address: 'Karnataka, India' },
};
