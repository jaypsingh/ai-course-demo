import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, Bot, Check, ChevronRight, CircleHelp, Headphones, Sparkles } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import './style.css'

const fallbackFaqs = [
  { icon: '📦', category: 'ORDERS', question: 'Where is my order?', answer: 'Your order usually arrives within 3–5 business days. You can find its status in the confirmation email.' },
  { icon: '↩️', category: 'RETURNS', question: 'How do returns work?', answer: 'You can request a return within 30 days of delivery. Items should be in their original condition.' },
  { icon: '💳', category: 'BILLING', question: 'When will I be charged?', answer: 'Payment is processed when your order ships. A receipt is sent to your email right after.' },
]

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

function App() {
  const [faqs, setFaqs] = useState(fallbackFaqs)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi there! 👋 I’m here to help. What can I answer for you today?' },
  ])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('faq_entries')
      .select('id, question, answer')
      .eq('is_published', true)
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data?.length) {
          setFaqs(data.map((item) => ({ ...item, icon: '✦', category: 'HELP' })))
        }
      })
  }, [])

  function sendMessage(text = draft) {
    const clean = text.trim()
    if (!clean) return
    const faq = faqs.find((item) => `${item.question} ${item.answer}`.toLowerCase().includes(clean.toLowerCase()))
    const reply = faq?.answer ?? 'Thanks for reaching out! This demo can help with orders, returns, and billing. Try asking about one of those topics.'
    setMessages((current) => [...current, { from: 'you', text: clean }, { from: 'bot', text: reply }])
    setDraft('')
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="YourAIHelper home"><span className="brand-mark"><Sparkles size={18} /></span><span>YourAI<span className="brand-soft">Helper</span></span></a>
        <div className="top-actions"><span className="demo-tag"><span className="status-dot" /> Demo data</span><button className="help-link" onClick={() => document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth' })}><CircleHelp size={17} /> Help center</button><a className="author-link" href="https://www.linkedin.com/in/jayprakashs/" target="_blank" rel="noopener noreferrer">JayP Singh</a></div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> FRIENDLY SUPPORT, RIGHT HERE</div><h1>How can we<br />help <span>today?</span></h1><p>Quick answers and a friendly conversation, whenever you need them. Pick a popular question or say hello below.</p><div className="hero-note"><span className="note-icon"><Check size={14} /></span> Helpful answers, in a few clicks</div></div>
          <div className="hero-art" aria-hidden="true"><div className="art-glow" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card"><div className="art-card-head"><div className="tiny-avatar"><Bot size={19} /></div><span className="art-live" /> <span className="art-live-label">HERE TO HELP</span></div><div className="art-message">Hey! What can I help you figure out?</div><div className="art-reply">I have a question about an order</div><div className="art-message small">Absolutely, let’s take a look ✨</div></div><div className="float-star star-a">✦</div><div className="float-star star-b">✧</div><div className="float-pill"><span>✳</span> Always happy to help</div></div>
        </section>

        <section className="faq-section" id="faqs"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> A GOOD PLACE TO START</div><h2>Popular questions</h2></div><span className="browse-label">BROWSE TOPICS <ChevronRight size={15} /></span></div><div className="faq-grid">{faqs.map((faq) => <button className="faq-card" key={faq.id ?? faq.question} onClick={() => sendMessage(faq.question)}><span className="faq-icon">{faq.icon}</span><span className="faq-category">{faq.category}</span><span className="faq-question">{faq.question}</span><span className="faq-answer">{faq.answer}</span><span className="faq-arrow"><ChevronRight size={16} /></span></button>)}</div></section>

        <section className="chat-section"><div className="chat-intro"><div className="eyebrow"><span className="eyebrow-line" /> NEED SOMETHING ELSE?</div><h2>Let’s chat.</h2><p>Ask a question in your own words. We’ll point you in the right direction.</p><div className="chat-hours"><span className="status-dot" /> Available now <span className="hours-divider">·</span> Usually replies instantly</div></div><div className="chat-card"><div className="chat-head"><div className="chat-avatar"><Headphones size={19} /></div><div className="chat-title"><strong>YourAIHelper</strong><span><i /> Here to help</span></div><span className="chat-more">···</span></div><div className="chat-messages" aria-live="polite">{messages.map((message, i) => <div className={`message-row ${message.from}`} key={i}>{message.from === 'bot' && <div className="message-avatar"><Bot size={14} /></div>}<div className="message-bubble">{message.text}</div></div>)}</div><form className="chat-compose" onSubmit={(event) => { event.preventDefault(); sendMessage() }}><input aria-label="Type your message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message…" /><button aria-label="Send message" type="submit"><ArrowUp size={17} /></button></form><div className="chat-foot">A little help goes a long way <span>✦</span></div></div></section>
      </main>
      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sparkles size={15} /></span><span>YourAI<span className="brand-soft">Helper</span></span></a><span>Made for the moments you need a hand.</span><span className="footer-demo">CLASSROOM DEMO <span>·</span> FICTIONAL DATA</span></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
