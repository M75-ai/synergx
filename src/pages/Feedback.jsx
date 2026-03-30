import { useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Feedback() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [rating, setRating] = useState(0)
  const [category, setCategory] = useState('')
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const categories = [
    'General Feedback',
    'Bug Report',
    'Feature Request',
    'UI/Design',
    'Performance',
    'Other',
  ]

  const handleSubmit = async () => {
    if (!rating || !category || !comment) {
      setError('Please fill in all fields and select a rating')
      return
    }

    setLoading(true)
    setError('')

    const { error } = await supabase.from('feedback').insert({
      user_id: user.id,
      full_name: profile?.full_name,
      rating,
      category,
      comment,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#F8F7FF] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-100 to-pink-100 flex items-center justify-center mx-auto mb-6">
            <span className="material-icons-round text-violet-600" style={{ fontSize: '40px' }}>check_circle</span>
          </div>
          <h2 className="text-2xl font-black text-slate-700 mb-2">Thank you! 🎉</h2>
          <p className="text-slate-400 text-sm mb-8">Your feedback has been submitted. We really appreciate you helping us improve SYNERGX!</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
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
        <h2 className="text-4xl font-black mb-2">Share Your <span className="text-violet-200">Feedback</span></h2>
        <p className="text-violet-100 text-sm">Help us make SYNERGX better for everyone.</p>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 text-sm rounded-2xl px-4 py-3 mb-6">
              {error}
            </div>
          )}

          {/* Star Rating */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-slate-600 mb-3 block">
              How would you rate SYNERGX?
            </label>
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-4xl transition hover:scale-110 ${star <= rating ? 'opacity-100' : 'opacity-20'}`}
                >
                  ⭐
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-sm text-violet-600 font-semibold mt-2">
                {rating === 1 && "Poor — We'll do better!"}
                {rating === 2 && "Fair — Room for improvement"}
                {rating === 3 && "Good — Thanks!"}
                {rating === 4 && "Great — We're glad you like it!"}
                {rating === 5 && "Excellent — You made our day! 🎉"}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Feedback Type</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
            >
              <option value="">Select a category...</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Comment */}
          <div className="mb-8">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Your Comment</label>
            <textarea
              placeholder="Tell us what you think, what you love, or what you'd like to see improved..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={5}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition resize-none"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
          >
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Feedback