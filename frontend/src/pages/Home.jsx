import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const sectionsRef = useRef([])

  useEffect(() => {
    // Title animation
    gsap.fromTo(titleRef.current, 
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    // Cards stagger animation
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, scale: 0.8, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'back.out' }
      )

      // Hover animation
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.05, duration: 0.3, ease: 'power2.out' })
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' })
      })
    })

    // Sections scroll trigger animation
    sectionsRef.current.forEach((section) => {
      gsap.fromTo(section,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }, [])

  return (
    <div ref={containerRef} className="w-full bg-white/60 backdrop-blur-sm">
      <div className="w-full max-w-7xl mx-auto px-6 py-12 min-h-screen flex flex-col justify-center relative">
        <h1 ref={titleRef} className="text-6xl text-center font-black uppercase mb-12 drop-shadow-md">Welkom bij 't Vraagteken</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[1, 2, 3].map((i) => (
            <div key={i} ref={el => cardsRef.current[i - 1] = el} className="p-6 bg-gradient-to-br from-blue-400/20 to-purple-400/20 border-2 border-gray-400 rounded-lg hover:shadow-xl transition-shadow retro-flicker cursor-pointer">
              <div className="w-full h-32 bg-gradient-to-br from-gray-400/60 to-gray-500/60 rounded mb-4 border border-gray-300"></div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Dummy Card {i}</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          ))}
        </div>

        <div ref={el => sectionsRef.current[0] = el} className="mb-12 p-8 bg-white/80 border-2 border-gray-300 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Over Ons</h2>
          <p className="text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <p className="text-gray-700">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>

        <div ref={el => sectionsRef.current[1] = el} className="mb-12 p-8 bg-white/80 border-2 border-gray-300 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Onze Activiteiten</h2>
          <ul className="space-y-3">
            {['🎵 Muziek Evenementen', '🎬 Filmavonden', '🎮 Gaming Sessions', '🎨 Creatieve Workshops'].map((item, i) => (
              <li key={i} className="text-gray-700 flex items-center gap-3 p-3 bg-gray-100 rounded hover:bg-gray-200 transition-colors">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div ref={el => sectionsRef.current[2] = el} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square border-2 border-gray-400 rounded-lg bg-gradient-to-br from-gray-400/60 to-gray-500/60 retro-flicker hover:shadow-lg transition-shadow cursor-pointer"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
