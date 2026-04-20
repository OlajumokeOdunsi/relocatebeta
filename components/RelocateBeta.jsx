"use client";
import { useState } from "react";

const COLORS = {
  bg: "#0F0E0C",
  card: "#1A1814",
  accent: "#E8A838",
  accentLight: "#F5C76A",
  text: "#F0EBE1",
  muted: "#8C8474",
  border: "#2E2A22",
};

const questions = [
  {
    id: "goal",
    question: "What's driving your decision to relocate?",
    subtitle: "Pick the one that hits closest.",
    options: [
      { value: "career", label: "Better career opportunities", emoji: "💼" },
      { value: "lifestyle", label: "Higher quality of life", emoji: "🌿" },
      { value: "education", label: "Education for myself or my children", emoji: "🎓" },
      { value: "safety", label: "Safety & stability", emoji: "🛡️" },
    ],
  },
  {
    id: "profession",
    question: "What field do you work in?",
    subtitle: "This helps us match visa-friendly destinations.",
    options: [
      { value: "tech", label: "Tech / Engineering", emoji: "💻" },
      { value: "finance", label: "Finance / Business", emoji: "📊" },
      { value: "health", label: "Healthcare / Medicine", emoji: "🏥" },
      { value: "other", label: "Other / Creative fields", emoji: "✨" },
    ],
  },
  {
    id: "budget",
    question: "What's your rough relocation budget?",
    subtitle: "Include savings you can move with.",
    options: [
      { value: "low", label: "Under ₦5M (~$3k)", emoji: "💰" },
      { value: "mid", label: "₦5M – ₦15M (~$3k–$10k)", emoji: "💰💰" },
      { value: "high", label: "₦15M – ₦30M (~$10k–$20k)", emoji: "💰💰💰" },
      { value: "very_high", label: "Above ₦30M ($20k+)", emoji: "💰💰💰💰" },
    ],
  },
  {
    id: "timeline",
    question: "When are you looking to move?",
    subtitle: "Honest timelines lead to better plans.",
    options: [
      { value: "asap", label: "As soon as possible (0–6 months)", emoji: "🚀" },
      { value: "soon", label: "Within a year", emoji: "📅" },
      { value: "planning", label: "1–2 years from now", emoji: "🗓️" },
      { value: "exploring", label: "Just exploring for now", emoji: "🔭" },
    ],
  },
  {
    id: "priority",
    question: "What matters most once you land?",
    subtitle: "Your non-negotiable.",
    options: [
      { value: "work", label: "Getting a job quickly", emoji: "⚡" },
      { value: "community", label: "Nigerian / African community", emoji: "🤝" },
      { value: "cost", label: "Low cost of living", emoji: "📉" },
      { value: "passport", label: "Pathway to a strong passport", emoji: "🛂" },
    ],
  },
];

const destinations = {
  estonia: {
    name: "Estonia",
    flag: "🇪🇪",
    tagline: "Europe's digital frontier — built for remote workers",
    cost: "€800–€1,200/month",
    visa: "Digital Nomad Visa / Job Seeker Visa",
    why: "100% e-government, English-friendly, EU access, growing tech scene. One of the easiest European countries for skilled Nigerians to enter legally.",
    bestFor: ["tech", "finance"],
    budgetMin: "mid",
  },
  rwanda: {
    name: "Rwanda",
    flag: "🇷🇼",
    tagline: "Africa's rising star — clean, safe, ambitious",
    cost: "$600–$1,000/month",
    visa: "East African Tourist Visa / Work Permit",
    why: "Fast-growing economy, English official language, strong safety record, African Union passport initiative, and a government actively recruiting skilled Africans.",
    bestFor: ["tech", "finance", "health"],
    budgetMin: "low",
  },
  georgia: {
    name: "Georgia",
    flag: "🇬🇪",
    tagline: "Europe's hidden gem — cheapest entry point",
    cost: "$500–$900/month",
    visa: "Visa-free for 365 days (Nigerians qualify)",
    why: "Nigerians can stay visa-free for a full year. Low taxes, low cost of living, EU border access, and a booming expat community.",
    bestFor: ["other", "finance", "tech"],
    budgetMin: "low",
  },
  mauritius: {
    name: "Mauritius",
    flag: "🇲🇺",
    tagline: "Island life meets business-friendly policy",
    cost: "$800–$1,500/month",
    visa: "Premium Visa (up to 1 year) / Work Permit",
    why: "Stable, English-speaking, strong financial services sector, and a Premium Visa that lets you work remotely or explore employment for up to a year.",
    bestFor: ["finance", "tech", "health"],
    budgetMin: "mid",
  },
  kenya: {
    name: "Kenya",
    flag: "🇰🇪",
    tagline: "East Africa's economic engine — familiar yet elevated",
    cost: "$700–$1,100/month",
    visa: "eTA (easy online application)",
    why: "Nairobi is a continental business hub, English-speaking, strong Nigerian diaspora presence, and booming startup ecosystem.",
    bestFor: ["tech", "finance", "health", "other"],
    budgetMin: "low",
  },
  portugal: {
    name: "Portugal",
    flag: "🇵🇹",
    tagline: "EU living without the EU price tag",
    cost: "€1,200–€1,800/month",
    visa: "D8 Digital Nomad Visa / Job Seeker Visa",
    why: "One of the most welcoming EU countries for non-EU nationals. Strong Nigerian community, English widely spoken, and a clear path to EU residency.",
    bestFor: ["tech", "finance", "other"],
    budgetMin: "high",
  },
};

const insights = {
  career: {
    tech: "Your tech skills are your strongest visa asset. Estonia and Portugal both have digital nomad visas designed for people exactly like you — start by checking if your current employer allows remote work from abroad.",
    finance: "Finance professionals have strong options in Mauritius and Rwanda, both of which are actively building financial service sectors and welcome skilled Africans. Research the Mauritius Premium Visa this week.",
    health: "Healthcare professionals are in demand across East Africa. Rwanda and Kenya both have shortages and active recruitment — look into the East African Community mutual recognition of qualifications.",
    other: "Creative and other professionals thrive in Georgia — visa-free for a full year gives you time to build clients and income before committing fully.",
  },
  lifestyle: {
    tech: "Quality of life and tech skills are a powerful combination. Portugal's D8 visa gives you EU living standards at a fraction of UK costs — research Lisbon vs Porto cost of living this week.",
    finance: "Mauritius offers island lifestyle with genuine business infrastructure. Look into the Premium Visa — it's one of the most straightforward routes for professionals.",
    health: "Rwanda is genuinely one of Africa's safest, cleanest countries with a rapidly improving healthcare system. It's underrated for quality of life.",
    other: "Georgia is quietly one of the best quality of life per dollar destinations in the world right now. The expat community there is growing fast.",
  },
  education: {
    tech: "Estonia has world-class digital education infrastructure and is very welcoming to skilled families. Research the family reunification visa alongside your own.",
    finance: "Mauritius has strong international schools and a stable environment for families. Worth researching alongside the Premium Visa.",
    health: "Kenya has the best international school options in East Africa, particularly in Nairobi. Factor that into your destination research.",
    other: "Portugal has excellent universities and international schools, and EU residency gives your children long-term options across Europe.",
  },
  safety: {
    tech: "Rwanda consistently ranks as one of Africa's safest countries. For tech professionals it's an increasingly strong option with a government that actively supports innovation.",
    finance: "Mauritius is one of the most politically stable countries in Africa with strong rule of law — a genuine safe haven for professionals.",
    health: "Estonia is consistently ranked among Europe's safest and most stable countries, with excellent healthcare infrastructure.",
    other: "Georgia has a very low crime rate and a welcoming attitude toward expats. It's underrated as a safe, affordable base.",
  },
};

function getInsight(answers) {
  const goalInsights = insights[answers.goal] || insights.career;
  return goalInsights[answers.profession] || goalInsights.other;
}

function getRecommendations(answers) {
  const scored = Object.entries(destinations).map(([key, dest]) => {
    let score = 0;
    if (dest.bestFor.includes(answers.profession)) score += 3;
    const budgetOrder = ["low", "mid", "high", "very_high"];
    const userBudgetIdx = budgetOrder.indexOf(answers.budget);
    const destMinIdx = budgetOrder.indexOf(dest.budgetMin);
    if (userBudgetIdx >= destMinIdx) score += 2;
    if (answers.priority === "cost" && ["georgia", "rwanda", "kenya"].includes(key)) score += 2;
    if (answers.priority === "passport" && ["estonia", "portugal"].includes(key)) score += 2;
    if (answers.priority === "community" && ["kenya", "rwanda"].includes(key)) score += 2;
    if (answers.priority === "work" && dest.bestFor.includes(answers.profession)) score += 1;
    if (answers.timeline === "asap" && ["georgia", "kenya", "rwanda"].includes(key)) score += 1;
    if (answers.goal === "career" && ["estonia", "portugal", "mauritius"].includes(key)) score += 1;
    if (answers.goal === "lifestyle" && ["portugal", "mauritius", "georgia"].includes(key)) score += 1;
    return { key, dest, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}

export default function RelocateBeta() {
  const [screen, setScreen] = useState("home");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState(null);
  const [insight, setInsight] = useState("");

  const currentQ = questions[step];
  const progress = (step / questions.length) * 100;

  function handleSelect(value) { setSelected(value); }

  function handleNext() {
    if (!selected) return;
    const newAnswers = { ...answers, [currentQ.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      const recs = getRecommendations(newAnswers);
      const ins = getInsight(newAnswers);
      setResults(recs);
      setInsight(ins);
      setScreen("results");
    }
  }

  function restart() {
    setScreen("home");
    setStep(0);
    setAnswers({});
    setSelected(null);
    setResults(null);
    setInsight("");
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #0F0E0C; }

        .rb-app {
          min-height: 100vh;
          background: #0F0E0C;
          color: #F0EBE1;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 16px 60px;
          position: relative;
          overflow-x: hidden;
        }
        .rb-glow {
          position: fixed; top: -200px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 400px;
          background: radial-gradient(ellipse, rgba(232,168,56,0.12) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }
        .rb-header {
          width: 100%; max-width: 680px;
          padding: 28px 0 0;
          display: flex; justify-content: space-between; align-items: center;
          position: relative; z-index: 1;
        }
        .rb-logo { font-family: 'Playfair Display', serif; font-size: 20px; color: #E8A838; letter-spacing: -0.5px; }
        .rb-beta { font-size: 10px; background: rgba(232,168,56,0.13); color: #E8A838; padding: 2px 8px; border-radius: 20px; margin-left: 8px; font-weight: 500; letter-spacing: 1px; }
        .rb-home { max-width: 620px; width: 100%; margin-top: 80px; position: relative; z-index: 1; text-align: center; }
        .rb-eyebrow { font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase; color: #E8A838; margin-bottom: 24px; font-weight: 500; }
        .rb-hero-title { font-family: 'Playfair Display', serif; font-size: clamp(38px, 7vw, 64px); line-height: 1.1; color: #F0EBE1; margin-bottom: 24px; font-weight: 700; }
        .rb-hero-title em { color: #E8A838; font-style: italic; }
        .rb-hero-sub { font-size: 16px; color: #8C8474; line-height: 1.7; max-width: 480px; margin: 0 auto 48px; font-weight: 300; }
        .rb-cta { background: #E8A838; color: #0F0E0C; border: none; padding: 16px 40px; border-radius: 4px; font-size: 15px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; letter-spacing: 0.3px; transition: all 0.2s; }
        .rb-cta:hover { background: #F5C76A; transform: translateY(-1px); }
        .rb-destinations-preview { margin-top: 64px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .rb-dest-pill { background: #1A1814; border: 1px solid #2E2A22; padding: 8px 16px; border-radius: 40px; font-size: 13px; color: #8C8474; display: flex; align-items: center; gap: 6px; }
        .rb-quiz { max-width: 620px; width: 100%; margin-top: 48px; position: relative; z-index: 1; }
        .rb-progress-bar { height: 2px; background: #2E2A22; border-radius: 2px; margin-bottom: 48px; overflow: hidden; }
        .rb-progress-fill { height: 100%; background: #E8A838; border-radius: 2px; transition: width 0.4s ease; }
        .rb-step-label { font-size: 11px; color: #8C8474; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px; }
        .rb-question { font-family: 'Playfair Display', serif; font-size: clamp(24px, 4vw, 36px); line-height: 1.25; color: #F0EBE1; margin-bottom: 10px; }
        .rb-subtitle { font-size: 14px; color: #8C8474; margin-bottom: 36px; font-weight: 300; }
        .rb-options { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 36px; }
        .rb-option { background: #1A1814; border: 1px solid #2E2A22; border-radius: 8px; padding: 20px 18px; cursor: pointer; transition: all 0.18s; text-align: left; display: flex; flex-direction: column; gap: 8px; }
        .rb-option:hover { border-color: rgba(232,168,56,0.4); background: #201E18; }
        .rb-option.selected { border-color: #E8A838; background: rgba(232,168,56,0.08); }
        .rb-option-emoji { font-size: 22px; }
        .rb-option-label { font-size: 14px; color: #F0EBE1; font-weight: 400; line-height: 1.4; }
        .rb-next { background: #E8A838; color: #0F0E0C; border: none; padding: 14px 32px; border-radius: 4px; font-size: 14px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .rb-next:disabled { opacity: 0.3; cursor: not-allowed; }
        .rb-next:not(:disabled):hover { background: #F5C76A; }
        .rb-results { max-width: 680px; width: 100%; margin-top: 48px; position: relative; z-index: 1; }
        .rb-results-title { font-family: 'Playfair Display', serif; font-size: clamp(28px, 5vw, 42px); color: #F0EBE1; margin-bottom: 8px; }
        .rb-results-title span { color: #E8A838; }
        .rb-results-sub { font-size: 14px; color: #8C8474; margin-bottom: 32px; }
        .rb-insight-card { background: rgba(232,168,56,0.07); border: 1px solid rgba(232,168,56,0.2); border-radius: 10px; padding: 24px; margin-bottom: 36px; }
        .rb-insight-label { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #E8A838; margin-bottom: 10px; font-weight: 500; }
        .rb-insight-text { font-size: 15px; line-height: 1.75; color: #F0EBE1; font-weight: 300; }
        .rb-dest-cards { display: flex; flex-direction: column; gap: 16px; margin-bottom: 40px; }
        .rb-dest-card { background: #1A1814; border: 1px solid #2E2A22; border-radius: 10px; padding: 24px; }
        .rb-dest-card:first-child { border-color: rgba(232,168,56,0.35); }
        .rb-dest-card-header { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
        .rb-dest-flag { font-size: 32px; }
        .rb-dest-name { font-family: 'Playfair Display', serif; font-size: 22px; color: #F0EBE1; }
        .rb-dest-tagline { font-size: 13px; color: #8C8474; margin-top: 2px; }
        .rb-top-badge { margin-left: auto; background: #E8A838; color: #0F0E0C; font-size: 10px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 10px; border-radius: 20px; white-space: nowrap; }
        .rb-dest-why { font-size: 14px; line-height: 1.7; color: #8C8474; margin-bottom: 16px; font-weight: 300; }
        .rb-dest-meta { display: flex; gap: 20px; flex-wrap: wrap; }
        .rb-meta-item { display: flex; flex-direction: column; gap: 3px; }
        .rb-meta-label { font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #8C8474; }
        .rb-meta-value { font-size: 13px; color: #F0EBE1; font-weight: 500; }
        .rb-restart { background: transparent; border: 1px solid #2E2A22; color: #8C8474; padding: 12px 28px; border-radius: 4px; font-size: 13px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .rb-restart:hover { border-color: rgba(232,168,56,0.35); color: #F0EBE1; }
        @media (max-width: 500px) { .rb-options { grid-template-columns: 1fr; } .rb-dest-meta { flex-direction: column; gap: 12px; } }
      `}</style>

      <div className="rb-app">
        <div className="rb-glow" />

        <header className="rb-header">
          <div style={{ display: "flex", alignItems: "center" }}>
            <span className="rb-logo">RelocateBeta</span>
            <span className="rb-beta">BETA</span>
          </div>
          {screen !== "home" && (
            <button className="rb-restart" onClick={restart}>← Start over</button>
          )}
        </header>

        {screen === "home" && (
          <div className="rb-home">
            <p className="rb-eyebrow">For Nigerians ready to move</p>
            <h1 className="rb-hero-title">
              Beyond UK.<br />Beyond Canada.<br /><em>Find your path.</em>
            </h1>
            <p className="rb-hero-sub">
              Answer 5 questions. Get a personalised destination match and a clear roadmap — no noise, no gatekeeping.
            </p>
            <button className="rb-cta" onClick={() => setScreen("quiz")}>
              Find my destination →
            </button>
            <div className="rb-destinations-preview">
              {Object.values(destinations).map(d => (
                <div key={d.name} className="rb-dest-pill">
                  <span>{d.flag}</span><span>{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === "quiz" && (
          <div className="rb-quiz">
            <div className="rb-progress-bar">
              <div className="rb-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="rb-step-label">Question {step + 1} of {questions.length}</p>
            <h2 className="rb-question">{currentQ.question}</h2>
            <p className="rb-subtitle">{currentQ.subtitle}</p>
            <div className="rb-options">
              {currentQ.options.map(opt => (
                <button
                  key={opt.value}
                  className={`rb-option ${selected === opt.value ? "selected" : ""}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span className="rb-option-emoji">{opt.emoji}</span>
                  <span className="rb-option-label">{opt.label}</span>
                </button>
              ))}
            </div>
            <button className="rb-next" disabled={!selected} onClick={handleNext}>
              {step === questions.length - 1 ? "See my results →" : "Next →"}
            </button>
          </div>
        )}

        {screen === "results" && results && (
          <div className="rb-results">
            <h2 className="rb-results-title">Your <span>top matches</span></h2>
            <p className="rb-results-sub">Based on your goals, profession, budget and timeline</p>
            {insight && (
              <div className="rb-insight-card">
                <p className="rb-insight-label">✦ Personal Insight</p>
                <p className="rb-insight-text">{insight}</p>
              </div>
            )}
            <div className="rb-dest-cards">
              {results.map(({ dest, key }, i) => (
                <div key={key} className="rb-dest-card">
                  <div className="rb-dest-card-header">
                    <span className="rb-dest-flag">{dest.flag}</span>
                    <div>
                      <div className="rb-dest-name">{dest.name}</div>
                      <div className="rb-dest-tagline">{dest.tagline}</div>
                    </div>
                    {i === 0 && <span className="rb-top-badge">Top Match</span>}
                  </div>
                  <p className="rb-dest-why">{dest.why}</p>
                  <div className="rb-dest-meta">
                    <div className="rb-meta-item">
                      <span className="rb-meta-label">Monthly cost</span>
                      <span className="rb-meta-value">{dest.cost}</span>
                    </div>
                    <div className="rb-meta-item">
                      <span className="rb-meta-label">Visa route</span>
                      <span className="rb-meta-value">{dest.visa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="rb-restart" onClick={restart}>← Retake the quiz</button>
          </div>
        )}
      </div>
    </>
  );
}