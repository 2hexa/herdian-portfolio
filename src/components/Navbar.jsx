
import { useState, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  UserRound,
  Code2,
  BriefcaseBusiness,
  FolderGit2,
  Trophy,
  Mail,
  Orbit,
  X,
} from 'lucide-react'

const navItems = [
  { name: 'Home', path: '/', icon: House },
  { name: 'About', path: '/about', icon: UserRound },
  { name: 'Skills', path: '/skills', icon: Code2 },
  { name: 'Experience', path: '/experience', icon: BriefcaseBusiness },
  { name: 'Projects', path: '/projects', icon: FolderGit2 },
  { name: 'Achievements', path: '/achievements', icon: Trophy },
  { name: 'Contact', path: '/contact', icon: Mail },
]

const GOLDEN = 1.618
const ORBIT_RADIUS = 112

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState({
    x: window.innerWidth - 78,
    y: window.innerHeight * 0.52,
  })

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  })

  const getOrbitPosition = (index) => {
    const angle =
      (270 - (180 / (navItems.length - 1)) * index) *
      (Math.PI / 180)

    return {
      x: Math.cos(angle) * ORBIT_RADIUS,
      y: Math.sin(angle) * ORBIT_RADIUS,
    }
  }

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId)

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    }
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return

    const deltaX = event.clientX - dragRef.current.startX
    const deltaY = event.clientY - dragRef.current.startY

    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
      dragRef.current.moved = true
    }

    if (!dragRef.current.moved) return

    const margin = 24

    const nextX = Math.max(
      ORBIT_RADIUS + margin,
      Math.min(
        window.innerWidth - margin,
        dragRef.current.originX + deltaX
      )
    )

    const nextY = Math.max(
      ORBIT_RADIUS + margin,
      Math.min(
        window.innerHeight - ORBIT_RADIUS - margin,
        dragRef.current.originY + deltaY
      )
    )

    setPosition({ x: nextX, y: nextY })
  }

  const handlePointerUp = () => {
    if (!dragRef.current.active) return

    dragRef.current.active = false

    if (!dragRef.current.moved) {
      setIsOpen((previous) => !previous)
    }
  }

  return (
    <nav
      className={`navbar ${isOpen ? 'expanded' : 'collapsed'}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div className="nav-orb-menu">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const orbit = getOrbitPosition(index)

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-orb-item ${isActive ? 'active' : ''}`
              }
              style={{
                '--orb-x': `${orbit.x}px`,
                '--orb-y': `${orbit.y}px`,
                '--item-index': index,
              }}
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
            >
              <span className="nav-orb-icon">
                <Icon size={18} strokeWidth={1.9} />
              </span>

              <span className="nav-orb-label">
                {item.name}
              </span>
            </NavLink>
          )
        })}
      </div>

      <button
        type="button"
        className="nav-toggle"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label={isOpen ? 'Tutup navigasi' : 'Buka navigasi'}
        aria-expanded={isOpen}
      >
        <span className="nav-toggle-glow" />

        {isOpen ? (
          <X size={21} strokeWidth={2} />
        ) : (
          <Orbit size={21} strokeWidth={1.8} />
        )}
      </button>
    </nav>
  )
}
