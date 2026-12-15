# Welcome print insert — v1.1 (style A) — 2026-12-14. Letter, QR for scanning (Bitly QR to replace qr-print.svg).
import asyncio, sys
from build import FONTS, HEAD, LOGO, QR, D
from playwright.async_api import async_playwright
qr_svg = (D / (sys.argv[1] if len(sys.argv) > 1 else "qr-print.svg")).read_text()
HTML = f"""<!doctype html><html><head><meta charset=utf-8><style>{FONTS}
@page{{size:Letter;margin:0}} *{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:8.5in;height:11in;font-family:Barlow,sans-serif;color:#2F3E46}}
.card{{position:relative;width:8.5in;height:11in;overflow:hidden;background:linear-gradient(180deg,#F2F1F4 0%,#F8F7F9 30%,#FFFFFF 60%)}}
.photo{{position:absolute;left:0;top:0;width:4.6in;height:6.1in;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#000 75%,transparent 100%),linear-gradient(180deg,#000 82%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#000 75%,transparent 100%),linear-gradient(180deg,#000 82%,transparent 100%);mask-composite:intersect}}
.photo img{{width:100%;height:100%;object-fit:cover;object-position:50% 10%}}
.head{{position:absolute;left:4.3in;right:.5in;top:.9in;text-align:center}}
.head .logo{{width:1.15in;height:auto;margin:0 auto .28in}}
h1{{font-family:'Barlow Condensed';font-weight:700;line-height:.95;font-size:84px;color:#2F3E46}}
h1 span{{display:block;font-size:52px;color:#C0652A;margin-top:6px}}
.rule{{width:80px;height:4px;background:#C0652A;margin:.22in auto .16in}}
.tag{{font-size:19px;font-style:italic;opacity:.85;line-height:1.35}}
.panel{{position:absolute;left:0;right:0;top:6.25in;height:3.95in;background:#2F3E46;border-top:6px solid #C0652A;display:flex;align-items:center;justify-content:center;gap:.55in;padding:0 .7in}}
.qr{{background:#fff;border-radius:8px;width:2.7in;padding:.2in .2in .14in;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.35)}}
.qr svg{{display:block;width:100%;height:auto}}
.qr b{{display:block;font-family:'Barlow Condensed';font-weight:700;font-size:24px;margin-top:.12in}}
.qr small{{display:block;color:#6B7A3A;font-weight:600;font-size:13.5px}}
.inside{{color:#F4EDE4;max-width:3.3in}}
.inside h2{{font-family:'Barlow Condensed';font-weight:700;font-size:34px;color:#F4EDE4}}
.inside ul{{list-style:none;margin-top:.12in}}
.inside li{{font-size:17px;line-height:1.5;padding-left:1.1em;position:relative}}
.inside li:before{{content:"";position:absolute;left:0;top:.62em;width:.5em;height:.5em;background:#C0652A;border-radius:50%}}
.bar{{position:absolute;left:0;right:0;bottom:0;height:.8in;background:#1F2A30;color:#F4EDE4;display:flex;justify-content:center;align-items:center;font-weight:500;font-size:17px;letter-spacing:.3px}}
.bar .dot{{color:#C2A178;margin:0 .6em}}
.ver{{position:absolute;right:.1in;bottom:.05in;font-size:7px;color:#F4EDE4;opacity:.45}}
</style></head><body><div class=card>
<div class=photo><img src="data:image/jpeg;base64,{HEAD}"></div>
<div class=head>{LOGO}<h1>Welcome!<span>Let&rsquo;s Get Started!</span></h1><div class=rule></div>
<p class=tag>Turning Real Estate Information<br>into Better Decisions.</p></div>
<div class=panel>
 <div class=qr>{qr_svg}<b>Scan to get started</b><small>localwithlance.com/welcome</small></div>
 <div class=inside><h2>Inside you&rsquo;ll find</h2><ul>
  <li>What happens next, step by step</li><li>How to reach me, fastest</li><li>The numbers for your market</li><li>Guides for buying and selling</li></ul></div>
</div>
<div class=bar>Lance Anderson, Utah Realtor&reg;<span class=dot>&bull;</span>801-860-5225<span class=dot>&bull;</span>Jason Mitchell Real Estate</div>
<div class=ver>welcome insert v1.1 (A) &middot; 2026-12-14</div>
</div></body></html>"""
async def main():
    f = D / "printA.html"; f.write_text(HTML)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(); await pg.goto(f.as_uri()); await pg.wait_for_timeout(300)
        await pg.pdf(path=str(D / "Welcome print insert A.pdf"), format="Letter", print_background=True)
        pv = await b.new_page(viewport={"width":816,"height":1056}); await pv.goto(f.as_uri()); await pv.wait_for_timeout(300)
        await pv.screenshot(path=str(D / "printA-preview.png")); await b.close()
asyncio.run(main())
