// Daily AI Briefing — Übersicht widget
// Drop this file (or the whole ai-briefing.widget folder) into:
//   ~/Library/Application Support/Übersicht/widgets/
// Then open Übersicht. The widget appears on your desktop.
//
// This is a STATIC widget showing the June 28, 2026 briefing.
// To refresh it later, replace the `data` block below (or re-run the
// briefing task and regenerate this file).

export const refreshFrequency = false; // static content, no polling

const updated = "Saturday, June 28, 2026";

const data = [
  {
    cat: "🚀 Launches",
    color: "#5ad1a6",
    items: [
      "OpenAI starts gated GPT-5.6 rollout (Sol / Terra / Luna)",
      "OpenAI + Broadcom reveal first custom chip, 'Jalapeño'",
      "Mythos 5 & GPT-5.6 Sol restricted to approved partners",
    ],
  },
  {
    cat: "🔬 Research",
    color: "#6ea8fe",
    items: [
      "AI helps overturn an 80-year-old math conjecture",
      "48% on FrontierMath Tier 4; inference costs down ~100x",
      "30B open model hits 64% on a real coding benchmark",
    ],
  },
  {
    cat: "💰 Business",
    color: "#ffb454",
    items: [
      "DeepMind brain drain: 4 senior exits, ~$269B off Alphabet",
      "Qualcomm to buy Modular for ~$4B",
      "Baseten raises $1.5B Series F",
    ],
  },
  {
    cat: "⚖️ Policy",
    color: "#ff7a93",
    items: [
      "Trump EO reshapes US model-release norms",
      "Bipartisan Great American AI Act draft released",
      "EU softens AI Act high-risk timeline",
    ],
  },
];

export const className = `
  top: 60px;
  right: 40px;
  width: 340px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #e8edf6;
  background: linear-gradient(180deg, rgba(18,24,38,0.92), rgba(15,21,33,0.92));
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 18px;
  padding: 18px 18px 14px;
  box-shadow: 0 18px 50px rgba(0,0,0,0.45);

  .hd { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:12px; }
  .ttl { font-size:15px; font-weight:800; letter-spacing:-0.01em; }
  .date { font-size:10.5px; color:#9aa7bd; }

  .cat { margin-bottom:11px; }
  .cat:last-child { margin-bottom:2px; }
  .label { display:flex; align-items:center; gap:7px; font-size:12.5px; font-weight:700; margin-bottom:4px; }
  .dot { width:8px; height:8px; border-radius:50%; flex:0 0 auto; }
  ul { list-style:none; margin:0; padding:0 0 0 15px; }
  li { font-size:11.5px; line-height:1.45; color:#cdd6e6; margin-bottom:2px; position:relative; }
  li:before { content:"·"; position:absolute; left:-10px; color:#5b6677; }

  .ft { margin-top:12px; padding-top:9px; border-top:1px solid rgba(255,255,255,0.07);
        font-size:10px; color:#7c889c; text-align:center; }
`;

export const render = () => {
  return (
    <div>
      <div className="hd">
        <div className="ttl">Daily AI Briefing</div>
        <div className="date">{updated}</div>
      </div>
      {data.map((d) => (
        <div className="cat" key={d.cat}>
          <div className="label">
            <span className="dot" style={{ background: d.color }} />
            {d.cat}
          </div>
          <ul>
            {d.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="ft">Built with Claude · full briefing on the web page</div>
    </div>
  );
};
