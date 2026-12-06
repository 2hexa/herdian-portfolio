import {
  Trophy,
  Medal,
  Award,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

const achievements = [
  {
    number: '01',
    category: 'BUSINESS COMPETITION',
    title: '2nd Place — Business Plan Competition',
    level: 'University Level',
    description:
      'Meraih posisi juara kedua dalam kompetisi perencanaan bisnis tingkat universitas melalui pengembangan ide dan konsep bisnis bersama tim.',
    icon: Trophy,
    position: '2ND PLACE',
  },
  {
    number: '02',
    category: 'ACADEMIC COMPETITION',
    title: '3rd Place — Economics Quiz Competition',
    level: 'Study Program Level',
    description:
      'Meraih posisi juara ketiga dalam kompetisi kuis ekonomi tingkat program studi dengan menunjukkan pemahaman di bidang ekonomi.',
    icon: Medal,
    position: '3RD PLACE',
  },
]

export default function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-heading">
        <span className="section-label">
          <Sparkles size={15} />
          05 — ACHIEVEMENTS
        </span>

        <h2>
          Milestones that
          <span> inspire growth.</span>
        </h2>

        <p>
          Every achievement represents a process of learning,
          teamwork, and the determination to keep improving.
        </p>
      </div>

      <div className="achievements-intro">
        <div className="achievements-intro-icon">
          <Award size={25} />
        </div>

        <div>
          <span>LEARNING THROUGH EXPERIENCE</span>
          <h3>Progress is built one step at a time.</h3>
        </div>
      </div>

      <div className="achievements-grid">
        {achievements.map((item) => {
          const Icon = item.icon

          return (
            <article
              className="achievement-card"
              key={item.number}
            >
              <div className="achievement-card-top">
                <span>{item.number} / RECOGNITION</span>
                <Icon size={25} />
              </div>

              <div className="achievement-medal">
                <Trophy size={27} />
              </div>

              <span className="achievement-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>

              <span className="achievement-level">
                {item.level}
              </span>

              <p>{item.description}</p>

              <div className="achievement-card-bottom">
                <span>{item.position}</span>
                <ArrowUpRight size={19} />
              </div>
            </article>
          )
        })}
      </div>

      <div className="achievements-note">
        <span>01 — KEEP LEARNING</span>
        <span>02 — KEEP BUILDING</span>
        <span>03 — KEEP GROWING</span>
      </div>
    </section>
  )
}