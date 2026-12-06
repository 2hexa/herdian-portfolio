
import { useState, useEffect } from 'react'
import {
  BriefcaseBusiness,
  Palette,
  Code2,
  ArrowUpRight,
  X,
  Sparkles,
} from 'lucide-react'

const skillGroups = [
  {
    number: '01',
    title: 'Business & Management',
    description:
      'Understanding business strategy, management, and opportunities.',
    icon: BriefcaseBusiness,
    image: '/images/skil1.jpg',
    skills: [
      'Business Planning',
      'Business Analysis',
      'Marketing Strategy',
      'Financial Management',
      'Operations Management',
      'Islamic Business Ethics',
    ],
  },
  {
    number: '02',
    title: 'Creative & Multimedia',
    description:
      'Turning ideas into visual stories and creative digital content.',
    icon: Palette,
    image: '/images/skil2.jpg',
    skills: [
      'Graphic Design',
      'Photography',
      'Videography',
      'Photo Editing',
      'Video Editing',
      'Visual Content Creation',
    ],
  },
  {
    number: '03',
    title: 'Technology & Development',
    description:
      'Exploring technology and building modern digital experiences.',
    icon: Code2,
    image: '/images/skil3.jpg',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Git & GitHub',
      'Cloudflare',
    ],
  },
]

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null)

  useEffect(() => {
    if (!activeSkill) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveSkill(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeSkill])

  return (
    <section className="skills-section" id="skills">

      <div className="skills-heading">
        <span className="section-label">
          <Code2 size={15} />
          02 — MY SKILLS
        </span>

        <h2>
          Skills that
          <span> create value.</span>
        </h2>

        <p>
          A combination of business knowledge, creative experience,
          and technology that continues to grow.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon

          return (
            <article
              className="skill-card"
              key={group.number}
              onClick={() => setActiveSkill(group)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveSkill(group)
                }
              }}
              aria-label={`Open ${group.title}`}
            >

              <div className="skill-card-top">
                <span>{group.number} / EXPERTISE</span>
                <Icon size={24} />
              </div>

              <div className="skill-image-wrapper">
                <img
                  src={group.image}
                  alt={group.title}
                  className="skill-image"
                />
              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="skill-card-bottom">
                <span>EXPLORE SKILLS</span>
                <ArrowUpRight size={18} />
              </div>

            </article>
          )
        })}
      </div>

      {activeSkill && (
        <div
          className="skill-app-overlay"
          onClick={() => setActiveSkill(null)}
        >
          <div
            className="skill-app-window"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="skill-app-close"
              onClick={() => setActiveSkill(null)}
              aria-label="Close skill detail"
            >
              <X size={21} />
            </button>

            <div className="skill-app-content">

              <div className="skill-app-label">
                <Sparkles size={15} />
                {activeSkill.number} — SKILL EXPERTISE
              </div>

              <div className="skill-app-hero">
                <div className="skill-app-text">
                  <span>HERDIAN. / EXPERTISE</span>
                  <h2>{activeSkill.title}</h2>
                  <p>{activeSkill.description}</p>
                </div>

                <div className="skill-app-icon">
                  {(() => {
                    const Icon = activeSkill.icon
                    return <Icon size={36} />
                  })()}
                </div>
              </div>

              <div className="skill-app-image">
                <img
                  src={activeSkill.image}
                  alt={activeSkill.title}
                />
              </div>

              <div className="skill-app-list-heading">
                <span>WHAT I EXPLORE</span>
                <span>{activeSkill.skills.length} SKILLS</span>
              </div>

              <div className="skill-app-list">
                {activeSkill.skills.map((skill, index) => (
                  <div className="skill-app-item" key={skill}>
                    <span className="skill-app-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{skill}</span>
                    <ArrowUpRight size={17} />
                  </div>
                ))}
              </div>

              <div className="skill-app-footer">
                <span>HERDIAN.</span>
                <span>CONTINUOUS LEARNING · 2026</span>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  )
}
