HOKKAI Chocolat — Hot Chocolate website (v2.9, Dec 2026)
=====================================================
Open index.html through a local server (e.g. VS Code "Live Server") or host the folder.
It also opens by double-clicking index.html.

Page flow
  1. Hero         – original warm gradient hero (blobs, moving "Chocolat" outline text, text rise-in)
                    with your "download (4)" cup film on a TRANSPARENT background (backdrop removed).
                    It plays forwards and loops forever; the end dissolves back into the empty cup.
                    assets/video/hero-pour.webm   (Chrome, Edge, Firefox, Android — 30 fps)
                    assets/video/hero-frames/     (same film as 288 frames at 20 fps, Safari / iPhone / iPad)
                    assets/video/hero-poster.webp (first frame, shown while it loads)
  2. Single Origin – "Origin Variety : VENEZUELA", cacao pod / beans / nibs / shavings,
                    varieties 100% · 85% · 51%
  3. The process  – your "download (2)" film as 362 frames; it does NOT autoplay —
                    scrolling is the playhead (down = forwards, up = backwards).
                    Frames: assets/video-frames/choc (desktop) + choc_m (upright phones)
  4. Take home    – product showcase (from flavour-showcase) with 7 hot chocolates,
                    Details pop-up with quantity, and Add to cart.
  5. Occasions    – "the pour": a sheet of real molten chocolate (photographed texture,
                    assets/img/choc-flow.jpg) with heavy glossy drips slides over an arched window
                    and reveals each occasion as you scroll.
  6. Footer       – "Find Us" (was "Visit"). Background photo is now a hot chocolate pour
                    (assets/img/p/choc-bars.jpg) instead of the grinder — change it in
                    content.js → choc.footer.bg

Floating background elements: removed in v2.9 (none anywhere on the page).

v2.7 fix: clicking anywhere on the page no longer opens the browser autofill box —
the closed Enquiry pop-up was invisible but still clickable. (assets/css/v2.css end + assets/js/enquiry.js end)
