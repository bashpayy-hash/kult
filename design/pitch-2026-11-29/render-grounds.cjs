// One ground per slide: flat colour + its own Kazakh motif, tone-on-tone, in its own place.
// The paper/gouache scan goes on top afterwards (tex2.py).
const { chromium } = require('playwright');
const fs = require('fs');
const S = '/tmp/claude-0/-home-user-kult/5858bc0f-3e4d-5e77-8948-2106509399a1/scratchpad/pitch2';
const M = {}; for (const n of ['unit', 'rosette', 'corner', 'scroll', 'tumar', 'tree', 'shanyrak']) M[n] = JSON.parse(fs.readFileSync(`${S}/orn/${n}.json`));
const cfg = JSON.parse(fs.readFileSync(S + '/grounds.json'));
const motif = (o, fill) => {
  if (o.m === 'band') { // running border; dir h or v, starts at (x,y), thickness th, length len
    const u = M.unit, th = o.th, uw = u.w * th / u.h, len = o.len || (o.dir === 'v' ? 1080 : 1920);
    const pat = `<pattern id="p${o.x}${o.y}" width="${uw}" height="${th}" patternUnits="userSpaceOnUse"><path fill="${fill}" fill-rule="evenodd" transform="scale(${th / u.h})" d="${u.d}"/></pattern>`;
    const rect = `<rect width="${len}" height="${th}" fill="url(#p${o.x}${o.y})"/>`;
    const tf = o.dir === 'v' ? `translate(${o.x + th},${o.y}) rotate(90)` : `translate(${o.x},${o.y})`;
    return `<defs>${pat}</defs><g transform="${tf}">${rect}</g>`;
  }
  const g = M[o.m], w = o.w, h = w * g.h / g.w, r = o.rot || 0;
  const cx = o.x + (r % 180 ? h : w) / 2, cy = o.y + (r % 180 ? w : h) / 2;   // (x,y) = top-left of the rotated box
  return `<g transform="translate(${cx},${cy}) rotate(${r}) translate(${-w / 2},${-h / 2})"><svg width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}"><path fill="${fill}" fill-rule="evenodd" d="${g.d}"/></svg></g>`;
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (const v of cfg) {
    if (process.argv[2] && v.name !== process.argv[2]) continue;
    const body = (v.motifs || []).map(o => motif(o, o.fill || v.fill)).join('');
    await p.setContent(`<html><body style="margin:0;width:1920px;height:1080px;overflow:hidden;background:${v.bg}"><svg width="1920" height="1080" style="display:block">${body}</svg></body></html>`);
    await p.screenshot({ path: `${S}/bg2/${v.name}.png` });
  }
  await b.close();
})();
