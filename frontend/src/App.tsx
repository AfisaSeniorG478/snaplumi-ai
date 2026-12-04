import { useState, useEffect, useRef } from 'react'

type Msg = { role: 'user' | 'ai', text: string }

export default function App() {
  const [messages, setMessages] = useState<Msg[]>(() => {
    const saved = localStorage.getItem('snaplumi-chat')
    return saved ? JSON.parse(saved) : [{ role: 'ai', text: "Hi, I'm SnapLumi AI by AfiZa_Zenior. Ideas. Intelligence. Innovation. Ask me anything!" }]
  })
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem('snaplumi-chat', JSON.stringify(messages))
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg: Msg = { role: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: "Backend not running. Start uvicorn on port 8000." }])
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 750, margin: '0 auto', padding: 20, fontFamily: 'sans-serif', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>✨ SnapLumi AI</h1>
        <button onClick={() => setMessages([{ role: 'ai', text: "Chat cleared. What next?" }])} style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid #ddd', cursor: 'pointer' }}>Clear Chat</button>
      </div>
      <p style={{ color: '#666', marginTop: -10 }}>By AfiZa_Zenior • Ideas. Intelligence. Innovation.</p>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, padding: '10px 0' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#000' : '#f1f1f1', color: m.role === 'user' ? '#fff' : '#000', padding: '12px 16px', borderRadius: 18, maxWidth: '80%', whiteSpace: 'pre-wrap' }}>
            {m.text}
            {m.role === 'ai' && <button onClick={() => navigator.clipboard.writeText(m.text)} style={{ display: 'block', marginTop: 8, fontSize: 12, cursor: 'pointer', border: 'none', background: 'transparent', color: '#555' }}>📋 Copy</button>}
          </div>
        ))}
        {loading && <div style={{ background: '#f1f1f1', padding: '12px 16px', borderRadius: 18, width: 'fit-content' }}>SnapLumi is typing...</div>}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask SnapLumi anything..." style={{ flex: 1, padding: 14, borderRadius: 25, border: '1px solid #ddd', outline: 'none' }} />
        <button onClick={send} disabled={loading} style={{ padding: '0 22px', borderRadius: 25, background: '#000', color: '#fff', border: 'none', cursor: 'pointer' }}>→</button>
      </div>
    </div>
  )
}