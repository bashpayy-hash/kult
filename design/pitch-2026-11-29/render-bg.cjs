// Renders the deck's textured grounds: flat colour → ornament (tone-on-tone) → the site's paper texture on top.
const { chromium } = require('playwright');
const fs = require('fs');
const S = '/tmp/claude-0/-home-user-kult/5858bc0f-3e4d-5e77-8948-2106509399a1/scratchpad/pitch2';
const css = fs.readFileSync('/home/user/kult/src/app/globals.css', 'utf8');
const TEX = css.match(/--tex-paper: (url\("data:[^"]+"\));/)[1];
const unit = JSON.parse(fs.readFileSync(S + '/orn/unit.json'));
const ros = JSON.parse(fs.readFileSync(S + '/orn/rosette.json'));
const cfg = JSON.parse(fs.readFileSync(S + '/bg.json'));
const band = (y, h, fill) => {
  const uw = unit.w * h / unit.h;
  return `<svg style="position:absolute;left:0;top:${y}px" width="1920" height="${h}"><defs><pattern id="u${y}" width="${uw}" height="${h}" patternUnits="userSpaceOnUse"><svg viewBox="0 0 ${unit.w} ${unit.h}" width="${uw}" height="${h}" preserveAspectRatio="none"><path fill="${fill}" fill-rule="evenodd" d="${unit.d}"/></svg></pattern></defs><rect width="1920" height="${h}" fill="url(#u${y})"/></svg>`;
};
const rosette = (cx, cy, size, fill) => `<svg style="position:absolute;left:${cx - size / 2}px;top:${cy - size / 2}px" width="${size}" height="${size}" viewBox="0 0 ${ros.w} ${ros.h}"><path fill="${fill}" fill-rule="evenodd" d="${ros.d}"/></svg>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (const v of cfg) {
    if (process.argv[2] && !v.name.startsWith(process.argv[2])) continue;
    const orn = (v.bands || []).map(x => band(x.y, x.h, x.fill)).join('') + (v.rosettes || []).map(r => rosette(r.cx, r.cy, r.size, r.fill)).join('');
    const tex = "";
    await p.setContent(`<html><body style="margin:0;width:1920px;height:1080px;overflow:hidden;position:relative;background:${v.bg}">${orn}${tex}</body></html>`);
    await p.waitForTimeout(150);
    await p.screenshot({ path: `${S}/bg/${v.name}.png` });
    console.log(v.name);
  }
  await b.close();
})();
