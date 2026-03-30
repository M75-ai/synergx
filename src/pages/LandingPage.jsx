import studentsImage from '../assets/students.jpg'
import { useNavigate } from 'react-router-dom'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#F8F7FF] text-[#1E1B4B]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-black tracking-tight">
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">SYNERGX</span>
        </h1>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/login')}
            className="px-5 py-2 text-sm font-semibold text-violet-600 hover:bg-violet-50 rounded-full transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-pink-500 rounded-full hover:opacity-90 transition shadow-md"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
<section
  className="relative flex flex-col items-center justify-center text-center px-6 py-28 overflow-hidden"
  style={{
    backgroundImage: `url(${studentsImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-purple-900/75 to-pink-900/80"></div>

        {/* Content */}
        <div className="relative z-10">
          <div className="inline-block px-4 py-1 mb-6 text-xs font-bold tracking-widest text-violet-300 bg-violet-900/50 rounded-full border border-violet-500/30">
            AI-POWERED STUDENT SERVICE NETWORK
          </div>
          <h2 className="text-6xl font-black leading-tight mb-6 max-w-3xl text-white">
            Connect. Collaborate.{' '}
            <span className="bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">
              Get Things Done.
            </span>
          </h2>
          <p className="text-lg text-violet-200 max-w-xl mb-10 mx-auto">
            SYNERGX bridges the gap between students who need services and those who can deliver them — faster, smarter, and more efficiently.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-4 text-white font-bold bg-gradient-to-r from-violet-500 to-pink-500 rounded-full hover:opacity-90 transition shadow-lg"
            >
              Find a Service
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-4 font-bold text-white bg-white/10 border-2 border-white/30 rounded-full hover:bg-white/20 transition shadow-md backdrop-blur-sm"
            >
              Offer a Service
            </button>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8F7FF] to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="flex justify-center gap-12 px-8 py-12 bg-white shadow-sm">
        {[
          { value: '500+', label: 'Students Connected' },
          { value: '120+', label: 'Services Available' },
          { value: '98%', label: 'Satisfaction Rate' },
          { value: '24/7', label: 'Platform Access' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <h3 className="text-4xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">{stat.value}</h3>
            <p className="text-sm text-slate-500 mt-1 font-medium">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="px-8 py-24 max-w-6xl mx-auto">
        <h3 className="text-4xl font-black text-center mb-4">
          Why <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">SYNERGX?</span>
        </h3>
        <p className="text-center text-slate-500 mb-14">Everything you need to exchange services seamlessly.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🤖', title: 'AI Matching', desc: 'Smart algorithms connect you with the best service provider based on skills, ratings and availability.' },
            { icon: '💬', title: 'Real-time Messaging', desc: 'Communicate directly with service providers or seekers without leaving the platform.' },
            { icon: '⭐', title: 'Trust & Ratings', desc: 'A review system that builds credibility and ensures quality service delivery every time.' },
            { icon: '🔍', title: 'Smart Search', desc: 'Find exactly what you need by filtering services by category, rating or availability.' },
            { icon: '🔔', title: 'Instant Notifications', desc: 'Stay updated on your requests, matches and messages in real time.' },
            { icon: '🛡️', title: 'Safe & Secure', desc: 'Your data and interactions are protected with Supabase authentication and security policies.' },
          ].map((feature, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-100 to-pink-100 flex items-center justify-center text-2xl mb-4">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center px-8 py-24 bg-gradient-to-r from-violet-600 to-pink-500">
        <h3 className="text-4xl font-black text-white mb-4">Ready to join SYNERGX?</h3>
        <p className="text-violet-100 mb-10 text-lg">Join hundreds of students already exchanging services on the platform.</p>
        <button
          onClick={() => navigate('/signup')}
          className="px-10 py-4 bg-white text-violet-600 font-black rounded-full hover:opacity-90 transition shadow-xl text-lg"
        >
          Get Started for Free
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center px-8 py-6 bg-white text-slate-400 text-sm">
        © 2025 SYNERGX. Built for students, by students.
      </footer>

    </div>
  )
}

export default LandingPage