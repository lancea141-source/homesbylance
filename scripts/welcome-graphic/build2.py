# Welcome graphic builder — v1.1 drafts — 2026-12-14
# Lance's feedback: no cream background (clashes with the white photo backdrop), no mountains,
# keep the QR standing out. Two options for him to pick from.
import asyncio, pathlib
from build import FONTS, HEAD, LOGO, QR, D
from playwright.async_api import async_playwright

BASE = FONTS + """
*{box-sizing:border-box;margin:0;padding:0} body{font-family:Barlow,sans-serif;color:#2F3E46}
.card{position:relative;overflow:hidden;width:1200px;height:630px;background:#fff}
h1{font-family:'Barlow Condensed';font-weight:700;line-height:.95;letter-spacing:.5px}
.qr{background:#fff;border-radius:6px;text-align:center}
.qr svg{display:block;width:100%;height:auto}
.qr b{display:block;font-family:'Barlow Condensed';font-weight:700;color:#2F3E46;letter-spacing:.5px}
.qr small{display:block;color:#6B7A3A;font-weight:600}
.bar{position:absolute;left:0;right:0;bottom:0;height:62px;background:#2F3E46;color:#F4EDE4;display:flex;justify-content:center;align-items:center;font-weight:500;letter-spacing:.4px;font-size:21px}
.bar .dot{color:#C2A178;margin:0 .7em}
.cta{position:absolute;text-align:center}
.cta .btn{display:inline-block;background:#C0652A;color:#fff;font-family:'Barlow Condensed';font-weight:700;font-size:34px;letter-spacing:.6px;padding:16px 30px;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.3)}
.cta small{display:block;margin-top:14px;font-weight:600;font-size:16px;color:#F4EDE4;letter-spacing:.3px}
.ver{position:absolute;color:#F4EDE4;opacity:.45;font-size:9px;right:10px;bottom:4px}
"""
BAR = '<div class=bar>Lance Anderson, Utah Realtor&reg;<span class=dot>&bull;</span>801-860-5225<span class=dot>&bull;</span>Jason Mitchell Real Estate</div>'

# Option A — all white; photo bleeds off the left edge (its white backdrop disappears);
# navy panel on the right makes the white QR card pop.
A = f"""<!doctype html><html><head><meta charset=utf-8><style>{BASE}
.card{{background:linear-gradient(180deg,#F2F1F4 0%,#F8F7F9 35%,#FFFFFF 70%)}}
.photo{{position:absolute;left:0;bottom:62px;width:470px;height:568px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#000 78%,transparent 100%);mask-image:linear-gradient(90deg,#000 78%,transparent 100%)}}
.photo img{{width:100%;height:100%;object-fit:cover;object-position:50% 12%}}
.mid{{position:absolute;left:430px;top:70px;width:440px;text-align:center}}
.mid .logo{{width:110px;height:auto;margin:0 auto 18px}}
h1{{font-size:92px;color:#2F3E46}} h1 span{{display:block;font-size:62px;color:#C0652A;margin-top:6px}}
.rule{{width:90px;height:4px;background:#C0652A;margin:20px auto 16px}}
.tag{{font-size:21px;font-style:italic;color:#2F3E46;opacity:.85;line-height:1.35}}
.panel{{position:absolute;right:0;top:0;bottom:62px;width:330px;background:#2F3E46;border-left:6px solid #C0652A}}
.qr{{position:absolute;right:52px;top:96px;width:226px;padding:16px 16px 12px;box-shadow:0 12px 30px rgba(0,0,0,.35)}}
.qr b{{font-size:22px;margin-top:10px}} .qr small{{font-size:13.5px;margin-top:2px}}
</style></head><body><div class=card>
<div class=photo><img src="data:image/jpeg;base64,{HEAD}"></div>
<div class=panel></div>
<div class=mid>{LOGO}<h1>Welcome!<span>Let&rsquo;s Get Started!</span></h1><div class=rule></div>
<p class=tag>Turning Real Estate Information<br>into Better Decisions.</p></div>
<div class=cta style="right:0;width:330px;top:225px"><span class=btn>Get Started &rarr;</span><small>localwithlance.com/welcome</small></div>
{BAR}<div class=ver>welcome graphic v1.1 option A &middot; 2026-12-14</div></div></body></html>"""

# Option B — white left (photo blends), headline on a navy block, QR on terracotta.
B = f"""<!doctype html><html><head><meta charset=utf-8><style>{BASE}
.photo{{position:absolute;left:0;bottom:62px;width:400px;height:568px;overflow:hidden}}
.photo img{{width:100%;height:100%;object-fit:cover;object-position:50% 12%}}
.navy{{position:absolute;left:400px;top:0;bottom:62px;right:0;background:#2F3E46}}
.mid{{position:absolute;left:440px;top:64px;width:440px}}
.mid .logo{{width:96px;height:auto;margin:0 0 20px;border:2px solid rgba(244,237,228,.35);border-radius:10px}}
h1{{font-size:92px;color:#F4EDE4}} h1 span{{display:block;font-size:60px;color:#C0652A;margin-top:6px}}
.tag{{font-size:20px;font-style:italic;color:#F4EDE4;opacity:.85;margin-top:18px;white-space:nowrap}}
.qrwrap{{position:absolute;right:0;top:0;bottom:62px;width:300px;background:#C0652A}}
.qr{{position:absolute;right:44px;top:110px;width:212px;padding:15px 15px 11px;box-shadow:0 12px 30px rgba(0,0,0,.3)}}
.qr b{{font-size:21px;margin-top:10px}} .qr small{{font-size:13px;margin-top:2px}}
</style></head><body><div class=card>
<div class=photo><img src="data:image/jpeg;base64,{HEAD}"></div>
<div class=navy></div><div class=qrwrap></div>
<div class=mid>{LOGO}<h1>Welcome!<span>Let&rsquo;s Get Started!</span></h1>
<p class=tag>Turning Real Estate Information<br>into Better Decisions.</p></div>
<div class=cta style="right:0;width:300px;top:225px"><span class=btn style="background:#2F3E46">Get Started &rarr;</span><small style="color:#fff">localwithlance.com/welcome</small></div>
{BAR}<div class=ver>welcome graphic v1.1 option B &middot; 2026-12-14</div></div></body></html>"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for name, html in (("A", A), ("B", B)):
            f = D / f"opt{name}.html"; f.write_text(html)
            pg = await b.new_page(viewport={"width":1200,"height":630})
            await pg.goto(f.as_uri()); await pg.wait_for_timeout(300)
            await pg.screenshot(path=str(D / f"Welcome graphic option {name}.png"))
        await b.close()
asyncio.run(main())
