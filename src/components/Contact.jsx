
import {
  Mail,
  Globe,
  Camera,
  ArrowUpRight,
  MessageCircle,
  Send,
} from 'lucide-react'

const contacts = [
  {
    name: 'Email',
    detail: 'Let’s talk about opportunities',
    value: 'hrrdiaaan@gmail.com',
    icon: Mail,
    link: 'mailto:hrrdiaaan@gmail.com',
  },
  {
    name: 'LinkedIn',
    detail: 'Professional network',
    value: 'Connect with me',
    icon: Globe,
    link: 'https://www.linkedin.com/in/herdian-pranata-852786375/',
  },
  {
    name: 'Instagram',
    detail: 'Creative journey and updates',
    value: '@_hrdiannnnnn',
    icon: Camera,
    link: 'https://www.instagram.com/_hrdiannnnnn/',
  },
]

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span className="section-label">
          <Send size={15} />
          05 — GET IN TOUCH
        </span>

        <h2>
          Let's build
          <span> something great.</span>
        </h2>

        <p>
          Have an opportunity, a project idea, or simply want to connect?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-main-card">
        <div className="contact-message">
          <span>OPEN FOR OPPORTUNITIES</span>
          <h3>Every great idea starts with a conversation.</h3>
          <p>
            I'm interested in connecting with companies,
            clients, creative people, and potential collaborators.
          </p>

          <a
            href="mailto:hrrdiaaan@gmail.com"
            className="contact-cta"
          >
            <MessageCircle size={18} />
            START A CONVERSATION
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-list">
          {contacts.map((item) => {
            const Icon = item.icon

            return (
              <a
                href={item.link}
                target={item.name === 'Email' ? undefined : '_blank'}
                rel="noreferrer"
                className="contact-item"
                key={item.name}
              >
                <div className="contact-item-icon">
                  <Icon size={21} />
                </div>

                <div className="contact-item-content">
                  <span>{item.name}</span>
                  <h4>{item.value}</h4>
                  <p>{item.detail}</p>
                </div>

                <ArrowUpRight size={19} />
              </a>
            )
          })}
        </div>
      </div>

      <div className="contact-footer">
        <span>HERDIAN. — BUSINESS × CREATIVITY × TECHNOLOGY</span>
        <span>© 2026 HERDIAN. ALL RIGHTS RESERVED.</span>
      </div>
    </section>
  )
}
