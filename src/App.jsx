import { useState, useEffect } from 'react'
import { indonesianNames } from './data/indonesianNames'

function App() {
  const [userName, setUserName] = useState('')
  const [userGender, setUserGender] = useState('') // 'male' or 'female'
  const [partnerName, setPartnerName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [history, setHistory] = useState([])
  const [hearts, setHearts] = useState([])
  const [sparkles, setSparkles] = useState([])
  const [sakuraFlowers, setSakuraFlowers] = useState([])

  // Generate random partner name berdasarkan gender yang berlawanan
  const getRandomPartner = () => {
    const partnerGender = userGender === 'male' ? 'female' : 'male'
    const nameList = indonesianNames[partnerGender]
    const randomIndex = Math.floor(Math.random() * nameList.length)
    return nameList[randomIndex]
  }

  // Create floating hearts animation
  const createHeart = () => {
    const id = Date.now() + Math.random()
    const left = Math.random() * 100
    const animationDuration = 3 + Math.random() * 2
    const size = 20 + Math.random() * 20
    
    return {
      id,
      left,
      animationDuration,
      size,
      emoji: ['💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 5)]
    }
  }

  // Create sparkles animation
  const createSparkle = () => {
    const id = Date.now() + Math.random()
    const left = Math.random() * 100
    const top = Math.random() * 100
    
    return {
      id,
      left,
      top,
      emoji: ['✨', '⭐', '🌟', '💫'][Math.floor(Math.random() * 4)]
    }
  }

  // Create sakura flower animation
  const createSakuraFlower = () => {
    const id = Date.now() + Math.random()
    const left = Math.random() * 100
    const animationDuration = 8 + Math.random() * 7 // 8-15 detik untuk efek pelan
    const delay = Math.random() * 5
    const size = 15 + Math.random() * 20 // 15-35px
    const drift = -30 + Math.random() * 60 // Drift horizontal -30 sampai +30
    
    return {
      id,
      left,
      animationDuration,
      delay,
      size,
      drift,
      emoji: '🌸' // Sakura emoji
    }
  }

  // Handle find partner
  const handleFindPartner = () => {
    if (!userName.trim()) {
      alert('Masukkan nama kamu dulu ya! 💕')
      return
    }

    if (!userGender) {
      alert('Pilih jenis kelamin kamu dulu ya! 💕')
      return
    }

    setIsLoading(true)
    setShowResult(false)

    // Create BANYAK hearts during loading - seperti balon terbang!
    const heartInterval = setInterval(() => {
      // Spawn 3 hearts at once untuk efek lebih ramai
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          setHearts(prev => [...prev, createHeart()])
        }, i * 50)
      }
    }, 150)

    // Simulate loading
    setTimeout(() => {
      clearInterval(heartInterval)
      const partner = getRandomPartner()
      setPartnerName(partner)
      setIsLoading(false)
      setShowResult(true)

      // Add to history (max 5)
      const newHistory = [
        { 
          user: userName, 
          userGender: userGender,
          partner: partner, 
          partnerGender: userGender === 'male' ? 'female' : 'male',
          date: new Date().toLocaleString('id-ID') 
        },
        ...history
      ].slice(0, 5)
      setHistory(newHistory)

      // Create sparkles on result
      for (let i = 0; i < 15; i++) {
        setTimeout(() => {
          setSparkles(prev => [...prev, createSparkle()])
        }, i * 80)
      }

      // Clear sparkles after animation
      setTimeout(() => {
        setSparkles([])
      }, 2000)
    }, 2000)
  }

  // Handle try again
  const handleTryAgain = () => {
    setShowResult(false)
    setUserName('')
    setUserGender('')
    setPartnerName('')
    setHearts([])
  }

  // Add global Enter listener
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
        if (showResult) {
          handleTryAgain()
        } else if (!isLoading && userName.trim()) {
          handleFindPartner()
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [showResult, isLoading, userName, history])

  // Clean up hearts periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => prev.filter(heart => Date.now() - heart.id < 5000))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Continuous sakura rain effect - BANYAK!
  useEffect(() => {
    // Initial spawn - buat banyak sakura di awal
    const initialSakura = []
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        setSakuraFlowers(prev => [...prev, createSakuraFlower()])
      }, i * 100)
    }

    // Continuous spawn
    const sakuraInterval = setInterval(() => {
      setSakuraFlowers(prev => {
        // Add 2 new sakura at once untuk efek lebih ramai
        const newSakura1 = createSakuraFlower()
        const newSakura2 = createSakuraFlower()
        // Keep only recent ones (last 20 seconds karena animasi lebih lama)
        const filtered = prev.filter(sakura => Date.now() - sakura.id < 20000)
        return [...filtered, newSakura1, newSakura2]
      })
    }, 300) // Spawn every 300ms

    return () => clearInterval(sakuraInterval)
  }, [])

  return (
    <div className="w-full min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute pointer-events-none animate-float-up z-50"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            fontSize: `${heart.size}px`,
            animation: `floatUp ${heart.animationDuration}s ease-in forwards`
          }}
        >
          {heart.emoji}
        </div>
      ))}

      {/* Sparkles */}
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="absolute pointer-events-none animate-ping z-50"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            fontSize: '24px'
          }}
        >
          {sparkle.emoji}
        </div>
      ))}

      {/* Hujan Bunga Sakura - Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {sakuraFlowers.map(sakura => (
          <div
            key={sakura.id}
            className="absolute"
            style={{
              left: `${sakura.left}%`,
              top: '-50px',
              fontSize: `${sakura.size}px`,
              animation: `sakuraFall ${sakura.animationDuration}s linear ${sakura.delay}s forwards`,
              '--drift': `${sakura.drift}px`
            }}
          >
            {sakura.emoji}
          </div>
        ))}
      </div>

      {/* Main Container - FULLY CENTERED with z-index */}
      <div className="w-full flex flex-col items-center justify-center px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-bounce-slow">
          <h1 className="text-5xl md:text-6xl font-bold text-pink-600 mb-4 drop-shadow-lg">
            💕 Tebak Nama Pasangan 💕
          </h1>
          <p className="text-pink-500 text-lg">
            Siapa nama pasangan yang cocok untukmu? ✨
          </p>
          <p className="text-pink-400 text-sm mt-2">
            💡 Tekan ENTER untuk next proses!
          </p>
        </div>

        {/* Content Wrapper - CENTERED */}
        <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start justify-center w-full max-w-6xl">
          {/* Main Card - CENTERED */}
          <div className="w-full max-w-xl lg:max-w-2xl">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-pink-300">
          {!showResult ? (
            <div className="space-y-6">
              {/* Input Nama */}
              <div>
                <label className="block text-pink-600 font-semibold mb-2 text-lg">
                  Masukkan Nama Kamu 💖
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && userGender && handleFindPartner()}
                  placeholder="Nama kamu..."
                  className="w-full px-6 py-4 rounded-2xl border-3 border-pink-300 focus:border-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-200 text-lg transition-all"
                  disabled={isLoading}
                />
              </div>

              {/* Pilihan Jenis Kelamin */}
              <div>
                <label className="block text-pink-600 font-semibold mb-3 text-lg">
                  Jenis Kelamin 👫
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setUserGender('male')}
                    disabled={isLoading}
                    className={`py-4 px-6 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 border-3 ${
                      userGender === 'male'
                        ? 'bg-blue-500 text-white border-blue-600 shadow-lg'
                        : 'bg-white text-gray-600 border-pink-300 hover:border-blue-400'
                    }`}
                  >
                    👨 Laki-laki
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserGender('female')}
                    disabled={isLoading}
                    className={`py-4 px-6 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 border-3 ${
                      userGender === 'female'
                        ? 'bg-pink-500 text-white border-pink-600 shadow-lg'
                        : 'bg-white text-gray-600 border-pink-300 hover:border-pink-400'
                    }`}
                  >
                    👩 Perempuan
                  </button>
                </div>
              </div>

              {/* Button Cari */}
              <button
                onClick={handleFindPartner}
                disabled={isLoading}
                className={`w-full py-4 rounded-2xl font-bold text-xl text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
                  isLoading
                    ? 'bg-pink-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Mencari pasangan terbaik...</span>
                  </div>
                ) : (
                  '💕 Cari Pasangan 💕'
                )}
              </button>
            </div>
          ) : (
            <div className="text-center space-y-6 animate-fade-in">
              {/* Result */}
              <div className="space-y-4">
                <div className="text-6xl animate-bounce">💑</div>
                <h2 className="text-3xl font-bold text-pink-600">
                  Pasangan Kamu Adalah...
                </h2>
                <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-pink-300">
                  <p className="text-2xl font-semibold text-gray-700 mb-2">
                    {userName}
                  </p>
                  <div className="text-4xl my-4">💕</div>
                  <p className="text-3xl font-bold text-pink-600 animate-pulse">
                    {partnerName}
                  </p>
                </div>
                <p className="text-pink-500 text-lg">
                  Semoga kalian bahagia selamanya! ✨💖
                </p>
              </div>

              {/* Try Again Button */}
              <button
                onClick={handleTryAgain}
                className="w-full py-4 rounded-2xl font-bold text-xl text-pink-600 bg-pink-100 hover:bg-pink-200 transition-all transform hover:scale-105 active:scale-95 border-2 border-pink-300"
              >
                🔄 Coba Lagi
              </button>
            </div>
          )}
            </div>
          </div>

          {/* History Sidebar */}
          <div className="w-full max-w-xl lg:max-w-xs lg:w-80">
            {history.length > 0 ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border-4 border-pink-200 sticky top-4">
                <h3 className="text-xl font-bold text-pink-600 mb-4 flex items-center justify-center">
                  📜 Riwayat
                </h3>
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {history.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-3 border-2 border-pink-200 hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-sm">{item.userGender === 'male' ? '👨' : '👩'}</span>
                          <span className="font-semibold text-gray-700 text-sm">{item.user}</span>
                          <span className="text-pink-500">💕</span>
                          <span className="font-semibold text-pink-600 text-sm">{item.partner}</span>
                          <span className="text-sm">{item.partnerGender === 'male' ? '👨' : '👩'}</span>
                        </div>
                        <span className="text-xs text-gray-400 text-center">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-6 border-4 border-pink-200 text-center sticky top-4">
                <div className="text-6xl mb-4">💭</div>
                <p className="text-pink-400 text-sm">
                  Riwayat akan muncul di sini
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-pink-500">
          <p className="text-sm">
            Made with 💖 by Couple Matcher • Database: {indonesianNames.male.length + indonesianNames.female.length} nama Indonesia
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-float-up {
          animation: floatUp 3s ease-in forwards;
        }

        @keyframes sakuraFall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.9;
          }
          50% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(110vh) translateX(var(--drift)) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default App
