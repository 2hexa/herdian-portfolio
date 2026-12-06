
import {
  ArrowUpRight,
  Sparkles,
  BriefcaseBusiness,
  Lightbulb,
  Code2,
  ScanFace,
} from 'lucide-react'

const strengths = [
  {
    number: '01',
    icon: BriefcaseBusiness,
    title: 'Business Mindset',
    description:
      'Understanding business opportunities, strategy, and how ideas create value.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Creative Thinking',
    description:
      'Exploring creative approaches to solve problems and communicate ideas.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Technology Exploration',
    description:
      'Learning to build digital experiences through code and technology.',
  },
]

export default function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span className="section-label">
          <Sparkles size={15} />
          01 — ABOUT ME
        </span>

        <h2>
          A mind full of
          <span> possibilities.</span>
        </h2>

        <p>
          Business mindset, creative thinking, and a growing passion
          for technology.
        </p>
      </div>

      <div className="about-profile-grid">

        <div className="about-story">
          <span className="about-card-label">
            THE MULTIDISCIPLINARY THINKER
          </span>

          <h3>
            Hello, I'm <span>Herdian.</span>
          </h3>

          <p>
            I'm a Business Management student with a Multimedia
            background and a growing passion for technology and
            digital innovation.
          </p>

          <p>
            My interests connect three different worlds:
            business, creativity, and technology. I enjoy
            exploring new ideas, solving problems, and turning
            concepts into meaningful experiences.
          </p>

          <p>
            I believe that continuous learning and discipline
            are essential to building something valuable.
            My ambition is to create digital products,
            develop a company, and make a positive impact.
          </p>

          <a href="#contact" className="about-link">
            LET'S CONNECT
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="about-photo-column">

          <div className="about-photo-card">
            <img
              src="/images/Foto%20About%20me.JPEG"
              alt="Herdian during an industrial experience"
              className="about-experience-photo"
            />

            <div className="about-photo-overlay">
              <div>
                <span>INDUSTRIAL EXPERIENCE</span>
                <h3>Beyond the classroom.</h3>
              </div>

              <ScanFace size={23} />
            </div>
          </div>

          <div className="about-photo-caption">
            <span>FIELD EXPERIENCE</span>
            <span>PT SEMEN PADANG</span>
          </div>

        </div>

      </div>

      <div className="about-strengths">

        <div className="about-strengths-heading">
          <span>WHAT DEFINES ME</span>
          <p>Three perspectives. One direction.</p>
        </div>

        <div className="about-strengths-grid">
          {strengths.map((item) => {
            const Icon = item.icon

            return (
              <div className="about-strength-card" key={item.number}>
                <div className="about-strength-top">
                  <span>{item.number}</span>
                  <Icon size={22} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            )
          })}
        </div>

      </div>

    </section>
  )
}
