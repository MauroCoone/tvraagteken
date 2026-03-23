import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Contact() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const formRef = useRef(null)
  const inputsRef = useRef([])
  const infoCardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    gsap.fromTo(formRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out', delay: 0.2 }
    )

    // Input animations
    inputsRef.current.forEach((input, i) => {
      input.addEventListener('focus', () => {
        gsap.to(input, { boxShadow: '0 0 15px rgba(99, 102, 241, 0.5)', duration: 0.3 })
      })
      input.addEventListener('blur', () => {
        gsap.to(input, { boxShadow: '0 0 0px rgba(99, 102, 241, 0)', duration: 0.3 })
      })
    })

    // Info cards hover
    infoCardsRef.current.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.05, y: -5, duration: 0.3, ease: 'power2.out' })
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' })
      })
    })
  }, [])

  return (
    <div ref={containerRef} className="w-full bg-white/60 backdrop-blur-sm">
      <div className="w-full max-w-7xl mx-auto px-6 py-12 min-h-screen flex flex-col justify-center relative">
        <h1 ref={titleRef} className="text-6xl text-center font-black uppercase mb-12 drop-shadow-md">Contact Opnemen</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: '📍', title: 'Adres', text: 'Straatnaam 123, Plaats' },
            { icon: '📞', title: 'Telefoonnummer', text: '+31 (0)6 12345678' },
            { icon: '📧', title: 'Email', text: 'info@tvraagteken.nl' }
          ].map((info, i) => (
            <div key={i} ref={el => infoCardsRef.current[i] = el} className="p-6 bg-gradient-to-br from-blue-400/20 to-purple-400/20 border-2 border-gray-400 rounded-lg hover:shadow-xl transition-shadow cursor-pointer">
              <div className="text-4xl mb-3">{info.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{info.title}</h3>
              <p className="text-gray-700">{info.text}</p>
            </div>
          ))}
        </div>

        <div ref={formRef} className="max-w-2xl mx-auto w-full p-8 bg-white/80 border-2 border-gray-300 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Stuur ons een bericht</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Naam</label>
              <input type="text" ref={el => inputsRef.current[0] = el} placeholder="Jouw naam" className="w-full px-4 py-3 border-2 border-gray-300 rounded bg-white focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input type="email" ref={el => inputsRef.current[1] = el} placeholder="jouw@email.nl" className="w-full px-4 py-3 border-2 border-gray-300 rounded bg-white focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Onderwerp</label>
              <input type="text" ref={el => inputsRef.current[2] = el} placeholder="Onderwerp van je bericht" className="w-full px-4 py-3 border-2 border-gray-300 rounded bg-white focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Bericht</label>
              <textarea ref={el => inputsRef.current[3] = el} placeholder="Schrijf je bericht hier..." className="w-full px-4 py-3 border-2 border-gray-300 rounded bg-white focus:border-blue-500 transition-colors h-32 resize-none"></textarea>
            </div>
            <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded hover:shadow-lg hover:scale-105 transition-all duration-300">
              Versturen
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
