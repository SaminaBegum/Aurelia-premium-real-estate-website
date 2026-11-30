import React from 'react';
import InnerPageBanner from '@/components/layout/InnerPageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { getTeam } from '@/data/team';
import { initials } from '@/lib/format';
import { useLocationContext } from '@/contexts/LocationContext';

const CSS = `
.tp-sec{position:relative}
.tp-sec::before{content:'';position:absolute;top:-60px;right:-120px;width:420px;height:420px;border-radius:50%;
  background:radial-gradient(circle,rgba(176,141,60,.14),transparent 70%);pointer-events:none}
.tp-sec::after{content:'';position:absolute;bottom:-80px;left:-120px;width:380px;height:380px;border-radius:50%;
  background:radial-gradient(circle,rgba(176,141,60,.1),transparent 70%);pointer-events:none}

/* grid: all cards stretch to the same height */
.tp-grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;align-items:stretch}
.tp-grid>*{display:flex;flex-direction:column;min-width:0}

.tp-card{position:relative;overflow:hidden;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;
  padding:38px 24px 32px;border-radius:20px;background:#fff;border:1px solid rgba(176,141,60,.22);
  box-shadow:0 10px 28px rgba(0,0,0,.05);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s ease,border-color .45s ease}
.tp-card::before{content:'';position:absolute;left:0;top:0;width:100%;height:4px;
  background:linear-gradient(90deg,#b08d3c,#e6c984,#b08d3c);transform:scaleX(0);transform-origin:left;
  transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.tp-card:hover{transform:translateY(-10px);border-color:rgba(176,141,60,.6);box-shadow:0 28px 54px rgba(176,141,60,.2)}
.tp-card:hover::before{transform:scaleX(1)}

/* watermark initials */
.tp-wm{position:absolute;right:-6px;bottom:-22px;font-family:'Playfair Display',serif;font-size:120px;font-weight:700;
  line-height:1;color:rgba(176,141,60,.07);pointer-events:none;transition:transform .5s ease,color .4s ease}
.tp-card:hover .tp-wm{transform:scale(1.1) translateY(-6px);color:rgba(176,141,60,.14)}

/* avatar */
.tp-av{position:relative;flex:none;width:88px;height:88px;margin-bottom:22px;display:grid;place-items:center}
.tp-av-in{position:relative;z-index:1;width:88px;height:88px;border-radius:50%;display:grid;place-items:center;
  background:linear-gradient(135deg,#e6c984,#b08d3c);color:#0b0b0b;font-weight:800;font-size:26px;letter-spacing:.04em;
  box-shadow:0 0 0 4px #fff,0 0 0 5.5px #b08d3c,0 12px 24px rgba(176,141,60,.3);
  transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.tp-av::after{content:'';position:absolute;inset:-10px;border-radius:50%;border:1px dashed rgba(176,141,60,.55);
  opacity:0;transform:scale(.9);transition:opacity .4s ease,transform .5s ease}
.tp-card:hover .tp-av-in{transform:scale(1.06)}
.tp-card:hover .tp-av::after{opacity:1;transform:scale(1);animation:tpSpin 14s linear infinite}

.tp-card h3{position:relative;margin:0;font-size:19px;line-height:1.35}
.tp-line{position:relative;display:block;width:36px;height:2px;margin:14px auto 14px;border-radius:2px;
  background:linear-gradient(90deg,#b08d3c,#d4b46a);transition:width .45s ease}
.tp-card:hover .tp-line{width:72px}
.tp-card p{position:relative;margin:0;color:#475569;line-height:1.7;font-size:14.5px}

@keyframes tpSpin{to{transform:rotate(360deg)}}

@media (max-width:1100px){
  .tp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:600px){
  .tp-grid{grid-template-columns:1fr;gap:20px}
  .tp-card{padding:32px 22px 28px}
}
@media (prefers-reduced-motion:reduce){
  .tp-card,.tp-card::before,.tp-wm,.tp-av-in,.tp-av::after,.tp-line{transition:none}
  .tp-card:hover{transform:none}
  .tp-card:hover .tp-av::after{animation:none}
}
`;

export default function Team() {
  const { market, isPune } = useLocationContext();
  const activeTeam = getTeam(market);

  return (
    <>
      <style>{CSS}</style>
      <InnerPageBanner
        eyebrow="Our people"
        title={isPune ? 'Meet our Pune team' : 'Meet our Dubai team'}
        sub={
          isPune
            ? 'Our Pune-based property advisors, sales consultants, commercial specialists, and legal managers.'
            : 'Our Dubai-based off-plan consultants, private wealth advisors, and client relations team.'
        }
        img={isPune ? 'office.jpg' : 'dubai2.jpg'}
        crumbs={[['Home', '/'], ['Meet the Team']]}
      />

      <section className="w sec tp-sec">
        <div className="tp-grid">
          {activeTeam.map(([r, d], k) => (
            <Reveal key={r} d={(k % 4) * 60}>
              <div className="tp-card">
                <span className="tp-wm" aria-hidden="true">{initials(r)}</span>
                <div className="tp-av">
                  <span className="tp-av-in">{initials(r)}</span>
                </div>
                <h3>{r}</h3>
                <span className="tp-line" />
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner title="Want to join the team?" to="/careers" label="View careers" />
    </>
  );
}