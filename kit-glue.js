/* Painterly: hands the page to snicker-kit, the shared snicker02 desktop controls (loaded from the site root).
   Each panel group becomes a kit section (a floating palette on desktop, a tab on phones). The kit turns every
   slider, checkbox, select and color into a compact field that drives the original input, so main.js keeps
   working as it is. The kit's top bar drives Open, the painting styles, Randomize, Apply, Shelf and Export.
   MIT License, Copyright (c) 2026 Brad Stefanov (snicker02) */
const $ = (id) => document.getElementById(id);
if (!window.SnickerKit) {
  document.body.insertAdjacentHTML('afterbegin', '<p style="padding:30px;font:15px system-ui;color:#ddd;background:#111;margin:0">The shared controls (snicker-kit.js) did not load from snicker02.github.io.</p>');
} else {
  const ICONS = { 'Brush': 'brush', 'Stroke layout': 'warp', 'Paint body': 'layers', 'Line work': 'curve', 'Surface': 'post', 'Color': 'color', 'Output': 'render' };
  const sections = [...document.querySelectorAll('aside > .group')].map((g, i) => {
    const t = g.querySelector(':scope > h3').textContent.trim();
    return { id: 'g' + i, title: t, icon: ICONS[t] || 'dot', el: g };
  });
  const styles = [...document.querySelectorAll('#presets button')].map((b) => ({ name: b.textContent.trim(), run: () => b.click() }));
  const P = window.painterly;
  const kit = window.SnickerKit.create({
    app: 'Painterly', version: '2.0.0',
    viewer: $('stage'),
    sections,
    presets: styles, presetFiles: false,
    actions: {
      open: () => $('fileIn').click(),
      random: () => $('btnRandom').click(),
      reset: () => { const b = styles.find((s) => s.name === 'Van Gogh') || styles[0]; if (b) b.run(); },
      shelf: window.SnickerShelf ? () => $('shelfBtn').click() : null
    },
    export: {
      formats: ['png', 'jpg', 'webp'],
      source: () => (P && P.hasImage() ? P.size() : null),
      run: (o) => {
        if (!P || !P.hasImage()) { kit.toast('Open an image first'); return; }
        P.download(o); kit.toast('Exported ' + o.w + ' × ' + o.h + ' ' + o.ext.toUpperCase());
      }
    },
    about: 'Paints a photo with real, oriented brush strokes. Pick a style from Presets, design your own brush under Brush, and change any setting: drag a value left or right, and the palette fades so you can see the painting. Export saves at the process resolution (Output) or a size you pick.'
  });
  kit.addTop($('applyBtn'));
  // the old frame: its header buttons stay (main.js uses them), out of sight
  document.querySelector('body > header:not(.sk-top)').hidden = true;
  document.querySelector('body > main').hidden = true;
  window.__kit = kit;
}
