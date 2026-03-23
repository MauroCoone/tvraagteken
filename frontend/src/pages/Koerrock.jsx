import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import KoerRockHeader from '../components/KoerRockHeader'

gsap.registerPlugin(ScrollTrigger)

export default function Koerrock() {
  const containerRef = useRef(null)
  const cardsRef = useRef([])
  const sectionsRef = useRef([])
  const statsRef = useRef([])

  useEffect(() => {
    // Cards stagger animation
    const validCards = cardsRef.current.filter(Boolean)
    if (validCards.length > 0) {
      gsap.fromTo(validCards,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: 'back.out', delay: 0.3 }
      )

      // Add hover effects
      validCards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { scale: 1.08, y: -10, duration: 0.3, overwrite: 'auto' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { scale: 1, y: 0, duration: 0.3, overwrite: 'auto' })
        })
      })
    }

    // Stats counter animations
    const validStats = statsRef.current.filter(Boolean)
    validStats.forEach((stat) => {
      gsap.fromTo(stat,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Section scroll animations
    const validSections = sectionsRef.current.filter(Boolean)
    validSections.forEach((section) => {
      gsap.fromTo(section,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const teamMembers = [
    { emoji: '🎤', name: 'Founder', role: 'Visionary' },
    { emoji: '🎸', name: 'Music Lead', role: 'Sound Master' },
    { emoji: '⚙️', name: 'Technical', role: 'Systems Expert' },
    { emoji: '📢', name: 'Community', role: 'Connection Hub' },
  ]

  return (
    <>
      <div ref={containerRef} className="relative pt-screen w-full max-w-7xl mx-auto px-6 py-16 min-h-screen flex flex-col justify-center bg-white/60 backdrop-blur-xs z-10">
        {/* History Section */}
      <div ref={el => sectionsRef.current[0] = el} className="mb-16 p-8 border-2 border-dashed border-gray-400 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
        <h2 className="text-4xl font-black uppercase mb-6 text-gray-900">Het verhaal achter Koerrock</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col justify-center">
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Jeugdhuis Tvraagteken werd opgericht in 1995 als een plek waar jongeren samen konden komen, muziek konden maken en vrij konden uitdrukken. 
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Vandaag de dag is het een vibrant cultuurhuis met regelmatige evenementen, concerten en workshops. Wij geloven in de kracht van cultuur en gemeenschap.
            </p>
          </div>
          <div className="h-64 border-2 border-dashed border-gray-400 rounded-lg bg-gradient-to-br from-purple-100/50 to-pink-100/50 flex items-center justify-center">
            <span className="text-6xl opacity-30">🎭</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div ref={el => sectionsRef.current[1] = el} className="mb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { number: '500+', label: 'Leden' },
          { number: '100+', label: 'Events/jaar' },
          { number: '30', label: 'Jaren Ervaring' },
        ].map((stat, i) => (
          <div
            key={i}
            ref={el => statsRef.current[i] = el}
            className="p-8 bg-gradient-to-br from-amber-100/70 to-orange-100/70 border-2 border-amber-300 rounded-lg text-center hover:shadow-lg transition-shadow"
          >
            <div className="text-5xl font-black text-amber-900 mb-2">{stat.number}</div>
            <div className="text-lg font-bold text-gray-700">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div ref={el => sectionsRef.current[2] = el} className="mb-16">
        <h2 className="text-4xl font-black uppercase mb-8 text-gray-900">👥 Ons Team</h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="p-6 bg-white border-2 border-gray-300 rounded-lg text-center hover:bg-gray-50 cursor-pointer relative overflow-hidden group shadow-md"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="text-lg font-black text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div ref={el => sectionsRef.current[3] = el} className="p-8 bg-gradient-to-r from-blue-100/50 to-purple-100/50 border-2 border-blue-200 rounded-lg">
        <h2 className="text-3xl font-black uppercase mb-4 text-gray-900">🎯 Onze Missie</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-gray-700">
          <div className="p-4 bg-white/60 rounded border-l-4 border-blue-500">
            <h3 className="font-bold mb-2">🎨 Creativiteit</h3>
            <p>Ruimte bieden voor artistieke zelfexpressie</p>
          </div>
          <div className="p-4 bg-white/60 rounded border-l-4 border-purple-500">
            <h3 className="font-bold mb-2">🤝 Verbinding</h3>
            <p>Een welkomende gemeenschap opbouwen</p>
          </div>
          <div className="p-4 bg-white/60 rounded border-l-4 border-pink-500">
            <h3 className="font-bold mb-2">🚀 Innovatie</h3>
            <p>Kansen creëren voor talentvolle jongeren</p>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}
