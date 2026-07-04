"use client";
import { useState, useEffect, useRef } from "react";

const categories = [
  { id: "general", label: "General" },
  { id: "essay", label: "Essay" },
  { id: "image", label: "Image" },
  { id: "code", label: "Code" },
  { id: "career", label: "Career" },
  { id: "business", label: "Business" },
  { id: "creative", label: "Creative" },
  { id: "study", label: "Study" },
];

const placeholders = {
  general: "e.g. I want to summarize a long article into key points...",
  essay: "e.g. I need an essay about climate change for my English class...",
  image: "e.g. A futuristic city at night with neon lights and flying cars...",
  code: "e.g. I want to build a to-do list app with HTML and JavaScript...",
  career: "e.g. I need a cover letter for a software engineering internship...",
  business: "e.g. I want product descriptions for my handmade jewelry store...",
  creative: "e.g. A short horror story set in an abandoned hospital...",
  study: "e.g. Help me understand the water cycle for my geography exam...",
};

function TypingText({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    idx.current = 0;
    const interval = setInterval(() => {
      if (idx.current < text.length) {
        setDisplayed(text.slice(0, idx.current + 1));
        idx.current++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 7);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && (
        <span className="inline-block w-0.5 h-3.5 bg-[#00ff95] ml-0.5 animate-pulse align-middle" />
      )}
    </span>
  );
}

export default function Home() {
  const [category, setCategory] = useState("general");
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
  }, []);

  async function generate() {
    if (!idea.trim()) { setError("Describe what you want to do first."); return; }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, category }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError("Something went wrong. Try again.");
    }
    setLoading(false);
  }

  function copy() {
    if (!result?.prompt) return;
    navigator.clipboard.writeText(result.prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  return (
    <main className="min-h-screen bg-[#060a08] text-white overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl" style={{background:"radial-gradient(ellipse,#00ff9518 0%,transparent 70%)"}} />
        <div className="absolute top-1/3 left-0 w-[250px] h-[250px] rounded-full blur-3xl" style={{background:"radial-gradient(ellipse,#f59e0b0c 0%,transparent 70%)"}} />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[200px] rounded-full blur-3xl" style={{background:"radial-gradient(ellipse,#00ff9510 0%,transparent 70%)"}} />
        <div className="absolute inset-0 opacity-[0.035]" style={{backgroundImage:"linear-gradient(#00ff95 1px,transparent 1px),linear-gradient(90deg,#00ff95 1px,transparent 1px)",backgroundSize:"50px 50px"}} />
      </div>

      <div
        className="relative z-10 px-5 py-10 max-w-6xl mx-auto transition-all duration-700"
        style={{opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(16px)"}}
      >
        {/* Nav / Wordmark */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="text-3xl font-black tracking-tighter text-white leading-none">
              id<span className="text-[#00ff95]">e</span>on
            </div>
            <div className="text-[10px] text-[#1a3a2a] tracking-[3px] uppercase mt-0.5">Prompt Generator</div>
          </div>
          <div className="flex items-center gap-2 bg-[#0a1a12] border border-[#00ff9525] rounded-full px-3 py-1.5 text-[11px] text-[#00cc75]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff95] animate-pulse" />
            AI-powered
          </div>
        </div>

        {/* Hero */}
        <div className="text-center mb-10">
          <p className="text-[11px] text-[#1a4a2a] tracking-[3px] uppercase mb-3">Stop guessing. Start prompting.</p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-white leading-tight mb-3">
            Your idea.<br />
            <span className="text-[#00ff95]" style={{textShadow:"0 0 40px #00ff9530"}}>
              The perfect prompt.
            </span>
          </h1>
          <p className="text-sm text-[#1a4a2a] leading-relaxed max-w-sm mx-auto">
            Describe anything in plain language. Ideon turns it into a prompt that actually works.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{transitionDelay:`${i * 25}ms`}}
              className={`px-4 py-1.5 rounded-md text-xs border font-semibold transition-all duration-150 active:scale-90 cursor-pointer tracking-wide
                ${category === cat.id
                  ? "bg-[#0a1a12] border-[#00ff95] text-[#00ff95]"
                  : "bg-[#080f0c] border-[#0f2a1f] text-[#1a4a2a] hover:border-[#00ff9540] hover:text-[#00cc75] hover:bg-[#0a1510]"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Left — Input */}
          <div className="bg-[#080f0c] border border-[#0f2a1f] rounded-2xl p-6 flex flex-col">
            <p className="text-[10px] text-[#1a3a2a] uppercase tracking-widest mb-3">Your idea</p>

            <div className="bg-[#060a08] border border-[#0f2a1f] rounded-xl p-4 mb-2 flex-1 focus-within:border-[#00ff9540] transition-colors duration-200">
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value.slice(0, 600))}
                onKeyDown={(e) => { if (e.key === "Enter" && e.metaKey) generate(); }}
                placeholder={placeholders[category]}
                rows={7}
                className="w-full bg-transparent outline-none text-sm text-[#a0c8b0] placeholder-[#0f2a1f] resize-none leading-relaxed"
              />
            </div>

            <p className={`text-xs text-right mb-4 transition-colors ${idea.length > 40 ? "text-[#00cc7550]" : "text-[#0f2a1f]"}`}>
              {idea.length} / 600
            </p>

            <button
              onClick={generate}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-black tracking-wide cursor-pointer transition-all duration-150 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed"
              style={{background: loading ? "#00cc70" : "#00ff95", color:"#020a05"}}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#020a05] animate-bounce" style={{animationDelay:"0ms"}} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#020a05] animate-bounce" style={{animationDelay:"150ms"}} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#020a05] animate-bounce" style={{animationDelay:"300ms"}} />
                  </span>
                  Generating...
                </span>
              ) : "Generate prompt ✦"}
            </button>

            {error && <p className="text-xs text-red-400/70 mt-3 text-center">{error}</p>}
          </div>

          {/* Right — Output */}
          <div className="bg-[#080f0c] border border-[#0f2a1f] rounded-2xl p-6 flex flex-col">
            {!result && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                <div className="w-12 h-12 rounded-xl border border-[#00ff9520] bg-[#0a1a12] flex items-center justify-center mb-4 text-[#00ff9530] text-2xl">
                  ✦
                </div>
                <p className="text-sm text-[#1a3a2a]">Your prompt will appear here</p>
                <p className="text-xs text-[#0f2010] mt-1">Describe your idea and hit generate</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center py-12">
                <div className="flex gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#00ff95] animate-bounce" style={{animationDelay:"0ms"}} />
                  <span className="w-2 h-2 rounded-full bg-[#00ff95] animate-bounce" style={{animationDelay:"150ms"}} />
                  <span className="w-2 h-2 rounded-full bg-[#00ff95] animate-bounce" style={{animationDelay:"300ms"}} />
                </div>
                <p className="text-sm text-[#1a3a2a]">Crafting your prompt...</p>
              </div>
            )}

            {result && (
              <div className="flex flex-col flex-1" style={{animation:"fadeUp 0.3s ease forwards"}}>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff95] animate-pulse" />
                    <span className="text-[10px] text-[#1a3a2a] uppercase tracking-widest">Your prompt</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={generate}
                      className="text-xs text-[#1a3a2a] border border-[#0f2a1f] px-2.5 py-1.5 rounded-lg hover:border-[#00ff9540] hover:text-[#00cc75] active:scale-95 transition-all duration-150 cursor-pointer"
                    >
                      ↺ Retry
                    </button>
                    <button
                      onClick={copy}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 active:scale-95 cursor-pointer font-semibold
                        ${copied
                          ? "border-[#00ff9540] text-[#00ff95] bg-[#0a1a12]"
                          : "border-[#0f2a1f] text-[#00cc75] hover:border-[#00ff9540] hover:bg-[#0a1510]"
                        }`}
                    >
                      {copied ? "✓ Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="bg-[#060a08] border border-[#0f2a1f] rounded-xl p-4 mb-4 flex-1">
                  <p className="text-sm text-[#00cc75] leading-relaxed font-mono whitespace-pre-wrap">
                    <TypingText text={result.prompt} />
                  </p>
                </div>

                {result.tip && (
                  <div className="border-l-2 border-[#00ff9530] pl-4 py-1">
                    <p className="text-xs text-[#1a4a2a] leading-relaxed">
                      <span className="text-[#f59e0b] font-semibold">Tip: </span>
                      {result.tip}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[#0f2a1f] text-[11px] mt-10 tracking-widest uppercase">
          ideon <span className="text-[#00ff9530]">✦</span> turn any idea into a prompt
        </p>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}