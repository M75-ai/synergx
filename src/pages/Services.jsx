import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useNavigate } from 'react-router-dom'

function Services() {
  const navigate = useNavigate()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const categories = [
    'All',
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

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    const { data, error } = await supabase
      .from('services')
      .select('*, profiles(full_name, rating, avatar_url)')
      .eq('is_available', true)
      .order('created_at', { ascending: false })

    if (!error) setServices(data)
    setLoading(false)
  }

  const filtered = services.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === '' || selectedCategory === 'All' || s.category === selectedCategory
    return matchSearch && matchCategory
  })

  const gradients = [
    'from-violet-500 to-purple-600',
    'from-pink-500 to-rose-500',
    'from-orange-400 to-pink-500',
    'from-blue-500 to-violet-500',
    'from-teal-400 to-cyan-500',
    'from-yellow-400 to-orange-500',
  ]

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
        <h2 className="text-4xl font-black mb-2">Browse <span className="text-violet-200">Services</span></h2>
        <p className="text-violet-100 text-sm">Find talented students offering the skills you need.</p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 bg-white p-4 rounded-3xl shadow-md">
          <input
            type="text"
            placeholder="🔍 Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-violet-400 transition"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#F8F7FF] border-2 border-violet-100 rounded-2xl px-4 py-3 text-slate-700 focus:outline-none focus:border-violet-400 transition"
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>{cat}</option>
            ))}
          </select>
          <button
            onClick={() => navigate('/services/new')}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold rounded-2xl hover:opacity-90 transition shadow-md whitespace-nowrap"
          >
            + Offer a Service
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategory === cat || (cat === 'All' && selectedCategory === '') ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-md' : 'bg-white text-slate-500 hover:text-violet-600 shadow-sm'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="text-center text-slate-400 py-20">
            <div className="text-5xl mb-4">⏳</div>
            <p>Loading services...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-md">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No services found</h3>
            <p className="text-slate-400 text-sm">Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((service, index) => (
              <div key={service.id} className="bg-white rounded-3xl shadow-md hover:shadow-xl transition hover:-translate-y-1 overflow-hidden">
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${gradients[index % gradients.length]} p-5`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center text-white font-black text-lg">
                      {service.profiles?.full_name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{service.profiles?.full_name || 'Unknown'}</p>
                      <p className="text-xs text-white/70">⭐ {service.profiles?.rating || '0'} rating</p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-700 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-3 py-1 bg-violet-50 text-violet-600 rounded-full font-semibold">
                      {service.category}
                    </span>
                    <span className="font-black text-transparent bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text">
                      {service.price === 0 ? 'Free' : `$${service.price}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Services