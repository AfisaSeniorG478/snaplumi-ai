import { useState, useRef, useEffect } from "react";

const API = (import.meta as any).env.VITE_API_URL || "https://snaplumi-ai.onrender.com";
type Msg = { role: "user" | "assistant"; text: string };

const navItems = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "chat", label: "AI Chat", icon: "💬" },
  { id: "image", label: "Image Studio", icon: "🎨" },
  { id: "video", label: "Video Studio", icon: "🎬" },
  { id: "voice", label: "Voice Studio", icon: "🎙️" },
  { id: "docs", label: "Documents", icon: "📄" },
  { id: "dev", label: "Developer Tools", icon: "🛠️" },
  { id: "workspace", label: "Workspace", icon: "📁" },
];

export default function App() {
  const [page, setPage] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", text: "Hi, I'm SnapLumi AI by AfiZa Zenior. How can I help you today?" }]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  function go(id: string) { setPage(id); setMenuOpen(false); window.scrollTo(0,0); }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = input; setInput("");
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: userMsg, history: [] }) });
      const data: any = await res.json();
      setMessages((m) => [...m, { role: "assistant", text: data.reply || data.response || "No reply" }]);
    } catch { setMessages((m) => [...m, { role: "assistant", text: "Could not reach backend. Check Render is live." }]); }
    setLoading(false);
  }

  const renderText = (t: string) => t.split("\n").map((line, i) => {
    if (line.startsWith("### ")) return <h4 key={i} style={{ margin: "8px 0 4px" }}>{line.replace("### ", "")}</h4>;
    if (line.startsWith("## ")) return <h3 key={i} style={{ margin: "10px 0 5px" }}>{line.replace("## ", "")}</h3>;
    if (line.startsWith("- ") || line.startsWith("* ")) return <div key={i} style={{ margin: "3px 0 3px 12px" }}>• {line.slice(2)}</div>;
    if (line.trim().startsWith("|")) return null;
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return <div key={i} style={{ margin: "3px 0", wordBreak: "break-word" }}>{parts.map((p, j) => p.startsWith("**") ? <b key={j}>{p.replace(/\*\*/g, "")}</b> : p)}</div>;
  });

  const sidebar = (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#a855f7,#ec4899)", display: "grid", placeItems: "center", fontSize: 20 }}>✦</div>
        <b style={{ fontSize: 20 }}>SnapLumi AI</b>
      </div>
      <div style={{ fontSize: 12, color: "#888", margin: "10px 0 6px" }}>AI APPLICATIONS</div>
      {navItems.map((n) => (
        <button key={n.id} onClick={() => go(n.id)} style={{ textAlign: "left", padding: "12px", borderRadius: 10, border: "none", cursor: "pointer", background: page === n.id ? "#2a2a4a" : "transparent", color: page === n.id ? "white" : "#aaa", fontSize: 15, marginBottom: 2, width: "100%" }}>
          {n.icon} &nbsp;{n.label} {n.id === "home" && <span style={{ float: "right", background: "#a855f7", padding: "1px 7px", borderRadius: 20, fontSize: 11 }}>New</span>}
        </button>
      ))}
      <div style={{ fontSize: 12, color: "#888", margin: "16px 0 6px" }}>ACCOUNT</div>
      <div style={{ padding: "10px 12px", color: "#aaa", fontSize: 14 }}>💎 Subscriptions</div>
      <div style={{ padding: "10px 12px", color: "#aaa", fontSize: 14 }}>⚙️ Settings</div>
      <div style={{ marginTop: "auto", background: "#1e1e35", padding: 14, borderRadius: 14 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 38, height: 38, minWidth: 38, borderRadius: "50%", background: "linear-gradient(135deg,#f472b6,#a855f7)", display: "grid", placeItems: "center", fontWeight: 700 }}>A</div>
          <div style={{ minWidth: 0 }}><div style={{ fontWeight: 700, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>AfiZa_Zenior</div><div style={{ fontSize: 11, color: "#a855f7" }}>Founder</div></div>
        </div>
        <div style={{ fontSize: 11, color: "#888", marginTop: 10 }}>AI Credits Remaining</div>
        <div style={{ height: 6, background: "#333", borderRadius: 10, marginTop: 4 }}><div style={{ width: "68%", height: 6, background: "linear-gradient(90deg,#a855f7,#ec4899)", borderRadius: 10 }} /></div>
        <div style={{ fontSize: 11, marginTop: 6 }}>1,258 / 2,000</div>
      </div>
    </>
  );

  return (
    <div className="app">
      <style>{`
        *{box-sizing:border-box} html,body{margin:0;padding:0;overflow-x:hidden;background:#0f0f1a}
        .app{display:flex;min-height:100vh;background:#0f0f1a;color:white;font-family:Inter,system-ui,sans-serif}
        .sidebar{width:250px;min-width:250px;background:#151525;padding:20px;display:flex;flex-direction:column;position:fixed;height:100vh;left:0;top:0;z-index:40}
        .topbar{display:none}
        .overlay{display:none}
        .main{margin-left:250px;flex:1;padding:24px;width:calc(100% - 250px);max-width:1200px;min-width:0}
        .hero{display:flex;justify-content:space-between;align-items:center;gap:20px;background:linear-gradient(90deg,#1a1033,#2a0a3a,#0a2a3a);border-radius:18px;padding:24px;margin-bottom:20px;border:1px solid #333;flex-wrap:wrap}
        .hero h2{font-size:32px;margin:12px 0 6px;line-height:1.1}
        .hero-emoji{font-size:110px;line-height:1}
        .split{display:flex;gap:16px}
        .tools{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-top:16px}
        .head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap}
        .chat-box{height:60vh;overflow-y:auto}
        .bubble{max-width:80%}
        @media(max-width:1024px){
          .sidebar{transform:translateX(-100%);transition:transform .25s ease}
          .sidebar.open{transform:translateX(0);box-shadow:0 0 0 9999px rgba(0,0,0,.6)}
          .main{margin-left:0;width:100%;padding:16px}
          .topbar{display:flex;align-items:center;gap:12px;background:#151525;padding:12px 16px;position:sticky;top:0;z-index:30}
          .hero h2{font-size:28px} .hero-emoji{font-size:72px}
          .tools{grid-template-columns:1fr 1fr}
        }
        @media(max-width:768px){
          .split{flex-direction:column}
          .hero{flex-direction:column;text-align:left;align-items:flex-start}
          .hero-emoji{font-size:56px}
          .hero h2{font-size:24px}
          .tools{grid-template-columns:1fr 1fr}
          .bubble{max-width:92%}
        }
        @media(max-width:425px){
          .main{padding:12px}
          .tools{grid-template-columns:1fr}
          .hero{padding:18px}
          .head h1{font-size:22px}
          .chat-box{height:55vh}
        }
        @media(max-width:320px){ .hero h2{font-size:21px} .topbar b{font-size:16px} }
        @media(min-width:1920px){ .main{max-width:1400px;margin-left:250px;margin-right:auto} }
      `}</style>

      {/* DESKTOP SIDEBAR */}
      <div className={`sidebar ${menuOpen ? "open" : ""}`}>{sidebar}</div>

      {/* MOBILE TOPBAR */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
        <div className="topbar">
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "#2a2a4a", color: "white", border: "none", fontSize: 20, width: 44, height: 44, borderRadius: 10, cursor: "pointer" }}>☰</button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#a855f7,#ec4899)", display: "grid", placeItems: "center" }}>✦</div><b>SnapLumi AI</b></div>
          <button onClick={() => go("chat")} style={{ marginLeft: "auto", background: "#a855f7", color: "white", border: "none", padding: "10px 14px", borderRadius: 20, fontWeight: 700, cursor: "pointer" }}>＋ Chat</button>
        </div>

        <div className="main">
          {page === "home" && (
            <>
              <div className="head"><div><h1 style={{ margin: 0, fontSize: 28 }}>Welcome to SnapLumi AI</h1><p style={{ color: "#aaa", margin: "4px 0" }}>Your all-in-one AI creation studio</p></div>
                <button onClick={() => go("chat")} style={{ background: "#a855f7", color: "white", border: "none", padding: "12px 18px", borderRadius: 20, cursor: "pointer", fontWeight: 700 }}>＋ New Chat</button></div>

              <div className="hero"><div style={{ flex: 1, minWidth: 260 }}>
                <span style={{ background: "#a855f7", padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>✦ AI POWERED CREATIVITY</span>
                <h2>Create Anything.<br />Imagine Everything.</h2>
                <p style={{ color: "#ccc", maxWidth: 420 }}>Generate stunning images, videos, voiceovers and documents — all in one place.</p>
                <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
                  <button onClick={() => go("chat")} style={{ background: "white", color: "black", border: "none", padding: "12px 18px", borderRadius: 20, fontWeight: 700, cursor: "pointer" }}>Start Creating →</button>
                  <button onClick={() => go("image")} style={{ background: "transparent", color: "white", border: "1px solid #555", padding: "12px 18px", borderRadius: 20, cursor: "pointer" }}>Explore Tools</button>
                </div></div>
                <div className="hero-emoji">🤖🌍</div></div>

              <div className="split">
                <div style={{ flex: 2, minWidth: 0, background: "#1a1a2e", borderRadius: 16, padding: 16 }}>
                  <b>💬 AI Chat</b> <span style={{ color: "#888", fontSize: 12 }}> — Chat with SnapLumi</span>
                  <div style={{ background: "#0f0f1a", borderRadius: 12, padding: 12, marginTop: 10, height: 120, overflow: "hidden", fontSize: 13, color: "#ccc" }}>
                    {messages.slice(-2).map((m, i) => (<div key={i} style={{ wordBreak: "break-word" }}><b>{m.role === "user" ? "You" : "SnapLumi"}:</b> {m.text.slice(0, 120)}...</div>))}
                  </div>
                  <form onSubmit={send} style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask SnapLumi anything..." style={{ flex: 1, minWidth: 0, background: "#0f0f1a", border: "1px solid #333", color: "white", padding: "12px 14px", borderRadius: 20, outline: "none" }} />
                    <button style={{ background: "#a855f7", color: "white", border: "none", padding: "12px 18px", borderRadius: 20, cursor: "pointer", whiteSpace: "nowrap" }}>Send →</button>
                  </form>
                </div>
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ background: "#1a1a2e", borderRadius: 16, padding: 16 }}><b>🤖 Your AI Companion</b><p style={{ fontSize: 13, color: "#aaa" }}>SnapLumi is here to help you create, write, code and imagine.</p><button onClick={() => go("chat")} style={{ width: "100%", background: "#a855f7", color: "white", border: "none", padding: "12px", borderRadius: 12, cursor: "pointer" }}>Chat Now</button></div>
                  <div style={{ background: "#1a1a2e", borderRadius: 16, padding: 16 }}><b>💎 Subscription Plans</b><div style={{ fontSize: 13, marginTop: 8, lineHeight: 1.7 }}>Free — 2,000 credits<br />Pro — $19/mo<br />Ultra — $49/mo</div><button style={{ width: "100%", marginTop: 10, background: "white", color: "black", border: "none", padding: "12px", borderRadius: 12, fontWeight: 700 }}>Upgrade to Pro</button></div>
                </div>
              </div>

              <div className="tools">
                {[["🎨", "Image Studio", "Generate art, photos", "image"], ["🎬", "Video Studio", "Create AI videos", "video"], ["🎙️", "Voice Studio", "Clone & generate voice", "voice"], ["📄", "Documents", "Write docs & resumes", "docs"]].map(([icon, title, desc, id]) => (
                  <div key={title} onClick={() => go(id)} style={{ background: "#1a1a2e", padding: 16, borderRadius: 16, cursor: "pointer" }}>
                    <div style={{ fontSize: 28 }}>{icon}</div><b style={{ display: "block", marginTop: 8 }}>{title}</b><div style={{ fontSize: 12, color: "#888" }}>{desc}</div><div style={{ color: "#a855f7", fontSize: 13, marginTop: 8 }}>Open →</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {page === "chat" && (
            <div>
              <h1 style={{ margin: "0 0 4px" }}>AI Chat</h1><p style={{ color: "#aaa", marginTop: 0 }}>Chat with SnapLumi AI by AfiZa Zenior</p>
              <div className="chat-box" style={{ background: "#1a1a2e", borderRadius: 16, padding: 16 }}>
                {messages.map((m, i) => (<div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 10 }}>
                  <div className="bubble" style={{ background: m.role === "user" ? "#a855f7" : "#262640", padding: "12px 16px", borderRadius: 16, fontSize: 14, lineHeight: 1.5, wordBreak: "break-word", minWidth: 0 }}>{renderText(m.text)}</div></div>))}
                {loading && <div style={{ color: "#aaa", fontSize: 13 }}>SnapLumi is thinking...</div>}<div ref={bottomRef} />
              </div>
              <form onSubmit={send} style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask SnapLumi anything..." style={{ flex: 1, minWidth: 0, background: "#1a1a2e", border: "1px solid #333", color: "white", padding: "14px 18px", borderRadius: 24, outline: "none" }} />
                <button style={{ background: "#a855f7", color: "white", border: "none", padding: "14px 18px", borderRadius: 24, cursor: "pointer", fontWeight: 700, whiteSpace: "nowrap" }}>Send →</button>
              </form>
              <button onClick={() => go("home")} style={{ background: "transparent", color: "#aaa", border: "none", marginTop: 10, cursor: "pointer" }}>← Back to Home</button>
            </div>
          )}

          {["image", "video", "voice", "docs", "dev", "workspace"].includes(page) && (
            <div style={{ textAlign: "center", padding: "40px 12px" }}>
              <div style={{ fontSize: 64 }}>{page === "image" ? "🎨" : page === "video" ? "🎬" : page === "voice" ? "🎙️" : page === "docs" ? "📄" : page === "dev" ? "🛠️" : "📁"}</div>
              <h1>{navItems.find((n) => n.id === page)?.label}</h1><p style={{ color: "#aaa" }}>Coming soon in V2.1 — we're wiring this to real AI next.</p>
              <button onClick={() => go("chat")} style={{ background: "#a855f7", color: "white", border: "none", padding: "12px 22px", borderRadius: 20, cursor: "pointer", fontWeight: 700, marginTop: 10 }}>Use AI Chat Instead →</button>
              <br /><button onClick={() => go("home")} style={{ background: "transparent", color: "#aaa", border: "none", marginTop: 12, cursor: "pointer" }}>← Back Home</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
