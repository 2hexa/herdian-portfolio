
import { useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom'

import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  ScanFace,
  Orbit,
} from 'lucide-react'

import Navbar from './components/Navbar.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import Contact from './components/Contact.jsx'


/* =====================================================
   CONTENT PROTECTION
===================================================== */

function ContentProtection() {
  useEffect(() => {
    const isFormElement = (target) =>
      target instanceof HTMLElement &&
      target.closest(
        'input, textarea, select, [contenteditable="true"]'
      )

    const preventContextMenu = (event) => {
      if (!isFormElement(event.target)) {
        event.preventDefault()
      }
    }

    const preventCopy = (event) => {
      if (!isFormElement(event.target)) {
        event.preventDefault()
      }
    }

    const preventDrag = (event) => {
      if (
        event.target instanceof HTMLImageElement ||
        event.target.closest?.('img')
      ) {
        event.preventDefault()
      }
    }

    const preventShortcuts = (event) => {
      if (!(event.ctrlKey || event.metaKey)) return

      const key = event.key.toLowerCase()

      if (['c', 'x', 's', 'u', 'p'].includes(key)) {
        if (!isFormElement(event.target)) {
          event.preventDefault()
        }
      }
    }

    document.addEventListener('contextmenu', preventContextMenu)
    document.addEventListener('copy', preventCopy)
    document.addEventListener('cut', preventCopy)
    document.addEventListener('dragstart', preventDrag)
    document.addEventListener('keydown', preventShortcuts)

    return () => {
      document.removeEventListener('contextmenu', preventContextMenu)
      document.removeEventListener('copy', preventCopy)
      document.removeEventListener('cut', preventCopy)
      document.removeEventListener('dragstart', preventDrag)
      document.removeEventListener('keydown', preventShortcuts)
    }
  }, [])

  return null
}


/* =====================================================
   SPATIAL PAGE TRANSITION
===================================================== */

function PageTransition() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [location.pathname])

  return (
    <div
      key={location.pathname}
      className="page-transition"
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}


/* =====================================================
   SPATIAL PARALLAX
===================================================== */

function SpatialParallax() {
  const visualRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const visual = visualRef.current
    if (!visual) return

    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    )

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (!canHover.matches || reducedMotion.matches) return

    const handleMouseMove = (event) => {
      const rect = visual.getBoundingClientRect()

      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }

      frameRef.current = requestAnimationFrame(() => {
        visual.style.setProperty('--mouse-x', `${x}`)
        visual.style.setProperty('--mouse-y', `${y}`)
      })
    }

    const resetPosition = () => {
      visual.style.setProperty('--mouse-x', '0')
      visual.style.setProperty('--mouse-y', '0')
    }

    visual.addEventListener('mousemove', handleMouseMove)
    visual.addEventListener('mouseleave', resetPosition)

    return () => {
      visual.removeEventListener('mousemove', handleMouseMove)
      visual.removeEventListener('mouseleave', resetPosition)

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [])

  return (
    <div className="hero-visual" ref={visualRef}>

      <div className="spatial-orbit orbit-outer">
        <span className="orbit-point point-one"></span>
      </div>

      <div className="spatial-orbit orbit-middle">
        <span className="orbit-point point-two"></span>
      </div>

      <div className="spatial-orbit orbit-inner">
        <span className="orbit-point point-three"></span>
      </div>

      <div className="spatial-glow glow-blue"></div>
      <div className="spatial-glow glow-cyan"></div>
      <div className="spatial-glow glow-violet"></div>

      <div className="orb orb-one"></div>
      <div className="orb orb-two"></div>
      <div className="orb orb-three"></div>

      <div className="hero-photo-card">

        <img
          src="/images/foto%20home.PNG"
          alt="Professional portrait of Herdian"
          className="hero-profile-photo"
          draggable="false"
        />

        <div className="hero-photo-overlay">
          <div>
            <span>PERSONAL PORTFOLIO</span>
            <h2>HERDIAN.</h2>
            <p>Business × Creativity × Technology</p>
          </div>

          <ScanFace size={24} />
        </div>

      </div>

      <div className="spatial-label spatial-label-top">
        <Orbit size={13} />
        <span>DIGITAL SPACE / 01</span>
      </div>

      <div className="spatial-label spatial-label-bottom">
        <span className="spatial-status-dot"></span>
        <span>CREATING THE FUTURE</span>
      </div>

    </div>
  )
}


/* =====================================================
   HOME PAGE
===================================================== */

function Home() {
  return (
    <main className="home">
      <section className="hero">

        <div className="hero-content">

          <div className="hero-label">
            <Sparkles size={15} />
            BUSINESS × CREATIVITY × TECHNOLOGY
          </div>

          <h1>
            BUILDING
            <br />
            IDEAS INTO
            <br />
            <span>REALITY.</span>
          </h1>

          <p className="hero-description">
            Hello, I'm Herdian. A business enthusiast exploring
            technology and creative solutions to turn ideas into
            meaningful digital experiences.
          </p>

          <div className="hero-actions">

            <a href="#about" className="hero-button primary">
              EXPLORE MY WORLD
              <ArrowDown size={17} />
            </a>

            <Link to="/contact" className="hero-button secondary">
              LET'S CONNECT
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

        <SpatialParallax />

        <div className="hero-bottom">
          <span>BASED IN INDONESIA</span>
          <span>SCROLL TO DISCOVER ↓</span>
          <span>© HERDIAN. 2026</span>
        </div>

      </section>

      <About />
    </main>
  )
}


/* =====================================================
   MAIN APP
===================================================== */

function AppContent() {
  return (
    <>
      <ContentProtection />
      <Navbar />
      <PageTransition />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
