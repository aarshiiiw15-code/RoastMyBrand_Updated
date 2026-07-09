import React, { useState, useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');

*{box-sizing:border-box;margin:0;padding:0}
.v3{
  --hot:#FF3366;
  --electric:#00F5FF;
  --lime:#C6FF00;
  --purple:#7C3AED;
  --purple-light:#EDE9FE;
  --yellow:#FFE600;
  --ink:#0A0A0A;
  --ink2:#1A1A2E;
  --white:#FFFFFF;
  --card-bg:#111127;
  font-family:'Inter',sans-serif;
  background:var(--ink2);
  min-height:100vh;
  width:100%;
  overflow-x:hidden;
  position:relative;
}

/* animated bg */
.v3-bg{
  position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;
}
.v3-blob{
  position:absolute;border-radius:50%;filter:blur(80px);opacity:.18;
  animation:blobmove 8s ease-in-out infinite alternate;
}
.v3-blob:nth-child(1){width:500px;height:500px;background:var(--hot);top:-100px;left:-100px;animation-delay:0s}
.v3-blob:nth-child(2){width:400px;height:400px;background:var(--electric);bottom:-80px;right:-80px;animation-delay:2s}
.v3-blob:nth-child(3){width:350px;height:350px;background:var(--purple);top:40%;left:40%;animation-delay:4s}
@keyframes blobmove{
  0%{transform:translate(0,0) scale(1)}
  100%{transform:translate(40px,30px) scale(1.1)}
}

/* grid lines */
.v3-grid{
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(0,245,255,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,245,255,.04) 1px,transparent 1px);
  background-size:60px 60px;
}

.v3-content{position:relative;z-index:1;max-width:860px;margin:0 auto;padding:clamp(28px,5vw,64px) 20px 100px}

/* header */
.v3-tag{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(255,51,102,.15);border:1.5px solid var(--hot);
  color:var(--hot);font-family:'Space Mono',monospace;
  font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;
  padding:6px 14px;border-radius:999px;margin-bottom:20px;
}
.v3-tag .dot{width:6px;height:6px;border-radius:50%;background:var(--hot);animation:pulse 1.4s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}

.v3-h1{
  font-family:'Bebas Neue',sans-serif;
  font-size:clamp(60px,14vw,140px);
  line-height:.88;letter-spacing:.01em;
  color:var(--white);
  text-shadow:0 0 60px rgba(255,51,102,.3);
}
.v3-h1 .hot{color:var(--hot)}
.v3-h1 .elec{color:var(--electric)}

.v3-sub{color:rgba(255,255,255,.65);font-size:16px;line-height:1.6;margin-top:16px;max-width:54ch}

/* floating emojis header */
.v3-floats{position:relative;height:60px;margin:24px 0 0;overflow:visible;pointer-events:none}
.v3-fe{
  position:absolute;font-size:28px;
  animation:floatie 3s ease-in-out infinite alternate;
}
.v3-fe:nth-child(1){left:0%;animation-delay:0s}
.v3-fe:nth-child(2){left:12%;animation-delay:.4s}
.v3-fe:nth-child(3){left:24%;animation-delay:.8s}
.v3-fe:nth-child(4){left:36%;animation-delay:1.2s}
.v3-fe:nth-child(5){left:48%;animation-delay:1.6s}
@keyframes floatie{
  0%{transform:translateY(0) rotate(-5deg)}
  100%{transform:translateY(-14px) rotate(5deg)}
}

/* card */
.v3-card{
  margin-top:32px;background:rgba(255,255,255,.04);
  border:1.5px solid rgba(255,255,255,.12);
  border-radius:20px;padding:clamp(20px,4vw,36px);
  backdrop-filter:blur(12px);
  box-shadow:0 0 0 0 transparent;
  transition:box-shadow .3s;
}
.v3-card:focus-within{box-shadow:0 0 0 2px var(--hot),0 0 40px rgba(255,51,102,.15)}

.v3-label{
  font-family:'Space Mono',monospace;font-size:10px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.5);
  display:block;margin-bottom:8px;
}
.v3-input,.v3-textarea{
  width:100%;background:rgba(255,255,255,.06);
  border:1.5px solid rgba(255,255,255,.14);border-radius:10px;
  padding:12px 16px;font-family:'Inter',sans-serif;
  font-size:16px;color:var(--white);font-weight:600;
  transition:border-color .2s,background .2s;
}
.v3-input:focus,.v3-textarea:focus{
  outline:none;border-color:var(--hot);background:rgba(255,51,102,.07);
}
.v3-input::placeholder,.v3-textarea::placeholder{color:rgba(255,255,255,.28);font-weight:400}
.v3-textarea{resize:none;font-weight:400;font-size:15px;line-height:1.6}
.v3-field{margin-bottom:20px}
.v3-req{color:var(--hot);font-family:'Space Mono',monospace;font-size:10px;margin-top:5px}

/* intensity */
.v3-int-wrap{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:24px}
.v3-int-btn{
  background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.14);
  border-radius:12px;padding:14px 8px;cursor:pointer;
  font-family:'Space Mono',monospace;font-size:11px;font-weight:700;
  letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5);
  transition:all .18s;text-align:center;
}
.v3-int-btn:hover:not(.on){background:rgba(255,255,255,.09);color:var(--white)}
.v3-int-btn.on{border-color:var(--hot);background:rgba(255,51,102,.18);color:var(--hot)}
.v3-int-btn.on[data-lvl="Unhinged"]{border-color:var(--lime);background:rgba(198,255,0,.12);color:var(--lime)}
.v3-int-emoji{font-size:20px;display:block;margin-bottom:4px}

/* CTA */
.v3-cta{
  width:100%;position:relative;overflow:hidden;
  background:linear-gradient(135deg,var(--hot),#FF6B35);
  border:none;border-radius:14px;padding:18px;cursor:pointer;
  font-family:'Bebas Neue',sans-serif;font-size:32px;letter-spacing:.06em;
  color:var(--white);text-shadow:0 2px 8px rgba(0,0,0,.2);
  transition:transform .15s,box-shadow .15s;
  box-shadow:0 8px 32px rgba(255,51,102,.4);
}
.v3-cta::before{
  content:"";position:absolute;inset:0;
  background:linear-gradient(135deg,transparent 40%,rgba(255,255,255,.15));
  pointer-events:none;
}
.v3-cta:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 12px 40px rgba(255,51,102,.55)}
.v3-cta:active:not(:disabled){transform:translateY(1px)}
.v3-cta:disabled{background:rgba(255,255,255,.1);color:rgba(255,255,255,.3);box-shadow:none;cursor:not-allowed}

/* loading */
.v3-loading{text-align:center;padding:40px 0}
.v3-spinner{font-size:72px;display:block;margin:0 auto 20px;animation:spin360 1s linear infinite}
@keyframes spin360{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.v3-load-text{
  font-family:'Bebas Neue',sans-serif;font-size:28px;
  background:linear-gradient(90deg,var(--hot),var(--electric),var(--lime),var(--hot));
  background-size:300%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:gradshift 2s linear infinite;
}
@keyframes gradshift{0%{background-position:0%}100%{background-position:300%}}
.v3-dots{display:flex;gap:8px;justify-content:center;margin-top:16px}
.v3-dot{width:10px;height:10px;border-radius:50%;background:var(--hot);animation:dotbounce .7s ease-in-out infinite alternate}
.v3-dot:nth-child(2){background:var(--electric);animation-delay:.15s}
.v3-dot:nth-child(3){background:var(--lime);animation-delay:.3s}
@keyframes dotbounce{0%{transform:translateY(0);opacity:.4}100%{transform:translateY(-10px);opacity:1}}

/* report */
.v3-report{margin-top:36px;animation:slidein .5s cubic-bezier(.2,.8,.3,1) both}
@keyframes slidein{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

/* verdict hero */
.v3-hero{
  background:linear-gradient(135deg,var(--hot),#FF6B35,var(--purple));
  border-radius:20px;padding:clamp(24px,5vw,44px);
  text-align:center;position:relative;overflow:hidden;
  margin-bottom:24px;
}
.v3-hero::after{
  content:"";position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  pointer-events:none;
}
.v3-grade{
  font-family:'Bebas Neue',sans-serif;font-size:clamp(80px,18vw,160px);
  color:var(--yellow);line-height:.85;
  text-shadow:0 0 40px rgba(255,230,0,.5);
  animation:gradepop .6s cubic-bezier(.34,1.56,.64,1) both .2s;
  display:block;position:relative;z-index:1;
}
@keyframes gradepop{from{transform:scale(0) rotate(-10deg)}to{transform:scale(1) rotate(0)}}
.v3-brand-lbl{
  font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.2em;
  text-transform:uppercase;color:rgba(255,255,255,.7);margin-top:12px;
  position:relative;z-index:1;
}
.v3-verdict{
  font-family:'Bebas Neue',sans-serif;font-size:clamp(22px,4vw,36px);
  color:var(--white);margin-top:8px;line-height:1.1;
  position:relative;z-index:1;letter-spacing:.02em;
}

/* section */
.v3-sec{margin-bottom:24px}
.v3-sec-head{
  display:flex;align-items:center;gap:12px;margin-bottom:16px;
}
.v3-sec-icon{font-size:22px}
.v3-sec-title{
  font-family:'Bebas Neue',sans-serif;font-size:28px;
  letter-spacing:.04em;color:var(--white);
}
.v3-sec-line{flex:1;height:1.5px;background:linear-gradient(90deg,rgba(255,255,255,.2),transparent)}

/* swot */
.v3-swot{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.v3-swot-cell{
  background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.1);
  border-radius:14px;padding:18px;
  transition:transform .2s,border-color .2s;
}
.v3-swot-cell:hover{transform:translateY(-2px)}
.v3-swot-cell.s{border-color:rgba(0,245,255,.3)}
.v3-swot-cell.w{border-color:rgba(255,51,102,.3)}
.v3-swot-cell.o{border-color:rgba(198,255,0,.3)}
.v3-swot-cell.t{border-color:rgba(255,230,0,.3)}
.v3-swot-lbl{font-family:'Space Mono',monospace;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:10px;display:flex;align-items:center;gap:6px}
.v3-swot-lbl.s{color:var(--electric)}
.v3-swot-lbl.w{color:var(--hot)}
.v3-swot-lbl.o{color:var(--lime)}
.v3-swot-lbl.t{color:var(--yellow)}
.v3-swot-pts{list-style:none}
.v3-swot-pts li{font-size:13px;color:rgba(255,255,255,.8);line-height:1.5;padding:4px 0;border-bottom:1px solid rgba(255,255,255,.06)}
.v3-swot-pts li:last-child{border-bottom:none}
.v3-swot-pts li::before{content:"▸ ";opacity:.5;font-size:10px}

/* burns */
.v3-burns{display:flex;flex-direction:column;gap:12px}
.v3-burn{
  background:rgba(255,51,102,.08);border:1.5px solid rgba(255,51,102,.25);
  border-radius:14px;padding:20px;
  transition:transform .2s;
}
.v3-burn:hover{transform:translateX(4px)}
.v3-burn-lbl{font-family:'Space Mono',monospace;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--hot);margin-bottom:8px;display:flex;align-items:center;gap:8px}
.v3-burn-lbl::before{content:"🔥";font-size:14px}
.v3-burn-txt{font-size:15px;color:rgba(255,255,255,.85);line-height:1.65}

/* recs */
.v3-recs{display:flex;flex-direction:column;gap:12px}
.v3-rec{
  display:flex;gap:16px;align-items:flex-start;
  background:rgba(0,245,255,.06);border:1.5px solid rgba(0,245,255,.2);
  border-radius:14px;padding:18px;
  transition:transform .2s;
}
.v3-rec:hover{transform:translateX(4px)}
.v3-rec-num{
  font-family:'Bebas Neue',sans-serif;font-size:40px;
  color:var(--electric);line-height:1;flex-shrink:0;width:36px;
  text-shadow:0 0 20px rgba(0,245,255,.4);
}
.v3-rec-txt{font-size:15px;color:rgba(255,255,255,.85);line-height:1.65;padding-top:6px}

/* big bet */
.v3-bigbet{
  background:linear-gradient(135deg,rgba(124,58,237,.3),rgba(0,245,255,.1));
  border:2px solid var(--purple);border-radius:20px;
  padding:clamp(22px,4vw,36px);position:relative;overflow:hidden;
}
.v3-bigbet::before{
  content:"💡";position:absolute;right:20px;top:20px;
  font-size:40px;opacity:.2;
}
.v3-bigbet-lbl{
  font-family:'Space Mono',monospace;font-size:10px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:var(--electric);margin-bottom:12px;
}
.v3-bigbet-txt{
  font-family:'Bebas Neue',sans-serif;font-size:clamp(22px,3.8vw,32px);
  color:var(--white);line-height:1.2;letter-spacing:.02em;
}

/* actions */
.v3-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}
.v3-btn{
  flex:1;min-width:130px;border-radius:12px;padding:14px 10px;
  cursor:pointer;font-family:'Space Mono',monospace;font-size:11px;
  font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  transition:all .18s;border:1.5px solid rgba(255,255,255,.2);
  background:rgba(255,255,255,.07);color:rgba(255,255,255,.8);
}
.v3-btn:hover{background:rgba(255,255,255,.14);color:var(--white);transform:translateY(-1px)}
.v3-btn.hot{background:linear-gradient(135deg,var(--hot),#FF6B35);color:var(--white);border-color:transparent;box-shadow:0 4px 20px rgba(255,51,102,.35)}
.v3-btn.hot:hover{box-shadow:0 6px 28px rgba(255,51,102,.5);transform:translateY(-2px)}
.v3-toast{margin-top:12px;font-family:'Space Mono',monospace;font-size:11px;color:var(--lime);text-align:center}

/* error */
.v3-err{margin-top:18px;border:1.5px solid rgba(255,51,102,.4);background:rgba(255,51,102,.08);border-radius:12px;padding:14px 16px;font-family:'Space Mono',monospace;font-size:12px;color:#FF8099;line-height:1.5}

/* modal */
.v3-overlay{position:fixed;inset:0;background:rgba(10,10,10,.88);display:flex;align-items:center;justify-content:center;padding:20px;z-index:60;animation:rmb2fade .2s both}
@keyframes rmb2fade{from{opacity:0}to{opacity:1}}
.v3-modal{background:var(--card-bg);border:1.5px solid rgba(255,255,255,.15);border-radius:20px;padding:18px;max-width:440px;width:100%;max-height:92vh;overflow:auto}
.v3-modal img{width:100%;height:auto;display:block;border-radius:12px}
.v3-modal .hint{font-family:'Space Mono',monospace;font-size:11px;color:rgba(255,255,255,.5);text-align:center;margin:12px 4px;line-height:1.55}
.v3-modal-btns{display:flex;gap:10px;margin-top:10px}

/* foot */
.v3-foot{margin-top:44px;font-family:'Space Mono',monospace;font-size:10px;letter-spacing:.08em;color:rgba(255,255,255,.3);text-align:center;line-height:1.7}

@media(max-width:520px){
  .v3-swot{grid-template-columns:1fr}
  .v3-int-wrap{grid-template-columns:repeat(3,1fr)}
}
`;

const INTENSITIES = [
  { id: "Honest", emoji: "🧐", label: "Honest" },
  { id: "Brutal", emoji: "😤", label: "Brutal" },
  { id: "Unhinged", emoji: "🔥", label: "Unhinged" },
];

const SPINNERS = ["🔍","📊","💀","🎯","⚡","🧠","💣","🚀"];
const LOAD_LINES = [
  "Reading the brief...",
  "Running the SWOT...",
  "Finding the weaknesses...",
  "Drafting recommendations...",
  "Polishing the verdict...",
  "Almost done...",
];

const FLOAT_EMOJIS = ["🔥","💀","📊","🎯","⚡"];

export default function RoastMyBrandV3() {
  const [brand, setBrand] = useState("");
  const [desc, setDesc] = useState("");
  const [intensity, setIntensity] = useState("Brutal");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loadIdx, setLoadIdx] = useState(0);
  const [spinIdx, setSpinIdx] = useState(0);
  const [toast, setToast] = useState("");
  const [cardUrl, setCardUrl] = useState("");
  const [showCard, setShowCard] = useState(false);
  const reportRef = useRef(null);

  useEffect(() => {
    if (!loading) return;
    const t1 = setInterval(() => setLoadIdx(i => (i + 1) % LOAD_LINES.length), 1400);
    const t2 = setInterval(() => setSpinIdx(i => (i + 1) % SPINNERS.length), 200);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, [loading]);

  useEffect(() => {
    if (result && reportRef.current) reportRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const tone = {
    Honest: "Be clear, fair and direct. Real weaknesses, constructive tone throughout.",
    Brutal: "Be blunt, precise and surgical. Every burn lands on a REAL strategic weakness. No sugarcoating.",
    Unhinged: "Scorched earth. Merciless, hilarious, and devastatingly accurate. Every burn must be TRUE. Make it unforgettable.",
  }[intensity];

  async function analyze() {
    if (!brand.trim() || !desc.trim() || loading) return;
    setLoading(true); setError(""); setResult(null);

    const sys = `You are the most feared brand strategist alive. You've worked at McKinsey, Ogilvy, and built brands from zero to billion. You give brutally honest, rigorous brand audits that are equally savage and useful. You are especially sharp with niche and unknown brands — you work from first principles using the description provided.

Tone: ${tone}

Return ONLY a raw JSON object, zero markdown, zero backticks, zero explanation text:

{
  "grade": "<A/B/C/D/F with +/- modifier>",
  "verdict": "<one savage, quotable executive summary line, max 16 words>",
  "swot": {
    "strengths": ["<specific point>","<specific point>","<specific point>"],
    "weaknesses": ["<specific point>","<specific point>","<specific point>"],
    "opportunities": ["<specific point>","<specific point>","<specific point>"],
    "threats": ["<specific point>","<specific point>","<specific point>"]
  },
  "burns": [
    {"label":"POSITIONING","text":"<2-3 sentence precise strategic burn>"},
    {"label":"AUDIENCE","text":"<2-3 sentence precise strategic burn>"},
    {"label":"EXECUTION","text":"<2-3 sentence precise strategic burn>"}
  ],
  "recommendations": [
    "<specific, concrete, actionable recommendation 1>",
    "<specific, concrete, actionable recommendation 2>",
    "<specific, concrete, actionable recommendation 3>"
  ],
  "bigBet": "<the single highest-leverage strategic move they should make right now — 2-3 sentences, consultant-level specificity>"
}`;

    const user = `Brand: ${brand.trim()}\nDescription: ${desc.trim()}`;

    try {
      const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_KEY;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ANTHROPIC_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1500,
          system: sys,
          messages: [{ role: "user", content: user }],
        }),
      });
      const data = await res.json();
      const raw = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("").replace(/```json|```/g, "").trim();
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("No JSON");
      setResult(JSON.parse(match[0]));
    } catch (e) {
      setError("Analysis crashed — try again in a sec.");
    } finally {
      setLoading(false);
    }
  }

  function drawCard() {
    const c = document.createElement("canvas");
    c.width = 1080; c.height = 1350;
    const x = c.getContext("2d");
    const W = 1080, H = 1350, M = 72;

    // dark bg
    x.fillStyle = "#0A0A1E"; x.fillRect(0, 0, W, H);

    // gradient blobs
    const g1 = x.createRadialGradient(0, 0, 0, 0, 0, 600);
    g1.addColorStop(0, "rgba(255,51,102,0.25)"); g1.addColorStop(1, "transparent");
    x.fillStyle = g1; x.fillRect(0, 0, W, H);

    const g2 = x.createRadialGradient(W, H, 0, W, H, 600);
    g2.addColorStop(0, "rgba(0,245,255,0.2)"); g2.addColorStop(1, "transparent");
    x.fillStyle = g2; x.fillRect(0, 0, W, H);

    const rr = (px, py, pw, ph, r) => {
      x.beginPath();
      x.moveTo(px+r,py); x.arcTo(px+pw,py,px+pw,py+ph,r);
      x.arcTo(px+pw,py+ph,px,py+ph,r); x.arcTo(px,py+ph,px,py,r);
      x.arcTo(px,py,px+pw,py,r); x.closePath();
    };
    const wrap = (text, font, maxW, lh, sy, color, align, ax) => {
      x.font = font; x.fillStyle = color; x.textAlign = align;
      const words = text.split(" "); let line = "", y = sy;
      for (const w of words) {
        const t = line ? line+" "+w : w;
        if (x.measureText(t).width > maxW && line) { x.fillText(line,ax,y); line=w; y+=lh; }
        else line=t;
      }
      if (line) { x.fillText(line,ax,y); y+=lh; }
      return y;
    };

    // grid lines
    x.strokeStyle = "rgba(0,245,255,0.05)"; x.lineWidth = 1;
    for (let i = 0; i < W; i += 60) { x.beginPath(); x.moveTo(i,0); x.lineTo(i,H); x.stroke(); }
    for (let j = 0; j < H; j += 60) { x.beginPath(); x.moveTo(0,j); x.lineTo(W,j); x.stroke(); }

    // hero gradient bar
    const hg = x.createLinearGradient(0, 0, W, 400);
    hg.addColorStop(0,"#FF3366"); hg.addColorStop(.5,"#FF6B35"); hg.addColorStop(1,"#7C3AED");
    rr(M, 60, W-M*2, 340, 24); x.fillStyle = hg; x.fill();

    // grade
    x.font = "900 160px Impact, 'Arial Black', sans-serif";
    x.fillStyle = "#FFE600"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(result.grade, W/2, 230);
    x.textBaseline = "alphabetic";

    // brand + verdict
    x.font = "700 30px 'Courier New', monospace"; x.fillStyle = "rgba(255,255,255,0.7)";
    x.textAlign = "center"; x.fillText("BRAND AUDIT — " + brand.toUpperCase(), W/2, 348);
    let y = wrap(`"${result.verdict}"`, "700 32px Georgia, serif", W-M*2-40, 40, 388, "#FFFFFF", "center", W/2);

    y = Math.max(y, 430) + 30;

    // SWOT
    x.fillStyle = "rgba(255,255,255,0.9)"; x.font = "700 24px 'Courier New',monospace";
    x.textAlign = "left"; x.fillText("SWOT ANALYSIS", M, y); y += 24;
    x.fillStyle = "rgba(0,245,255,0.4)"; x.fillRect(M, y, W-M*2, 2); y += 20;

    const swotColors = ["#00F5FF","#FF3366","#C6FF00","#FFE600"];
    const swotLabels = ["STRENGTHS","WEAKNESSES","OPPORTUNITIES","THREATS"];
    const swotData = [result.swot.strengths, result.swot.weaknesses, result.swot.opportunities, result.swot.threats];
    const half = (W-M*2-16)/2;
    const rowH = 170;

    swotData.forEach((pts, i) => {
      const cx = M + (i%2)*(half+16), cy = y + Math.floor(i/2)*rowH;
      x.fillStyle = "rgba(255,255,255,0.05)";
      rr(cx, cy, half, rowH-12, 12); x.fill();
      x.strokeStyle = `${swotColors[i]}44`; x.lineWidth = 1.5;
      rr(cx, cy, half, rowH-12, 12); x.stroke();
      x.fillStyle = swotColors[i]; x.font = "700 16px 'Courier New',monospace";
      x.textAlign = "left"; x.fillText(swotLabels[i], cx+14, cy+28);
      x.fillStyle = "rgba(255,255,255,0.8)"; x.font = "500 13px Inter,sans-serif";
      (pts||[]).forEach((pt,j) => {
        const short = pt.length>52 ? pt.slice(0,52)+"…" : pt;
        x.fillText("▸ "+short, cx+14, cy+52+j*34);
      });
    });
    y += rowH*2 + 20;

    // big bet
    const bbg = x.createLinearGradient(M, y, W-M, y+160);
    bbg.addColorStop(0,"rgba(124,58,237,0.4)"); bbg.addColorStop(1,"rgba(0,245,255,0.15)");
    rr(M, y, W-M*2, 155, 16); x.fillStyle = bbg; x.fill();
    x.strokeStyle = "#7C3AED"; x.lineWidth = 2;
    rr(M, y, W-M*2, 155, 16); x.stroke();
    x.fillStyle = "#00F5FF"; x.font = "700 18px 'Courier New',monospace";
    x.textAlign = "left"; x.fillText("💡  THE BIG BET", M+20, y+38);
    wrap(result.bigBet, "700 22px Georgia,serif", W-M*2-48, 32, y+70, "#FFFFFF", "left", M+20);
    y += 175;

    // footer
    x.fillStyle = "rgba(255,255,255,0.3)"; x.font = "700 18px 'Courier New',monospace";
    x.textAlign = "center"; x.fillText("ROAST MY BRAND  ·  by Aarshi W", W/2, H-50);

    return c;
  }

  function makeCard() {
    if (!result) return;
    try { setCardUrl(drawCard().toDataURL("image/png")); setShowCard(true); }
    catch(e) { setToast("Couldn't build card. Try Copy instead."); }
  }

  async function saveCard() {
    if (!cardUrl) return;
    try {
      const blob = await (await fetch(cardUrl)).blob();
      const file = new File([blob], `audit-${brand}.png`, { type:"image/png" });
      if (navigator.canShare && navigator.canShare({files:[file]})) {
        await navigator.share({files:[file], title:"Brand Audit"});
        return;
      }
      const a = document.createElement("a"); a.href=cardUrl; a.download=`audit-${brand}.png`; a.click();
    } catch(e) { setToast("Long-press or right-click the image to save."); }
  }

  function copyText() {
    if (!result) return;
    const t = `BRAND AUDIT — ${brand.toUpperCase()}\nGrade: ${result.grade}\n"${result.verdict}"\n\nSWOT:\nS: ${result.swot.strengths.join(" | ")}\nW: ${result.swot.weaknesses.join(" | ")}\nO: ${result.swot.opportunities.join(" | ")}\nT: ${result.swot.threats.join(" | ")}\n\nBig Bet: ${result.bigBet}\n\n— by Aarshi W @ Roast My Brand`;
    navigator.clipboard?.writeText(t);
    setToast("✓ Copied!");
  }

  function reset() { setResult(null); setError(""); setBrand(""); setDesc(""); setCardUrl(""); }

  return (
    <div className="v3">
      <style>{CSS}</style>
      <div className="v3-bg">
        <div className="v3-blob" />
        <div className="v3-blob" />
        <div className="v3-blob" />
      </div>
      <div className="v3-grid" />

      <div className="v3-content">
        <div className="v3-tag"><span className="dot" />AI Brand Audits · Consultant Grade</div>

        <h1 className="v3-h1">
          <span className="hot">ROAST</span><br/>
          <span className="elec">MY</span><br/>
          BRAND
        </h1>

        <div className="v3-floats">
          {FLOAT_EMOJIS.map((e,i) => <span key={i} className="v3-fe">{e}</span>)}
        </div>

        <p className="v3-sub">
          Drop any brand — niche, tiny, or global — and get a full consultant-grade audit. SWOT, strategic burns, actionable recommendations, and the one big bet that could change everything.
        </p>

        {!result && (
          <div className="v3-card">
            <div className="v3-field">
              <label className="v3-label">Brand name</label>
              <input className="v3-input" placeholder="any brand, yours, a competitor, a tiny startup…"
                value={brand} onChange={e => setBrand(e.target.value)} onKeyDown={e => e.key==="Enter" && analyze()} />
            </div>
            <div className="v3-field">
              <label className="v3-label">Describe the brand <span style={{color:"#FF3366"}}>* required</span></label>
              <textarea className="v3-textarea" rows={3}
                placeholder="What do they sell? Who's the audience? What's their vibe? The more detail, the sharper the audit…"
                value={desc} onChange={e => setDesc(e.target.value)} />
              {!desc.trim() && brand.trim() && <div className="v3-req">← Required so I can audit niche brands properly</div>}
            </div>

            <label className="v3-label">Intensity level</label>
            <div className="v3-int-wrap">
              {INTENSITIES.map(({id, emoji, label}) => (
                <button key={id} data-lvl={id}
                  className={"v3-int-btn"+(intensity===id?" on":"")}
                  onClick={() => setIntensity(id)}>
                  <span className="v3-int-emoji">{emoji}</span>
                  {label}
                </button>
              ))}
            </div>

            <button className="v3-cta" onClick={analyze} disabled={!brand.trim()||!desc.trim()||loading}>
              {loading ? "Analyzing…" : "Run the Audit →"}
            </button>

            {loading && (
              <div className="v3-loading">
                <span className="v3-spinner">{SPINNERS[spinIdx]}</span>
                <div className="v3-load-text">{LOAD_LINES[loadIdx]}</div>
                <div className="v3-dots">
                  <div className="v3-dot"/><div className="v3-dot"/><div className="v3-dot"/>
                </div>
              </div>
            )}
            {error && <div className="v3-err">{error}</div>}
          </div>
        )}

        {result && (
          <div className="v3-report" ref={reportRef}>
            {/* Hero */}
            <div className="v3-hero">
              <span className="v3-grade">{result.grade}</span>
              <div className="v3-brand-lbl">Audit for "{brand}"</div>
              <div className="v3-verdict">"{result.verdict}"</div>
            </div>

            {/* SWOT */}
            <div className="v3-sec">
              <div className="v3-sec-head">
                <span className="v3-sec-icon">📊</span>
                <span className="v3-sec-title">SWOT Analysis</span>
                <div className="v3-sec-line"/>
              </div>
              <div className="v3-swot">
                {[
                  {k:"s", label:"Strengths", data:result.swot.strengths},
                  {k:"w", label:"Weaknesses", data:result.swot.weaknesses},
                  {k:"o", label:"Opportunities", data:result.swot.opportunities},
                  {k:"t", label:"Threats", data:result.swot.threats},
                ].map(({k,label,data}) => (
                  <div className={`v3-swot-cell ${k}`} key={k}>
                    <div className={`v3-swot-lbl ${k}`}>{label}</div>
                    <ul className="v3-swot-pts">
                      {(data||[]).map((pt,i) => <li key={i}>{pt}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Burns */}
            <div className="v3-sec">
              <div className="v3-sec-head">
                <span className="v3-sec-icon">🔥</span>
                <span className="v3-sec-title">Strategic Audit</span>
                <div className="v3-sec-line"/>
              </div>
              <div className="v3-burns">
                {(result.burns||[]).map((b,i) => (
                  <div className="v3-burn" key={i}>
                    <div className="v3-burn-lbl">{b.label}</div>
                    <div className="v3-burn-txt">{b.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recs */}
            <div className="v3-sec">
              <div className="v3-sec-head">
                <span className="v3-sec-icon">💡</span>
                <span className="v3-sec-title">Recommendations</span>
                <div className="v3-sec-line"/>
              </div>
              <div className="v3-recs">
                {(result.recommendations||[]).map((r,i) => (
                  <div className="v3-rec" key={i}>
                    <div className="v3-rec-num">{i+1}</div>
                    <div className="v3-rec-txt">{r}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Big Bet */}
            <div className="v3-sec">
              <div className="v3-sec-head">
                <span className="v3-sec-icon">🎯</span>
                <span className="v3-sec-title">The Big Bet</span>
                <div className="v3-sec-line"/>
              </div>
              <div className="v3-bigbet">
                <div className="v3-bigbet-lbl">Highest-leverage move right now</div>
                <div className="v3-bigbet-txt">{result.bigBet}</div>
              </div>
            </div>

            {/* Actions */}
            <div className="v3-actions">
              <button className="v3-btn hot" onClick={makeCard}>📤 Share audit</button>
              <button className="v3-btn" onClick={copyText}>📋 Copy text</button>
              <button className="v3-btn" onClick={reset}>🔄 New audit</button>
            </div>
            {toast && <div className="v3-toast">{toast}</div>}
          </div>
        )}

        {showCard && (
          <div className="v3-overlay" onClick={()=>setShowCard(false)}>
            <div className="v3-modal" onClick={e=>e.stopPropagation()}>
              <img src={cardUrl} alt="Brand audit card" />
              <div className="hint">Long-press (mobile) or right-click → Save image</div>
              <div className="v3-modal-btns">
                <button className="v3-btn hot" onClick={saveCard}>Share / Save</button>
                <button className="v3-btn" onClick={()=>setShowCard(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        <div className="v3-foot">
          Roast My Brand · AI-powered brand strategy · by Aarshi W
        </div>
      </div>
    </div>
  );
}
