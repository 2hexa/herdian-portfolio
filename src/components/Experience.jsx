
import {
  BriefcaseBusiness,
  GraduationCap,
  Users,
  Camera,
} from 'lucide-react'

const experiences = [
  {
    year: '2026',
    type: 'ORGANIZATION',
    title: 'Head of Communication & Information',
    organization: 'DEMA FEBI UIN SMDD',
    description:
      'Mengelola komunikasi organisasi, media sosial, desain grafis, konten digital, dokumentasi kegiatan, serta koordinasi publikasi.',
    icon: Users,
    image: '/images/kabidkominfodema.jpeg',
  },
  {
    year: '2024',
    type: 'ORGANIZATION',
    title: 'Head of Communication & Information',
    organization: 'UKM Bisnis UIN SMDD',
    description:
      'Mengembangkan komunikasi dan informasi organisasi serta mendukung publikasi kegiatan dan program kerja.',
    icon: Users,
    image: '/images/kabidkominfoukmbisnis.jpg',
  },
  {
    year: '2023',
    type: 'ORGANIZATION',
    title: 'Vice Chairman',
    organization: 'UKM Bisnis UIN SMDD',
    description:
      'Membantu pengelolaan organisasi, perencanaan dan pelaksanaan program kerja, serta koordinasi kegiatan anggota.',
    icon: Users,
    image: '/images/wketum ukmbisnis.jpeg',
  },
  {
    year: 'INTERNSHIP',
    type: 'PROFESSIONAL EXPERIENCE',
    title: 'Procurement Unit Intern',
    organization: 'PT Semen Padang',
    description:
      'Mendapatkan pengalaman kerja melalui kegiatan magang di Unit Pengadaan.',
    icon: BriefcaseBusiness,
    image: '/images/semenpadang.JPG',
  },
  {
    year: 'SMK',
    type: 'CREATIVE EXPERIENCE',
    title: 'Multimedia Intern',
    organization: 'Samudra Studio',
    description:
      'Terlibat dalam aktivitas fotografi, videografi, serta editing foto dan video.',
    icon: Camera,
    image: '/images/magangmultimedia.jpeg',
  },
]

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <span className="section-label">
          <GraduationCap size={15} />
          03 — MY JOURNEY
        </span>

        <h2>
          Experience that
          <span> shapes me.</span>
        </h2>

        <p>
          Every experience is an opportunity to learn,
          contribute, and grow.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((item, index) => {
          const Icon = item.icon

          return (
            <article className="experience-card" key={index}>
              <div className="experience-year">
                {item.year}
              </div>

              <div className="experience-icon">
                <Icon size={22} />
              </div>

              <div className="experience-content">
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
                <p>{item.description}</p>
              </div>

              <div className="experience-image">
                <img
                  src={item.image}
                  alt={`${item.title} - ${item.organization}`}
                />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
