import { useEffect, useState } from 'react'

function SplashScreen({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFadeOut(true)
    }, 2500)

    const timer2 = setTimeout(() => {
      onComplete()
    }, 3200)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 transition-opacity duration-700 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-white opacity-5 rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-white opacity-5 rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 shadow-2xl animate-bounce">
  <span className="material-icons-round text-white" style={{ fontSize: '48px' }}>bolt</span>
</div>

        <h1 className="text-5xl font-black text-white tracking-tight mb-2">
          SYNERGX
        </h1>
        <p className="text-violet-200 text-sm font-medium tracking-widest uppercase">
          Student Service Network
        </p>

        <div className="flex gap-2 mt-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white/60"
              style={{ animation: `bounce 1s infinite ${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 text-violet-200 text-xs font-medium">
        Built for students, by students ✨
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-8px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default SplashScreen