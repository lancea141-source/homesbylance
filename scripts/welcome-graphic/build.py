# Welcome graphic builder — v1.0 — 2026-12-14 (Local with Lance v0.7.4)
# Renders the email graphic (1200x630 PNG) and the print insert (Letter PDF) with headless Chrome.
import base64, pathlib, asyncio
from playwright.async_api import async_playwright

D = pathlib.Path(__file__).parent
F = D / "node_modules/@fontsource"
def b64(p): return base64.b64encode(pathlib.Path(p).read_bytes()).decode()

FONTS = "".join(
    f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{st};src:url(data:font/woff2;base64,{b64(F/pkg/'files'/f)}) format('woff2')}}"
    for fam, pkg, w, st, f in [
        ("Barlow", "barlow", 400, "normal", "barlow-latin-400-normal.woff2"),
        ("Barlow", "barlow", 400, "italic", "barlow-latin-400-italic.woff2"),
        ("Barlow", "barlow", 500, "normal", "barlow-latin-500-normal.woff2"),
        ("Barlow", "barlow", 600, "normal", "barlow-latin-600-normal.woff2"),
        ("Barlow", "barlow", 700, "normal", "barlow-latin-700-normal.woff2"),
        ("Barlow Condensed", "barlow-condensed", 600, "normal", "barlow-condensed-latin-600-normal.woff2"),
        ("Barlow Condensed", "barlow-condensed", 700, "normal", "barlow-condensed-latin-700-normal.woff2"),
        ("Montserrat", "montserrat", 600, "normal", "montserrat-latin-600-normal.woff2"),
        ("Montserrat", "montserrat", 700, "normal", "montserrat-latin-700-normal.woff2"),
    ]
)
HEAD = b64(D / "lance-headshot-portrait.jpg")
LOGO = (D / "logo.svg").read_text().replace('width="150" height="138" ', 'class="logo" ')
QR = {k: (D / f"qr-{k}.svg").read_text() for k in ("print", "email")}

# Original Wasatch-style ridgeline (drawn for this graphic, not traced from a photo).
def mountains(w, h, y0):
    far = f"M0 {y0+40} L{w*.08} {y0-10} L{w*.15} {y0+20} L{w*.24} {y0-60} L{w*.31} {y0-20} L{w*.40} {y0-95} L{w*.47} {y0-45} L{w*.55} {y0-70} L{w*.63} {y0-15} L{w*.72} {y0-80} L{w*.80} {y0-30} L{w*.88} {y0-55} L{w} {y0+5} L{w} {h} L0 {h} Z"
    snow = f"M{w*.37} {y0-70} L{w*.40} {y0-95} L{w*.43} {y0-72} L{w*.415} {y0-76} L{w*.40} {y0-68} L{w*.385} {y0-76} Z M{w*.695} {y0-58} L{w*.72} {y0-80} L{w*.745} {y0-60} L{w*.73} {y0-63} L{w*.72} {y0-56} L{w*.705} {y0-63} Z"
    near = f"M0 {y0+42} L{w*.10} {y0+12} L{w*.19} {y0+34} L{w*.30} {y0+2} L{w*.42} {y0+38} L{w*.52} {y0+16} L{w*.64} {y0+46} L{w*.76} {y0+20} L{w*.88} {y0+40} L{w} {y0+24} L{w} {h} L0 {h} Z"
    return f'''<svg class="mtn" viewBox="0 0 {w} {h}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="{w*.56}" cy="{y0-62}" r="{h*.07}" fill="#C0652A" opacity=".20"/>
      <path d="{far}" fill="#2F3E46"/><path d="{snow}" fill="#F4EDE4" opacity=".9"/>
      <path d="{near}" fill="#6B7A3A"/></svg>'''

CSS = FONTS + """
*{box-sizing:border-box;margin:0;padding:0} body{font-family:Barlow,sans-serif;color:#2F3E46}
.card{position:relative;overflow:hidden;background:linear-gradient(180deg,#F4EDE4 0%,#F4EDE4 55%,#EFE3D3 100%)}
.mtn{position:absolute;left:0;bottom:0;width:100%}
.photo{background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 10px 30px rgba(47,62,70,.25);border-bottom:6px solid #C0652A}
.photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.logo{display:block}
h1{font-family:'Barlow Condensed';font-weight:700;color:#2F3E46;line-height:.95;letter-spacing:.5px}
h1 span{color:#C0652A}
.tag{font-style:italic;color:#2F3E46;opacity:.85}
.qr{background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(47,62,70,.2);text-align:center}
.qr svg{display:block;width:100%;height:auto}
.qr b{display:block;font-family:'Barlow Condensed';font-weight:700;color:#2F3E46;letter-spacing:.5px}
.qr small{display:block;color:#6B7A3A;font-weight:600}
.bar{position:absolute;left:0;right:0;bottom:0;background:#2F3E46;color:#F4EDE4;display:flex;justify-content:center;align-items:center;font-weight:500;letter-spacing:.4px}
.bar .dot{color:#C2A178;margin:0 .7em}
.ver{position:absolute;color:#F4EDE4;opacity:.45;font-size:9px;right:10px}
"""

EMAIL = f"""<!doctype html><html><head><meta charset=utf-8><style>{CSS}
.card{{width:1200px;height:630px}}
.photo{{position:absolute;left:64px;top:62px;width:300px;height:400px}}
.mid{{position:absolute;left:390px;top:58px;width:490px;text-align:center}}
.mid .logo{{width:118px;height:auto;margin:0 auto 16px}}
h1{{font-size:96px}} h1 span{{display:block;font-size:66px;margin-top:6px}}
.tag{{font-size:21px;margin-top:16px;white-space:nowrap}}
.qr{{position:absolute;right:64px;top:92px;width:230px;padding:18px 18px 14px}}
.qr b{{font-size:23px;margin-top:12px}} .qr small{{font-size:14px;margin-top:2px}}
.bar{{height:62px;font-size:21px}} .ver{{bottom:4px}}
</style></head><body><div class=card>
{mountains(1200,630,515)}
<div class=photo><img src="data:image/jpeg;base64,{HEAD}"></div>
<div class=mid>{LOGO}<h1>Welcome!<span>Let&rsquo;s Get Started!</span></h1>
<p class=tag>Turning Real Estate Information into Better Decisions.</p></div>
<div class=qr>{QR['email']}<b>Scan to get started</b><small>localwithlance.com/welcome</small></div>
<div class=bar>Lance Anderson, Utah Realtor&reg;<span class=dot>&bull;</span>801-860-5225<span class=dot>&bull;</span>Jason Mitchell Real Estate</div>
<div class=ver>welcome graphic v1.0 &middot; 2026-12-14</div>
</div></body></html>"""

PRINT = f"""<!doctype html><html><head><meta charset=utf-8><style>{CSS}
@page{{size:Letter;margin:0}} html,body{{width:8.5in;height:11in}}
.card{{width:8.5in;height:11in}}
.top{{position:absolute;top:.75in;left:0;right:0;text-align:center}}
.top .logo{{width:1.35in;height:auto;margin:0 auto .3in}}
h1{{font-size:88px}} h1 span{{display:block;font-size:60px;margin-top:6px}}
.tag{{font-size:21px;margin-top:.18in}}
.row{{position:absolute;top:5.0in;left:.85in;right:.85in;display:flex;justify-content:space-between;align-items:flex-start}}
.photo{{position:relative;width:2.9in;height:3.85in}}
.qr{{width:2.75in;padding:.22in .22in .16in;margin-top:.25in}}
.qr b{{font-size:24px;margin-top:.14in}} .qr small{{font-size:14px;margin-top:2px}}
.bar{{height:.75in;font-size:17px}} .ver{{bottom:.08in;font-size:8px}}
.note{{position:absolute;top:9.15in;left:0;right:0;text-align:center;color:#F4EDE4;font-weight:600;font-size:15px;letter-spacing:.3px}}
</style></head><body><div class=card>
{mountains(816,1056,900)}
<div class=top>{LOGO}<h1>Welcome!<span>Let&rsquo;s Get Started!</span></h1>
<p class=tag>Turning Real Estate Information into Better Decisions.</p></div>
<div class=row><div class=photo><img src="data:image/jpeg;base64,{HEAD}"></div>
<div class=qr>{QR['print']}<b>Scan to get started</b><small>localwithlance.com/welcome</small></div></div>
<p class=note>Your next steps, how to reach me, and the numbers for your market.</p>
<div class=bar>Lance Anderson, Utah Realtor&reg;<span class=dot>&bull;</span>801-860-5225<span class=dot>&bull;</span>Jason Mitchell Real Estate</div>
<div class=ver>welcome insert v1.0 &middot; 2026-12-14</div>
</div></body></html>"""

async def main():
    (D/"email.html").write_text(EMAIL); (D/"print.html").write_text(PRINT)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={"width":1200,"height":630}, device_scale_factor=2)
        await pg.goto((D/"email.html").as_uri()); await pg.wait_for_timeout(300)
        await pg.screenshot(path=str(D/"welcome-email@2x.png"), clip={"x":0,"y":0,"width":1200,"height":630})
        pg1 = await b.new_page(viewport={"width":1200,"height":630}, device_scale_factor=1)
        await pg1.goto((D/"email.html").as_uri()); await pg1.wait_for_timeout(300)
        await pg1.screenshot(path=str(D/"welcome-email.png"), clip={"x":0,"y":0,"width":1200,"height":630})
        pg2 = await b.new_page()
        await pg2.goto((D/"print.html").as_uri()); await pg2.wait_for_timeout(300)
        await pg2.pdf(path=str(D/"welcome-print.pdf"), format="Letter", print_background=True, margin={"top":"0","bottom":"0","left":"0","right":"0"})
        pg3 = await b.new_page(viewport={"width":816,"height":1056})
        await pg3.goto((D/"print.html").as_uri()); await pg3.wait_for_timeout(300)
        await pg3.screenshot(path=str(D/"print-preview.png"), full_page=False)
        await b.close()
asyncio.run(main())
