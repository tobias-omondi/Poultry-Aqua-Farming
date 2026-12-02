import React, { useState, useRef, useEffect } from 'react'
import { X, Paperclip, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageLayout from './PageLayout'
import './LandingPage.css'
import './AIAdvisor.css'

const SUGGESTIONS = [
  'How many eggs will my layers produce next week?',
  'When should I harvest my broilers?',
  'Is my feed stock running low?',
  'What does the weather mean for my chicks?',
]

// fake data, will be replaced by the real API later
const askAdvisor = async (question, imageFile) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return imageFile
    ? 'I received your photo. Once the AI service is connected, I will analyse it for health problems.'
    : `You asked: "${question}". The AI service is not connected yet.`
}

const AIAdvisor = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello, I am your ChakFarm advisor. Ask me about your flocks, feed, eggs or harvest.' },
  ])
  const [input, setInput] = useState('')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text) => {
    const question = text.trim()
    if ((!question && !image) || loading) return

    const preview = image ? URL.createObjectURL(image) : null
    setMessages((prev) => [...prev, { role: 'user', text: question, image: preview }])
    setInput('')
    setLoading(true)

    try {
      const reply = await askAdvisor(question, image)
      setMessages((prev) => [...prev, { role: 'ai', text: reply }])
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'ai', text: 'Sorry, something went wrong. Please try again.' }])
    } finally {
      setImage(null)
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <PageLayout>
      <div className="ai-page">
        <div className="ai-head">
          <div className="ai-eyebrow"><span className="ai-eyebrow-dot" />AI on the farm</div>
          <h1 className="ai-title">ChakFarm <em>AI Advisor</em></h1>
          <p className="ai-subtitle">Ask anything about your flocks, feed, eggs and harvest.</p>
        </div>

        <div className="ai-chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="ai-chip" onClick={() => send(s)}>{s}</button>
          ))}
        </div>

        <div className="ai-card">
          <div className="ai-chat">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ai-msg-${m.role}`}>
                {m.image && <img src={m.image} alt="uploaded" className="ai-msg-img" />}
                {m.text && <p>{m.text}</p>}
              </div>
            ))}
            {loading && <div className="ai-msg ai-msg-ai ai-typing"><span /><span /><span /></div>}
            <div ref={endRef} />
          </div>

          {image && (
            <div className="ai-attached">
              <span>{image.name}</span>
              <button onClick={() => setImage(null)} aria-label="Remove photo">
                <X size={16} />
              </button>
            </div>
          )}

          <div className="ai-input-row">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0] || null)}
            />
            <button className="ai-icon-btn" onClick={() => fileRef.current.click()} aria-label="Attach photo">
              <Paperclip size={18} />
            </button>
            <input
              className="ai-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about your farm..."
            />
            <button className="ai-send" onClick={() => send(input)} disabled={loading} aria-label="Send">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
      <footer className="lg-footer">
        <div className="lg-footer-top">
          <div>
            <div className="lg-footer-brand">ChakFarm</div>
            <p className="lg-footer-desc">Farm intelligence for the modern African farmer. Built in Nairobi, Kenya.</p>
          </div>
          <div>
            <div className="lg-footer-head">Platform</div>
            <ul className="lg-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/register">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <div className="lg-footer-head">Legal</div>
            <ul className="lg-footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <div className="lg-footer-head">Contact</div>
            <ul className="lg-footer-links">
              <li><a href="mailto:hello@chakfarm.co.ke">hello@chakfarm.co.ke</a></li>
              <li><a href="#">Nairobi, Kenya</a></li>
            </ul>
          </div>
        </div>
        <div className="lg-footer-bottom">
          <span>© 2026 ChakFarm. Built in Nairobi.</span>
          <span>Kenya Data Protection Act 2019 compliant</span>
        </div>
      </footer>
    </PageLayout>
  )
}

export default AIAdvisor