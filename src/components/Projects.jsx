
import { useState } from 'react'
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Globe,
  LayoutDashboard,
  Code2,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'PERSONAL PROJECT',
    title: 'HERDIAN. Portfolio',
    description:
      'A personal portfolio website that showcases my journey, skills, experience, and projects through a modern digital experience.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    icon: Globe,
    status: 'IN DEVELOPMENT',
    images: [
      '/images/dian1.jpeg',
      '/images/dian2.jpeg',
      '/images/dian3.jpeg',
    ],
  },
  {
    number: '02',
    category: 'WEB APPLICATION',
    title: 'Personal Web Tracker',
    description:
      'A personal productivity tracker built to organize activities, manage tasks, and store personal data securely.',
    technologies: ['JavaScript', 'Cloudflare Workers', 'HTML', 'CSS'],
    icon: LayoutDashboard,
    status: 'DEPLOYED',
    images: [
      '/images/treker1.jpeg',
      '/images/treker2.jpeg',
      '/images/treker3.jpeg',
      '/images/treker4.jpeg',
    ],
    link: 'https://web-tracker-secure-test.hrrdiaaan.workers.dev/',
  },
  {
    number: '03',
    category: 'CLIENT PROJECT',
    title: 'Client Portfolio Website',
    description:
      'A portfolio website developed for a client to present their profile and work through a digital platform.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: Code2,
    status: 'COMPLETED',
    images: [
      '/images/Selfi1.jpeg',
      '/images/Selfi2.jpeg',
      '/images/Selfi3.jpeg',
      '/images/Selfi4.jpeg',
    ],
    link: 'https://selfimutiarahmaportofolio.pages.dev/',
  },
]

function ProjectGallery({ project }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)

  const nextImage = () => {
    setActiveIndex((current) =>
      (current + 1) % project.images.length
    )
  }

  const previousImage = () => {
    setActiveIndex((current) =>
      (current - 1 + project.images.length) % project.images.length
    )
  }

  const handleTouchStart = (event) => {
    setTouchStart(event.touches[0].clientX)
  }

  const handleTouchEnd = (event) => {
    if (touchStart === null) return

    const touchEnd = event.changedTouches[0].clientX
    const difference = touchStart - touchEnd

    if (difference > 50) nextImage()
    if (difference < -50) previousImage()

    setTouchStart(null)
  }

  return (
    <div className="project-gallery">
      <div
        className="project-gallery-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="project-gallery-track"
          style={{
            transform: `translateX(-${activeIndex * 100}%)`,
          }}
        >
          {project.images.map((image, index) => (
            <div className="project-gallery-slide" key={image}>
              <img
                src={image}
                alt={`${project.title} screenshot ${index + 1}`}
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="project-gallery-controls">
        <button
          className="project-gallery-arrow"
          onClick={previousImage}
          aria-label="Previous image"
          type="button"
        >
          <ArrowLeft size={17} />
        </button>

        <div className="project-gallery-dots">
          {project.images.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`project-gallery-dot ${
                activeIndex === index ? 'active' : ''
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
            />
          ))}
        </div>

        <button
          className="project-gallery-arrow"
          onClick={nextImage}
          aria-label="Next image"
          type="button"
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <span className="project-gallery-counter">
        {String(activeIndex + 1).padStart(2, '0')} /{' '}
        {String(project.images.length).padStart(2, '0')}
      </span>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <span className="section-label">
          <Code2 size={15} />
          04 — SELECTED WORKS
        </span>

        <h2>
          Ideas turned
          <span> into projects.</span>
        </h2>

        <p>
          A collection of projects built through curiosity,
          creativity, and continuous learning.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const Icon = project.icon

          return (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <Icon size={24} />
              </div>

              <ProjectGallery project={project} />

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-bottom">
                <span>{project.status}</span>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                  >
                    LIVE PREVIEW
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}