import { useEffect, useRef, useState } from 'react'
import Navigation from './Navigation'

const API_URL = import.meta.env.VITE_API_URL

export default function KoerRockHeader() {
  const videoRef = useRef(null)
  const [videoUrl, setVideoUrl] = useState(null)
  const [loading, setLoading] = useState(true)

  // ========== FETCH VIDEO FROM STRAPI ==========
  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(`${API_URL}/api/koerrockcpagina?populate=headerVideo`)
        const data = await response.json()

        if (data.data?.headerVideo?.url) {
          const url = data.data.headerVideo.url
          setVideoUrl(url.startsWith('http') ? url : `${API_URL}${url}`)
        }
      } catch (error) {
        console.error('Error loading video:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideo()
  }, [])

  return (
    <>
    <header className="relative bg-black w-full h-[80vh] flex flex-col justify-start">
      <Navigation />
    </header>
    <div className="fixed top-0 left-0 right-0 w-full h-screen overflow-hidden z-0">
      {/* Video Background */}
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : null}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[5px]"></div>

      {/* Content */}
      <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center px-6 z-20">
        <h1 className="text-6xl lg:text-[120px] font-black text-center uppercase text-white drop-shadow-lg font-['ObviouslyCompressed'] font-stretch-200%">
          KOERROCK
        </h1>
        <p className="text-xl lg:text-2xl text-center text-white/90 mt-6 max-w-2xl drop-shadow-md">
          Dit jaar op <span className="underline">25 september 2026</span>
        </p>
      </div>
    </div>
    </>
  )
}
