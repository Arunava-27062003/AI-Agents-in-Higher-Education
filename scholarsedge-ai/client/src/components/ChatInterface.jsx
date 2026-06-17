import { useState, useEffect, useRef, useCallback } from 'react'
import { Send, Mic, MicOff, Volume2, VolumeX, LogOut, GraduationCap, Bot } from 'lucide-react'
import MessageBubble from './MessageBubble'

export default function ChatInterface({ user, onLogout }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggestedReplies, setSuggestedReplies] = useState([])
  const [ttsEnabled, setTtsEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [error, setError] = useState(null)

  const messagesEndRef = useRef(null)
  const recognitionRef = useRef(null)
  const inputRef = useRef(null)
  const isTeacher = user.type === 'teacher'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const speak = useCallback(
    (text) => {
      if (!ttsEnabled || !window.speechSynthesis) return
      window.speechSynthesis.cancel()
      const clean = text
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/#{1,6}\s/g, '')
        .replace(/\|[^\n]+\|/g, '')
        .replace(/```[\s\S]*?```/g, 'code block')
        .replace(/\[.\]\s/g, '')
        .replace(/\n+/g, '. ')
        .trim()
        .slice(0, 500)

      const utt = new SpeechSynthesisUtterance(clean)
      utt.rate = 0.95
      utt.pitch = 1.0
      const voices = window.speechSynthesis.getVoices()
      const voice = voices.find((v) => v.lang.startsWith('en'))
      if (voice) utt.voice = voice
      window.speechSynthesis.speak(utt)
    },
    [ttsEnabled]
  )

  const appendBot = (text, quick) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + 1, role: 'assistant', content: text, timestamp: new Date() },
    ])
    setSuggestedReplies(quick || [])
    speak(text)
  }

  useEffect(() => {
    const greet = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/greet', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ agentType: user.type, studentId: user.studentId }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Server error')
        appendBot(data.message, data.suggestedReplies)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    greet()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const sendMessage = async (text) => {
    const trimmed = text?.trim()
    if (!trimmed || loading) return

    const userMsg = { id: Date.now(), role: 'user', content: trimmed, timestamp: new Date() }
    const allMessages = [...messages, userMsg]

    setMessages(allMessages)
    setInput('')
    setSuggestedReplies([])
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: allMessages.map((m) => ({ role: m.role, content: m.content })),
          agentType: user.type,
          studentId: user.studentId,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Server error')
      appendBot(data.message, data.suggestedReplies)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleVoiceInput = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      setError('Voice input is not supported in this browser. Please use Chrome.')
      return
    }

    if (isListening) {
      recognitionRef.current?.stop()
      return
    }

    const rec = new SR()
    rec.continuous = false
    rec.interimResults = true
    rec.lang = 'en-IN'

    rec.onstart = () => setIsListening(true)
    rec.onend = () => setIsListening(false)
    rec.onerror = () => setIsListening(false)

    rec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join('')
      setInput(transcript)
      if (e.results[e.results.length - 1].isFinal) {
        setIsListening(false)
      }
    }

    rec.start()
    recognitionRef.current = rec
  }

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  const agentLabel = isTeacher ? 'Teacher Dashboard' : 'Student Assistant'
  const AgentIcon = isTeacher ? GraduationCap : Bot

  return (
    <div className="h-screen flex flex-col" style={{ background: '#080F25' }}>
      {/* Header */}
      <header
        className="flex items-center gap-3 px-4 h-14 shrink-0 border-b border-white/8"
        style={{ background: '#1B3575' }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0"
          style={{ background: '#C9A030', color: '#0D1B3E' }}
        >
          {user.name
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 2)}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-bold leading-tight truncate">{user.name}</p>
          <p className="text-white/35 text-xs">{agentLabel}</p>
        </div>

        {/* Brand chip */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg" style={{ background: 'rgba(201,160,48,0.12)', border: '1px solid rgba(201,160,48,0.2)' }}>
          <AgentIcon size={11} style={{ color: '#C9A030' }} />
          <span className="text-[11px] font-semibold" style={{ color: '#C9A030' }}>
            ScholarsEdge AI
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              if (ttsEnabled) window.speechSynthesis?.cancel()
              setTtsEnabled((p) => !p)
            }}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
            title={ttsEnabled ? 'Disable voice output' : 'Enable voice output'}
          >
            {ttsEnabled ? (
              <Volume2 size={15} className="text-yellow-300" />
            ) : (
              <VolumeX size={15} className="text-white/30" />
            )}
          </button>
          <button
            onClick={onLogout}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
            title="Logout"
          >
            <LogOut size={15} className="text-white/30" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ background: 'linear-gradient(180deg, #0D1B3E 0%, #080F25 100%)' }}
      >
        <div className="max-w-2xl mx-auto space-y-3">
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isTeacher={isTeacher}
              formatTime={formatTime}
            />
          ))}

          {loading && (
            <div className="flex items-end gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                style={{ background: '#C9A030' }}
              >
                <AgentIcon size={13} className="text-[#0D1B3E]" />
              </div>
              <div
                className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1"
                style={{ background: '#1E3A6E' }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full animate-bounce inline-block"
                    style={{
                      background: 'rgba(255,255,255,0.4)',
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div
              className="rounded-xl p-3 text-sm"
              style={{
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#FCA5A5',
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Replies */}
      {suggestedReplies.length > 0 && !loading && (
        <div
          className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar border-t"
          style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)' }}
        >
          {suggestedReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => sendMessage(reply)}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-80 active:scale-95"
              style={{
                background: 'rgba(201,160,48,0.1)',
                border: '1px solid rgba(201,160,48,0.35)',
                color: '#C9A030',
              }}
            >
              {reply}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div
        className="px-3 py-3 shrink-0 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.35)' }}
      >
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          <button
            onClick={toggleVoiceInput}
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all"
            style={
              isListening
                ? { background: '#C9A030' }
                : {
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }
            }
            title={isListening ? 'Stop listening' : 'Speak'}
          >
            {isListening ? (
              <MicOff size={16} className="text-[#0D1B3E]" />
            ) : (
              <Mic size={16} className="text-white/40" />
            )}
          </button>

          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage(input)
              }
            }}
            placeholder={isListening ? '🎤 Listening...' : 'Type a message or speak…'}
            disabled={loading}
            className="flex-1 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none disabled:opacity-50"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          />

          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all disabled:opacity-25"
            style={{ background: '#C9A030' }}
            title="Send"
          >
            <Send size={15} className="text-[#0D1B3E]" />
          </button>
        </div>
      </div>
    </div>
  )
}
