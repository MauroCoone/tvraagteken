import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EventCard from '../components/EventCard'

gsap.registerPlugin(ScrollTrigger)

export default function Evenementen() {
  const titleRef = useRef(null)
  const gridRef = useRef(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/api/events?populate=*&sort=date:asc`)
        const data = await response.json()
        
        if (data.data && Array.isArray(data.data)) {
          setEvents(data.data)
        }
      } catch (error) {
        console.error('Error loading events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [API_URL])

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
    }

    if (gridRef.current) {
      gsap.fromTo(gridRef.current, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: { trigger: gridRef.current, start: 'top 75%', toggleActions: 'play none none reverse' }
      })
    }

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [events])

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-16 min-h-screen flex flex-col justify-center bg-white/60 backdrop-blur-sm relative">
      <h1 ref={titleRef} className="text-6xl font-black text-center uppercase mb-12 tracking-wider drop-shadow-lg">▬▬ KALENDER ▬▬</h1>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="inline-block w-12 h-12 border-4 border-amber-900 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-700 text-lg">Evenementen laden...</p>
          </div>
        </div>
      ) : events.length > 0 ? (
        <div ref={gridRef} className="">
          {events.map((event) => (
            <EventCard key={event.id} event={event} API_URL={API_URL} />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center py-32">
          <p className="text-gray-700 text-lg">Geen evenementen beschikbaar</p>
        </div>
      )}
    </div>
  )
}
