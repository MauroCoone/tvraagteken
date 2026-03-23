import { useEffect, useRef, useState } from 'react'
import Navigation from './Navigation'

const API_URL = import.meta.env.VITE_API_URL

export default function HomeHeader() {
  const videoRef = useRef(null)
  const [videoUrl, setVideoUrl] = useState(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(`${API_URL}/api/homepage?populate=headerVideo`)
        const data = await response.json()

        if (data.data?.headerVideo?.url) {
          const url = data.data.headerVideo.url
          setVideoUrl(url.startsWith('http') ? url : `${API_URL}${url}`)
        }
      } catch (error) {
        console.error('Error loading video:', error)
      }
    }

    fetchVideo()
  }, [])

  return (
    <header className="relative w-full h-screen overflow-hidden bg-red-200">
      {/* Video Background */}
      {videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[5px]"></div>

      {/* Navigation */}
      <div className="relative z-10">
        <Navigation />
      </div>
      <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
        <h1 className='text-[80px] text-white font-bold title-wide'>'t Vraagteken</h1>
        <p className='text-white text-2xl text-center font-obviously-compressed uppercase'>The place to be</p>
      </div>
    </header>
  )
}
