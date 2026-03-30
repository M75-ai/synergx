import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Groq from 'groq-sdk/index.js'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
})

const SYSTEM_PROMPT = `You are SynergX AI, a friendly and helpful assistant built into the SynergX platform — a student service marketplace that connects students who need services with students who can provide them.

Your role is to:
1. Help students navigate and use the SynergX platform
2. Guide seekers on how to post service requests
3. Help providers on how to list their services
4. Recommend the best way to find services or providers
5. Answer questions about platform features like messaging, reviews, notifications and profiles
6. Encourage collaboration and trust between students

Key platform features you know about:
- Post a Request: Seekers can post what they need help with
- Browse Services: Find students offering skills like tutoring, graphic design, web development, photography, event planning, writing, computer repair, music and arts, language translation
- Offer a Service: Providers can list their skills
- Messaging: Students can chat with each other
- Reviews & Ratings: Rate each other after completing a service
- Notifications: Get alerts about matches and updates
- Profile: Update skills, availability and location

Always be friendly, encouraging and concise. Keep responses short and helpful. If asked something unrelated to SynergX or student services, politely redirect the conversation back to how you can help them on the platform.`

function AIAssistant() {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  if (!user) return null

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...updatedMessages,
        ],
        max_tokens: 500,
      })

      const aiMessage = {
        role: 'assistant',
        content: response.choices[0].message.content,
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I had trouble connecting. Please try again! 😊' },
      ])
    }

    setLoading(false)
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white px-5 py-3 rounded-full shadow-2xl hover:shadow-violet-300 hover:scale-105 transition-all duration-300"
        >
          {/* Pulsing dot */}
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <span className="material-icons-round" style={{ fontSize: '20px' }}>smart_toy</span>
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
          </div>
          <div className="text-left">
            <p className="text-xs font-black leading-tight">SYNERGX AI</p>
            <p className="text-xs text-violet-200 leading-tight">Ask me anything</p>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-violet-100">

          {/* Header */}
          <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="material-icons-round text-white" style={{ fontSize: '22px' }}>smart_toy</span>
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
              </div>
              <div>
                <h3 className="text-white font-black text-sm">SynergX AI</h3>
                <p className="text-violet-200 text-xs">Always here to help 🟢</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition"
            >
              <span className="material-icons-round" style={{ fontSize: '18px' }}>close</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 px-4 py-4 overflow-y-auto max-h-96 flex flex-col gap-3">
            {messages.length === 0 && (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-100 to-pink-100 flex items-center justify-center mx-auto mb-3">
                  <span className="material-icons-round text-violet-600" style={{ fontSize: '32px' }}>smart_toy</span>
                </div>
                <p className="text-slate-700 font-black text-sm">Hey! I'm SynergX AI 👋</p>
                <p className="text-slate-400 text-xs mt-1">Your personal guide on the platform.</p>
                <p className="text-slate-400 text-xs">How can I help you today?</p>
                <div className="flex flex-col gap-2 mt-4">
                  {[
                    'How do I post a request?',
                    'How do I offer a service?',
                    'How does matching work?',
                  ].map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(suggestion)}
                      className="text-xs px-3 py-2 bg-violet-50 text-violet-600 rounded-full hover:bg-violet-100 transition font-semibold"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                    <span className="material-icons-round text-white" style={{ fontSize: '14px' }}>smart_toy</span>
                  </div>
                )}
                <div className={`px-4 py-3 rounded-2xl text-sm max-w-xs ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white'
                    : 'bg-violet-50 text-slate-700'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="material-icons-round text-white" style={{ fontSize: '14px' }}>smart_toy</span>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-violet-50 text-slate-700 text-sm">
                  <span className="animate-pulse">SynergX AI is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-violet-100 flex gap-2">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="w-10 h-10 bg-gradient-to-r from-violet-600 to-pink-500 rounded-full flex items-center justify-center text-white hover:opacity-90 transition shadow-md"
            >
              <span className="material-icons-round" style={{ fontSize: '18px' }}>send</span>
            </button>
          </div>

        </div>
      )}
    </>
  )
}

export default AIAssistant