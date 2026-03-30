import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Messages() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) navigate('/login')
    fetchUsers()
  }, [user])

  useEffect(() => {
    if (selectedUser) fetchMessages()
  }, [selectedUser])

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .neq('id', user.id)

    if (!error) setUsers(data)
    setLoading(false)
  }

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('messages')
      .select('*, sender:profiles!sender_id(full_name), receiver:profiles!receiver_id(full_name)')
      .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
      .order('created_at', { ascending: true })

    if (!error) {
      const filtered = data.filter(
        (m) => m.sender_id === selectedUser.id || m.receiver_id === selectedUser.id
      )
      setMessages(filtered)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return

    const { error } = await supabase.from('messages').insert({
      sender_id: user.id,
      receiver_id: selectedUser.id,
      content: newMessage,
    })

    if (!error) {
      setNewMessage('')
      fetchMessages()
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F7FF]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1
          onClick={() => navigate('/dashboard')}
          className="text-2xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent tracking-tight cursor-pointer"
        >
          SYNERGX
        </h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 text-sm font-semibold text-violet-600 hover:bg-violet-50 rounded-full transition"
        >
          ← Back to Dashboard
        </button>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-8 py-10 text-white text-center">
        <h2 className="text-4xl font-black mb-2">My <span className="text-violet-200">Messages</span></h2>
        <p className="text-violet-100 text-sm">Chat with other students on the platform.</p>
      </div>

      {/* Chat Layout */}
      <div className="max-w-6xl mx-auto px-8 py-10 flex gap-6">

        {/* Users List */}
        <div className="w-72 bg-white rounded-3xl shadow-md p-4 h-fit">
          <h3 className="text-lg font-black text-slate-700 mb-4 px-2">Students</h3>
          {loading ? (
            <p className="text-slate-400 text-sm px-2">Loading...</p>
          ) : users.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">👥</div>
              <p className="text-slate-400 text-sm">No other students yet.</p>
            </div>
          ) : (
            users.map((u) => (
              <div
                key={u.id}
                onClick={() => setSelectedUser(u)}
                className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition mb-2 ${
                  selectedUser?.id === u.id
                    ? 'bg-gradient-to-r from-violet-50 to-pink-50 border-2 border-violet-200'
                    : 'hover:bg-violet-50'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center text-white font-black text-sm">
                  {u.full_name?.charAt(0) || '?'}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">{u.full_name}</p>
                  <p className="text-xs text-slate-400 capitalize">{u.role}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-3xl shadow-md flex flex-col overflow-hidden">
          {!selectedUser ? (
            <div className="flex-1 flex items-center justify-center py-20">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-lg font-bold text-slate-700 mb-2">Start a conversation</h3>
                <p className="text-slate-400 text-sm">Select a student from the left to start messaging</p>
              </div>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-violet-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center text-white font-black text-sm">
                  {selectedUser.full_name?.charAt(0) || '?'}
                </div>
                <div>
                  <h3 className="font-bold text-slate-700">{selectedUser.full_name}</h3>
                  <p className="text-xs text-slate-400 capitalize">{selectedUser.role}</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 px-6 py-4 flex flex-col gap-3 overflow-y-auto max-h-96">
                {messages.length === 0 ? (
                  <div className="text-center mt-10">
                    <div className="text-4xl mb-2">👋</div>
                    <p className="text-slate-400 text-sm">No messages yet. Say hello!</p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`px-4 py-3 rounded-2xl text-sm max-w-xs shadow-sm ${
                        msg.sender_id === user.id
                          ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white'
                          : 'bg-violet-50 text-slate-700 border border-violet-100'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Input */}
              <div className="px-6 py-4 border-t border-violet-100 flex gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
                />
                <button
                  onClick={sendMessage}
                  className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold rounded-2xl hover:opacity-90 transition shadow-md"
                >
                  Send
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messages