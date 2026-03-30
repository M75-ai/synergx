import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'

function Dashboard() {
  const { user, profile, logout } = useAuth()
  const navigate = useNavigate()
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!user) navigate('/login')
    fetchUnreadCount()
  }, [user])

  const fetchUnreadCount = async () => {
    const { data } = await supabase
      .from('notifications')
      .select('id')
      .eq('user_id', user.id)
      .eq('is_read', false)
    if (data) setUnreadCount(data.length)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const quickActions = [
    { icon: 'post_add', title: 'Post a Request', desc: 'Need something done? Post a service request.', action: () => navigate('/requests/new'), gradient: 'from-violet-500 to-purple-600' },
    { icon: 'search', title: 'Browse Services', desc: 'Find students offering the skills you need.', action: () => navigate('/services'), gradient: 'from-pink-500 to-rose-500' },
    { icon: 'handyman', title: 'Offer a Service', desc: 'Have a skill? List your service for others.', action: () => navigate('/services/new'), gradient: 'from-orange-400 to-pink-500' },
    { icon: 'chat', title: 'My Messages', desc: 'Check your conversations with other students.', action: () => navigate('/messages'), gradient: 'from-blue-500 to-violet-500' },
    { icon: 'star', title: 'Reviews & Ratings', desc: 'Rate students you have worked with.', action: () => navigate('/reviews'), gradient: 'from-yellow-400 to-orange-500' },
    { icon: 'folder', title: 'My Requests', desc: 'Track all your posted service requests.', action: () => navigate('/my-requests'), gradient: 'from-teal-400 to-cyan-500' },
    { icon: 'notifications', title: 'Notifications', desc: 'View your latest alerts and updates.', action: () => navigate('/notifications'), gradient: 'from-indigo-400 to-violet-500' },
    { icon: 'person', title: 'My Profile', desc: 'View and edit your profile and skills.', action: () => navigate('/profile'), gradient: 'from-violet-400 to-pink-400' },
    { icon: 'rate_review', title: 'Give Feedback', desc: 'Share your thoughts and help us improve.', action: () => navigate('/feedback'), gradient: 'from-green-400 to-teal-500' },
  ]

  if (profile?.role === 'admin') {
    quickActions.push({
      icon: 'admin_panel_settings',
      title: 'Admin Panel',
      desc: 'Manage users, requests and services.',
      action: () => navigate('/admin'),
      gradient: 'from-red-500 to-pink-600',
    })
  }

  return (
    <div className="min-h-screen bg-[#F8F7FF]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent tracking-tight">
          SYNERGX
        </h1>
        <div className="flex items-center gap-3">

          {/* Notifications Bell */}
          <button
            onClick={() => navigate('/notifications')}
            className="relative w-10 h-10 flex items-center justify-center bg-violet-50 hover:bg-violet-100 rounded-full transition"
          >
            <span className="material-icons-round text-violet-600" style={{ fontSize: '22px' }}>notifications</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {profile?.role === 'admin' && (
            <button
              onClick={() => navigate('/admin')}
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-full transition"
            >
              <span className="material-icons-round" style={{ fontSize: '18px' }}>admin_panel_settings</span>
              Admin
            </button>
          )}

          {/* Profile Avatar */}
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 px-4 py-2 bg-violet-50 hover:bg-violet-100 rounded-full transition"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
              {profile?.full_name?.charAt(0) || 'S'}
            </div>
            <span className="text-slate-600 text-sm font-medium">{profile?.full_name || 'Student'}</span>
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-50 rounded-full transition"
          >
            <span className="material-icons-round" style={{ fontSize: '18px' }}>logout</span>
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-violet-600 to-pink-500 rounded-3xl px-8 py-8 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-24 -translate-x-24"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-violet-200 text-sm font-medium mb-1">👋 Welcome back</p>
              <h2 className="text-3xl font-black text-white mb-2">
                {profile?.full_name || 'Student'}!
              </h2>
              <p className="text-violet-200 text-sm">
                You are logged in as a <span className="text-white font-bold capitalize">{profile?.role || 'user'}</span>
              </p>
              {profile?.role === 'admin' && (
                <div className="inline-flex items-center gap-1 mt-3 px-3 py-1 bg-white/20 rounded-full text-white text-xs font-semibold">
                  <span className="material-icons-round" style={{ fontSize: '14px' }}>verified_user</span>
                  Admin Privileges Active
                </div>
              )}
            </div>
            <button
              onClick={() => navigate('/profile')}
              className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-3xl font-black text-white transition"
            >
              {profile?.full_name?.charAt(0) || '?'}
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <h3 className="text-xl font-black text-slate-700 mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {quickActions.map((item, i) => (
            <div
              key={i}
              onClick={item.action}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl cursor-pointer transition hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center mb-4 shadow-md`}>
                <span className="material-icons-round text-white" style={{ fontSize: '24px' }}>{item.icon}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-700 mb-1 group-hover:text-violet-600 transition">{item.title}</h4>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <h3 className="text-xl font-black text-slate-700 mb-6">Your Activity</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '0', label: 'Requests Posted', gradient: 'from-violet-500 to-purple-600', icon: 'post_add' },
            { value: '0', label: 'Services Offered', gradient: 'from-pink-500 to-rose-500', icon: 'handyman' },
            { value: '0', label: 'Completed Jobs', gradient: 'from-teal-400 to-cyan-500', icon: 'check_circle' },
            { value: '0', label: 'Reviews Received', gradient: 'from-yellow-400 to-orange-500', icon: 'star' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-lg transition">
              <span className={`material-icons-round bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`} style={{ fontSize: '28px' }}>
                {stat.icon}
              </span>
              <h3 className={`text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mt-1`}>
                {stat.value}
              </h3>
              <p className="text-sm text-slate-400 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Dashboard