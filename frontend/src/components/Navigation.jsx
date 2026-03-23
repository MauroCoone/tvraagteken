import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [logo, setLogo] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const response = await fetch(`${API_URL}/api/logo-white?populate=image`)
        const data = await response.json()
        
        if (data.data?.image?.url) {
          const url = data.data.image.url
          setLogo(url.startsWith('http') ? url : `${API_URL}${url}`)
        }
      } catch (error) {
        console.error('Logo loading failed:', error)
      }
    }
    
    fetchLogo()

    // Smooth scroll listener for sticky navigation
    let scrollTimeout
    const handleScroll = () => {
      if (scrollTimeout) clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setScrolled(window.scrollY > 80)
      }, 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeout) clearTimeout(scrollTimeout)
    }
  }, [])

  return (
    <nav className="w-full z-50">
      {/* Logo Section */}
      <div className={`w-full flex justify-center pt-6 pb-0 transition-all duration-500 ease-in-out will-change-auto ${scrolled ? 'max-h-0 overflow-hidden py-0 opacity-0' : 'max-h-24 opacity-100'}`}>
        <Link to="/" className="flex items-center justify-center z-50 transition-all hover:scale-105 hover:shadow-lg" onClick={() => setIsOpen(false)}>
          {logo && <img src={logo} alt="Logo" className="h-16 w-auto max-w-xs object-contain" />}
        </Link>
      </div>

      {/* Navigation Items - Sticky */}
      <div className={`w-full px-6 py-4 flex justify-between items-center lg:flex-row transition-all duration-500 ease-in-out will-change-auto ${scrolled ? 'fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-md shadow-lg py-3' : 'relative bg-transparent'}`}>
        {/* Hamburger Button */}
        <button 
          className="flex lg:hidden flex-col bg-none border-none cursor-pointer z-50 p-2 w-10 h-10 justify-center items-center ml-auto"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.75 bg-white rounded transition-all ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
          <span className={`w-6 h-0.75 bg-white rounded transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.75 bg-white rounded transition-all ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>

        {/* Menu Items */}
        <ul className={`flex list-none gap-0 m-0 p-0 fixed lg:static top-full left-0 w-full flex-col lg:flex-row lg:justify-center bg-transparent overflow-hidden transition-all duration-500 ease-in-out will-change-auto z-40 ${isOpen ? 'max-h-screen' : 'max-h-0 lg:max-h-full'} ${scrolled ? 'lg:gap-0' : 'lg:gap-4'}`}>
          <li className="w-full lg:w-auto m-0">
            <Link to="/" className="text-white no-underline px-6 py-3 block transition-all relative font-medium hover:bg-white/15 lg:hover:bg-transparent lg:hover:text-amber-300" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li className="w-full lg:w-auto m-0 border-b border-white/10 lg:border-b-0">
            <Link to="/koerrock" className="text-white no-underline px-6 py-3 block transition-all relative font-medium hover:bg-white/15 lg:hover:bg-transparent lg:hover:text-amber-300" onClick={() => setIsOpen(false)}>KOERROCK</Link>
          </li>
          <li className="w-full lg:w-auto m-0 border-b border-white/10 lg:border-b-0">
            <Link to="/evenementen" className="text-white no-underline px-6 py-3 block transition-all relative font-medium hover:bg-white/15 lg:hover:bg-transparent lg:hover:text-amber-300" onClick={() => setIsOpen(false)}>Evenementen</Link>
          </li>
          <li className="w-full lg:w-auto m-0 border-b border-white/10 lg:border-b-0">
            <Link to="/fotos" className="text-white no-underline px-6 py-3 block transition-all relative font-medium hover:bg-white/15 lg:hover:bg-transparent lg:hover:text-amber-300" onClick={() => setIsOpen(false)}>Foto's</Link>
          </li>
          <li className="w-full lg:w-auto m-0">
            <Link to="/contact" className="text-white no-underline px-6 py-3 block transition-all relative font-medium hover:bg-white/15 lg:hover:bg-transparent lg:hover:text-amber-300" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}


