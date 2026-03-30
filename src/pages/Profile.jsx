import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Profile() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [location, setLocation] = useState('')
  const [availability, setAvailability] = useState('')
  const [skills, setSkills] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) navigate('/login')
    if (profile) {
      setFullName(profile.full_name || '')
      setLocation(profile.location || '')
      setAvailability(profile.availability || '')
      setSkills(profile.skills ? profile.skills.join(', ') : '')
    }
  }, [profile])

  const handleUpdate = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    const skillsArray = skills.split(',').map((s) => s.trim()).filter(Boolean)

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        location,
        availability,
        skills: skillsArray,
      })
      .eq('id', user.id)

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSuccess('Profile updated successfully! 🎉')
    setLoading(false)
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
        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl font-black mx-auto mb-4">
          {profile?.full_name?.charAt(0) || '?'}
        </div>
        <h2 className="text-3xl font-black mb-1">{profile?.full_name || 'Student'}</h2>
        <p className="text-violet-200 text-sm capitalize">{profile?.role || 'user'}</p>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h3 className="text-xl font-black text-slate-700 mb-6">Edit Your Profile</h3>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 text-sm rounded-2xl px-4 py-3 mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-2xl px-4 py-3 mb-6">
              {success}
            </div>
          )}

          {/* Full Name */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Full Name</label>
            <input
              type="text"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          {/* Location */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Location</label>
            <input
              type="text"
              placeholder="e.g. Campus North, Block B"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          {/* Availability */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Availability</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
            >
              <option value="">Select availability</option>
              <option value="weekdays">Weekdays</option>
              <option value="weekends">Weekends</option>
              <option value="evenings">Evenings</option>
              <option value="anytime">Anytime</option>
              <option value="by_appointment">By Appointment</option>
            </select>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">
              Skills <span className="text-slate-400 font-normal">(comma separated)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Tutoring, Graphic Design, Web Development"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
            {/* Skills Preview */}
            {skills && (
              <div className="flex flex-wrap gap-2 mt-3">
                {skills.split(',').map((skill, i) => (
                  skill.trim() && (
                    <span key={i} className="px-3 py-1 bg-violet-50 text-violet-600 rounded-full text-xs font-semibold">
                      {skill.trim()}
                    </span>
                  )
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
          >
            {loading ? 'Saving Changes...' : 'Save Profile'}
          </button>

        </div>

        {/* Profile Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { label: 'Rating', value: profile?.rating || '0', icon: '⭐' },
            { label: 'Role', value: profile?.role || 'user', icon: '🎓' },
            { label: 'Availability', value: profile?.availability || 'Not set', icon: '📅' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-md p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <p className="font-black text-slate-700 text-sm capitalize">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile