import { useState, useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import Header from './components/Header'
import Navigation from './components/Navigation'
import HomeHeader from './components/HomeHeader'
import KoerRockHeader from './components/KoerRockHeader'
import Home from './pages/Home'
import Fotos from './pages/Fotos'
import Evenementen from './pages/Evenementen'
import Koerrock from './pages/Koerrock'
import Contact from './pages/Contact'
import './index.css'

function AppContent() {
  const location = useLocation()

  return (
    <>
      {location.pathname === '/' ? <HomeHeader /> : location.pathname === '/koerrock' ? <KoerRockHeader /> : <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fotos" element={<Fotos />} />
        <Route path="/evenementen" element={<Evenementen />} />
        <Route path="/koerrock" element={<Koerrock />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
