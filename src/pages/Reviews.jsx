import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Reviews() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [revieweeId, setRevieweeId] = useState('')
  const [users, setUsers] = useState([])
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) navigate('/login')
    fetchReviews()
    fetchUsers()
  }, [user])

  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*, reviewer:profiles!reviewer_id(full_name), reviewee:profiles!reviewee_id(full_name)')
      .eq('reviewee_id', user.id)
      .order('created_at', { ascending: false })

    if (!error) setReviews(data)
    setLoading(false)
  }

  const fetchUsers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .neq('id', user.id)

    if (data) setUsers(data)
  }

  const handleSubmit = async () => {
    if (!revieweeId) {
      setError('Please select a student to review')
      return
    }

    setError('')

    const { error } = await supabase.from('reviews').insert({
      reviewer_id: user.id,
      reviewee_id: revieweeId,
      rating,
      comment,
    })

    if (error) {
      setError(error.message)
      return
    }

    setSuccess('Review submitted successfully! ⭐')
    setComment('')
    setRating(5)
    setRevieweeId('')
    fetchReviews()
  }

  const renderStars = (count) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < count ? 'text-yellow-400' : 'text-slate-200'}>⭐</span>
    ))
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
        <h2 className="text-4xl font-black mb-2">Reviews & <span className="text-violet-200">Ratings</span></h2>
        <p className="text-violet-100 text-sm">Rate students you have worked with and see your own reviews.</p>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-12">

        {/* Leave a Review */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
          <h3 className="text-xl font-black text-slate-700 mb-6">Leave a Review ⭐</h3>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 text-sm rounded-2xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-2xl px-4 py-3 mb-4">
              {success}
            </div>
          )}

          {/* Select Student */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Select Student</label>
            <select
              value={revieweeId}
              onChange={(e) => setRevieweeId(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
            >
              <option value="">Choose a student...</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.full_name}</option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-3 block">
              Rating: <span className="text-violet-600 font-black">{rating}/5</span>
            </label>
            <div className="flex gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-3xl transition hover:scale-110 ${star <= rating ? 'opacity-100' : 'opacity-30'}`}
                >
                  ⭐
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>Poor</span>
              <span>Average</span>
              <span>Excellent</span>
            </div>
          </div>

          {/* Comment */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Comment</label>
            <textarea
              placeholder="Share your experience working with this student..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
          >
            Submit Review
          </button>
        </div>

        {/* My Reviews */}
        <h3 className="text-xl font-black text-slate-700 mb-6">Reviews About You</h3>
        {loading ? (
          <div className="text-center py-10 text-slate-400">
            <div className="text-4xl mb-2">⏳</div>
            <p>Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-md">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No reviews yet</h3>
            <p className="text-slate-400 text-sm">Complete services to start receiving reviews.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-3xl shadow-md hover:shadow-lg transition p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center text-white font-black text-sm">
                      {review.reviewer?.full_name?.charAt(0) || '?'}
                    </div>
                    <p className="font-bold text-slate-700">{review.reviewer?.full_name || 'Anonymous'}</p>
                  </div>
                  <div className="flex gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-slate-500 text-sm mb-3 pl-13">{review.comment}</p>
                <p className="text-slate-400 text-xs pl-13">
                  📅 {new Date(review.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Reviews