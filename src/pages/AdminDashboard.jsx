import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [requests, setRequests] = useState([])
  const [services, setServices] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [clearingFeedback, setClearingFeedback] = useState(false)

  useEffect(() => {
    if (!user) navigate('/login')
    if (profile && profile.role !== 'admin') navigate('/dashboard')
    fetchData()
  }, [user, profile])

  const fetchData = async () => {
    const [usersRes, requestsRes, servicesRes, feedbackRes] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('requests').select('*, profiles!seeker_id(full_name)').order('created_at', { ascending: false }),
      supabase.from('services').select('*, profiles!provider_id(full_name)').order('created_at', { ascending: false }),
      supabase.from('feedback').select('*').order('created_at', { ascending: false }),
    ])

    if (!usersRes.error) setUsers(usersRes.data)
    if (!requestsRes.error) setRequests(requestsRes.data)
    if (!servicesRes.error) setServices(servicesRes.data)
    if (!feedbackRes.error) setFeedbacks(feedbackRes.data)
    setLoading(false)
  }

  const deleteUser = async (id) => {
    await supabase.from('profiles').delete().eq('id', id)
    fetchData()
  }

  const deleteRequest = async (id) => {
    await supabase.from('requests').delete().eq('id', id)
    fetchData()
  }

  const deleteService = async (id) => {
    await supabase.from('services').delete().eq('id', id)
    fetchData()
  }

  const deleteFeedback = async (id) => {
    await supabase.from('feedback').delete().eq('id', id)
    fetchData()
  }

  const clearAllFeedback = async () => {
    const confirmed = window.confirm('Are you sure you want to delete ALL feedback? This cannot be undone.')
    if (!confirmed) return
    setClearingFeedback(true)
    await supabase.from('feedback').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    setClearingFeedback(false)
    fetchData()
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'accepted': return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'in_progress': return 'text-violet-600 bg-violet-50 border-violet-200'
      case 'completed': return 'text-green-600 bg-green-50 border-green-200'
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-slate-600 bg-slate-50 border-slate-200'
    }
  }

  const tabs = ['overview', 'users', 'requests', 'services', 'feedback']

  return (
    <div className="min-h-screen bg-[#F8F7FF]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent tracking-tight">
            SYNERGX
          </h1>
          <span className="px-3 py-1 text-xs font-bold text-violet-600 bg-violet-100 rounded-full">
            🛡️ Admin
          </span>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 text-sm font-semibold text-violet-600 hover:bg-violet-50 rounded-full transition"
        >
          ← Back to Dashboard
        </button>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-8 py-12 text-white text-center">
        <h2 className="text-4xl font-black mb-2">Admin <span className="text-violet-200">Dashboard</span></h2>
        <p className="text-violet-100 text-sm">Monitor and manage all platform activity.</p>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12">

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {[
            { value: users.length, label: 'Total Users', icon: '👥', gradient: 'from-violet-500 to-purple-600' },
            { value: requests.length, label: 'Total Requests', icon: '📋', gradient: 'from-pink-500 to-rose-500' },
            { value: services.length, label: 'Total Services', icon: '🛠️', gradient: 'from-orange-400 to-pink-500' },
            { value: feedbacks.length, label: 'Total Feedback', icon: '💬', gradient: 'from-green-400 to-teal-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-md p-6 text-center hover:shadow-lg transition">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center text-2xl mx-auto mb-3 shadow-md`}>
                {stat.icon}
              </div>
              <h3 className={`text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                {stat.value}
              </h3>
              <p className="text-sm text-slate-400 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 bg-white p-2 rounded-2xl shadow-sm w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition capitalize ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-violet-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">⏳</div>
            <p className="text-slate-400">Loading data...</p>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl shadow-md p-6">
                  <h3 className="text-lg font-black text-slate-700 mb-6">Platform Summary</h3>
                  <div className="flex flex-col gap-4">
                    {[
                      { label: 'Total users registered', value: users.length, color: 'text-violet-600' },
                      { label: 'Total service requests', value: requests.length, color: 'text-pink-600' },
                      { label: 'Total services listed', value: services.length, color: 'text-orange-500' },
                      { label: 'Total feedback received', value: feedbacks.length, color: 'text-green-600' },
                      { label: 'Pending requests', value: requests.filter(r => r.status === 'pending').length, color: 'text-yellow-600' },
                      { label: 'Completed requests', value: requests.filter(r => r.status === 'completed').length, color: 'text-green-600' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                        <p className="text-sm text-slate-500">{item.label}</p>
                        <span className={`font-black text-lg ${item.color}`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-violet-600 to-pink-500 rounded-3xl shadow-md p-6 text-white">
                  <h3 className="text-lg font-black mb-4">Quick Stats</h3>
                  <div className="flex flex-col gap-3">
                    <div className="bg-white/20 rounded-2xl p-4">
                      <p className="text-violet-200 text-xs mb-1">Completion Rate</p>
                      <p className="text-3xl font-black">
                        {requests.length > 0
                          ? Math.round((requests.filter(r => r.status === 'completed').length / requests.length) * 100)
                          : 0}%
                      </p>
                    </div>
                    <div className="bg-white/20 rounded-2xl p-4">
                      <p className="text-violet-200 text-xs mb-1">Average Rating</p>
                      <p className="text-3xl font-black">
                        {feedbacks.length > 0
                          ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
                          : 'N/A'} ⭐
                      </p>
                    </div>
                    <div className="bg-white/20 rounded-2xl p-4">
                      <p className="text-violet-200 text-xs mb-1">Active Services</p>
                      <p className="text-3xl font-black">{services.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="flex flex-col gap-4">
                {users.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl shadow-md">
                    <div className="text-5xl mb-4">👥</div>
                    <p className="text-slate-400">No users yet.</p>
                  </div>
                ) : (
                  users.map((u) => (
                    <div key={u.id} className="bg-white rounded-3xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center text-white font-black text-lg">
                          {u.full_name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-700">{u.full_name}</p>
                          <p className="text-xs text-slate-400">{u.email}</p>
                          <span className="text-xs px-2 py-1 bg-violet-50 text-violet-600 rounded-full font-semibold capitalize mt-1 inline-block">
                            {u.role}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteUser(u.id)}
                        className="px-4 py-2 text-sm font-semibold border-2 border-red-200 text-red-400 hover:bg-red-50 rounded-2xl transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Requests Tab */}
            {activeTab === 'requests' && (
              <div className="flex flex-col gap-4">
                {requests.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl shadow-md">
                    <div className="text-5xl mb-4">📋</div>
                    <p className="text-slate-400">No requests yet.</p>
                  </div>
                ) : (
                  requests.map((req) => (
                    <div key={req.id} className="bg-white rounded-3xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition">
                      <div>
                        <p className="font-bold text-slate-700">{req.title}</p>
                        <p className="text-xs text-slate-400 mt-1">By: {req.profiles?.full_name || 'Unknown'}</p>
                        <span className={`text-xs px-3 py-1 rounded-full border font-semibold mt-2 inline-block capitalize ${getStatusStyle(req.status)}`}>
                          {req.status}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteRequest(req.id)}
                        className="px-4 py-2 text-sm font-semibold border-2 border-red-200 text-red-400 hover:bg-red-50 rounded-2xl transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Services Tab */}
            {activeTab === 'services' && (
              <div className="flex flex-col gap-4">
                {services.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl shadow-md">
                    <div className="text-5xl mb-4">🛠️</div>
                    <p className="text-slate-400">No services yet.</p>
                  </div>
                ) : (
                  services.map((s) => (
                    <div key={s.id} className="bg-white rounded-3xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition">
                      <div>
                        <p className="font-bold text-slate-700">{s.title}</p>
                        <p className="text-xs text-slate-400 mt-1">By: {s.profiles?.full_name || 'Unknown'} • {s.category}</p>
                        <span className="text-xs font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent mt-1 inline-block">
                          {s.price === 0 ? 'Free' : `$${s.price}`}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteService(s.id)}
                        className="px-4 py-2 text-sm font-semibold border-2 border-red-200 text-red-400 hover:bg-red-50 rounded-2xl transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Feedback Tab */}
            {activeTab === 'feedback' && (
              <div className="flex flex-col gap-4">
                {feedbacks.length > 0 && (
                  <div className="flex justify-end mb-2">
                    <button
                      onClick={clearAllFeedback}
                      disabled={clearingFeedback}
                      className="flex items-center gap-2 px-5 py-2 text-sm font-bold border-2 border-red-200 text-red-400 hover:bg-red-50 rounded-2xl transition"
                    >
                      <span className="material-icons-round" style={{ fontSize: '18px' }}>delete_sweep</span>
                      {clearingFeedback ? 'Clearing...' : 'Clear All Feedback'}
                    </button>
                  </div>
                )}
                {feedbacks.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl shadow-md">
                    <div className="text-5xl mb-4">💬</div>
                    <h3 className="text-lg font-bold text-slate-700 mb-2">No feedback yet</h3>
                    <p className="text-slate-400 text-sm">Feedback from students will appear here.</p>
                  </div>
                ) : (
                  feedbacks.map((f) => (
                    <div key={f.id} className="bg-white rounded-3xl shadow-md p-5 hover:shadow-lg transition">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-green-400 to-teal-500 flex items-center justify-center text-white font-black text-sm">
                            {f.full_name?.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-700">{f.full_name || 'Anonymous'}</p>
                            <p className="text-xs text-slate-400">{f.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-yellow-400 font-bold text-sm">{'⭐'.repeat(f.rating)}</span>
                          <button
                            onClick={() => deleteFeedback(f.id)}
                            className="px-4 py-2 text-sm font-semibold border-2 border-red-200 text-red-400 hover:bg-red-50 rounded-2xl transition"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm mt-2">{f.comment}</p>
                      <p className="text-slate-400 text-xs mt-2">
                        📅 {new Date(f.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard