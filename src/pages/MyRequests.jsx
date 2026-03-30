import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function MyRequests() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) navigate('/login')
    fetchRequests()
  }, [user])

  const fetchRequests = async () => {
    const { data, error } = await supabase
      .from('requests')
      .select('*')
      .eq('seeker_id', user.id)
      .order('created_at', { ascending: false })

    if (!error) setRequests(data)
    setLoading(false)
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'accepted': return '✅'
      case 'in_progress': return '🔄'
      case 'completed': return '🎉'
      case 'cancelled': return '❌'
      default: return '📋'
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
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-8 py-12 text-white text-center">
        <h2 className="text-4xl font-black mb-2">My <span className="text-violet-200">Requests</span></h2>
        <p className="text-violet-100 text-sm">Track and manage all your service requests.</p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-8 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-slate-500 text-sm">{requests.length} request{requests.length !== 1 ? 's' : ''} found</p>
          </div>
          <button
            onClick={() => navigate('/requests/new')}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold rounded-2xl hover:opacity-90 transition shadow-md text-sm"
          >
            + New Request
          </button>
        </div>

        {/* Requests List */}
        {loading ? (
          <div className="text-center text-slate-400 py-20">
            <div className="text-5xl mb-4">⏳</div>
            <p>Loading your requests...</p>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-md">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No requests yet</h3>
            <p className="text-slate-400 text-sm mb-6">Post your first request and get matched with a provider.</p>
            <button
              onClick={() => navigate('/requests/new')}
              className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold rounded-2xl hover:opacity-90 transition shadow-md text-sm"
            >
              Post a Request
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {requests.map((req) => (
              <div key={req.id} className="bg-white rounded-3xl shadow-md hover:shadow-xl transition hover:-translate-y-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-violet-100 to-pink-100 flex items-center justify-center text-xl">
                      {getStatusIcon(req.status)}
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">{req.title}</h3>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border font-semibold capitalize ${getStatusStyle(req.status)}`}>
                    {req.status}
                  </span>
                </div>
                <p className="text-slate-400 text-sm mb-4 ml-13">{req.description}</p>
                <div className="flex items-center justify-between ml-13">
                  <p className="text-slate-400 text-xs">
                    📅 Posted on {new Date(req.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyRequests