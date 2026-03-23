import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Fotos() {
  const titleRef = useRef(null)
  const photosRef = useRef([])
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetch(`${API_URL}/api/gallerij?populate=*`)
        const data = await response.json()
        
        if (data.data?.images && Array.isArray(data.data.images) && data.data.images.length > 0) {
          setPhotos(data.data.images)
        }
      } catch (error) {
        console.error('Error loading photos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPhotos()
  }, [API_URL])

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
    }

    photosRef.current.forEach((photo, i) => {
      if (!photo) return

      gsap.fromTo(
        photo,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.05,
          scrollTrigger: { trigger: photo, start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      )

      photo.addEventListener('mouseenter', () => {
        gsap.to(photo, { scale: 1.05, duration: 0.4, overwrite: 'auto', ease: 'power2.out' })
      })
      photo.addEventListener('mouseleave', () => {
        gsap.to(photo, { scale: 1, duration: 0.4, overwrite: 'auto', ease: 'power2.out' })
      })
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [photos])

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="w-full max-w-7xl mx-auto px-6 py-20">
        <h1 ref={titleRef} className="text-6xl lg:text-7xl font-black text-center uppercase mb-16 text-white drop-shadow-lg tracking-wider">
          ▬▬ FOTO GALLERIJ ▬▬
        </h1>

        {loading ? (
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-white text-lg">Foto's laden...</p>
            </div>
          </div>
        ) : photos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {photos.map((photo, i) => (
              <div key={photo.id} ref={(el) => (photosRef.current[i] = el)} className="group relative h-72 rounded-xl overflow-hidden shadow-2xl cursor-pointer">
                <img src={`${API_URL}${photo.url}`} alt={photo.alternativeText || `Foto ${i + 1}`} className="w-full h-full object-cover transition-all duration-500" />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-32">
            <p className="text-white text-xl">Geen foto's beschikbaar</p>
          </div>
        )}
      </div>
    </div>
  )
}
