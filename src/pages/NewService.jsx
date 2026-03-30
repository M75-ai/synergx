import { useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function NewService() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const categories = [
    'Tutoring',
    'Graphic Design',
    'Web Development',
    'Photography',
    'Event Planning',
    'Writing & Editing',
    'Computer Repair',
    'Music & Arts',
    'Language Translation',
    'Other',
  ]

  const handleSubmit = async () => {
    if (!title || !description || !category) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    setError('')

    const { error } = await supabase.from('services').insert({
      provider_id: user.id,
      title,
      description,
      category,
      price: parseFloat(price),
      is_available: true,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setLoading(false)
    navigate('/services')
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
        <h2 className="text-4xl font-black mb-2">Offer a <span className="text-violet-200">Service</span></h2>
        <p className="text-violet-100 text-sm">List your skills and start helping other students.</p>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 text-sm rounded-2xl px-4 py-3 mb-6">
              {error}
            </div>
          )}

          {/* Title */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Service Title</label>
            <input
              type="text"
              placeholder="e.g. I offer calculus tutoring"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
            >
              <option value="">Select a category</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Description</label>
            <textarea
              placeholder="Describe your service in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition resize-none"
            />
          </div>

          {/* Price */}
          <div className="mb-8">
            <label className="text-sm font-semibold text-slate-600 mb-1 block">Price (0 for Free)</label>
            <input
              type="number"
              placeholder="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition shadow-lg"
          >
            {loading ? 'Listing Service...' : 'List My Service'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default NewService