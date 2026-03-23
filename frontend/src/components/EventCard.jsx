import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function EventCard({ event, API_URL }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out' }
      )

      cardRef.current.addEventListener('mouseenter', () => {
        gsap.to(cardRef.current, { scale: 1.05, y: -8, duration: 0.3, overwrite: 'auto' })
      })
      cardRef.current.addEventListener('mouseleave', () => {
        gsap.to(cardRef.current, { scale: 1, y: 0, duration: 0.3, overwrite: 'auto' })
      })
    }
  }, [])

  return (
    <>
    <hr />
        <div ref={cardRef} className="overflow-hidden my-8 flex cursor-pointer group relative">
        {event.image?.url && (
            <div className="h-48 overflow-hidden relative">
            <img src={`${API_URL}${event.image.url}`} alt={event.title} className="w-full h-full object-cover" />
            </div>
        )}

        <div className="p-6 relative">
            <div className="relative z-10">
            <div className="text-sm font-bold text-amber-900 uppercase tracking-wider mb-2">{event.date}</div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">{event.title}</h3>
            <p className="text-gray-700 mb-3">{event.description}</p>
            {event.extra && <p className="text-sm text-gray-600 mb-3 italic">{event.extra}</p>}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <span>📍 {event.location || 'Jeugdhuis Tvraagteken'}</span>
            </div>
            <div className="pt-4">
                <span className="text-xs font-semibold text-gray-500">⏰ {event.time}</span>
            </div>
            </div>
        </div>
        </div>
    <hr />
    </>
  )
}
