import { useState } from 'react'
import { supabase } from '../supabase/client'
import { useNavigate, Link } from 'react-router-dom'

function SignUp() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('seeker')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSignUp = async () => {
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role,
        }
      }
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    const user = data.user

    if (user) {
      const { error: profileError } = await supabase.from('profiles').insert({
        id: user.id,
        full_name: fullName,
        email: email,
        role: role,
      })

      if (profileError) {
        setError(profileError.message)
        setLoading(false)
        return
      }
    }

    setLoading(false)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F8F7FF] flex items-center justify-center px-4">

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-200 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-200 rounded-full opacity-30 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent tracking-tight mb-2">
            SYNERGX
          </h1>
          <p className="text-slate-500 text-sm">Create your account and get started</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-500 text-sm rounded-2xl px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Full Name */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-600 mb-1 block">Full Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-600 mb-1 block">Email</label>
          <input
            type="email"
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-600 mb-1 block">Password</label>
          <input
            type="password"
            placeholder="Min. 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
          />
        </div>

        {/* Role */}
        <div className="mb-8">
          <label className="text-sm font-semibold text-slate-600 mb-1 block">I want to</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
          >
            <option value="seeker">Find Services (Seeker)</option>
            <option value="provider">Offer Services (Provider)</option>
          </select>
        </div>

        {/* Button */}
        <button
          onClick={handleSignUp}
          disabled={loading}
          className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

        {/* Login Link */}
        <p className="text-slate-500 text-sm text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-violet-600 font-semibold hover:underline">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default SignUp