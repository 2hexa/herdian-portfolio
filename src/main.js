
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="ambient ambient-one"></div>
  <div class="ambient ambient-two"></div>
  <div class="ambient ambient-three"></div>
  <div class="grid-overlay"></div>

  <!-- SMART CAPSULE NAVIGATION -->
  <header class="smart-capsule" id="smart-capsule">
    <button
      class="capsule-trigger"
      id="capsule-trigger"
      aria-label="Open navigation"
      aria-expanded="false"
    >
      <span class="mini-mark">H<span>.</span></span>
      <span class="mini-indicator"></span>
    </button>

    <div class="capsule-content">
      <a href="#home" class="capsule-logo">H<span>.</span></a>
      <span class="capsule-divider"></span>

      <nav class="capsule-links" aria-label="Main navigation">
        <a href="#about" class="capsule-link active">About</a>
        <a href="#experience" class="capsule-link">Experience</a>
        <a href="#projects" class="capsule-link">Projects</a>
        <a href="#contact" class="capsule-link">Contact</a>
      </nav>

      <div class="capsule-status">
        <span class="status-dot"></span>
        <span>AVAILABLE</span>
      </div>

      <button class="capsule-close" id="capsule-close" aria-label="Close navigation">×</button>
    </div>
  </header>

  <main>
    <!-- HERO -->
    <section class="hero section" id="home">
      <div class="hero-copy reveal">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          BUSINESS <span>×</span> TECHNOLOGY <span>×</span> CREATIVITY
        </div>

        <p class="hero-pretitle">HELLO, WORLD. I'M HERDIAN.</p>

        <h1>
          BUILDING<br />
          <span class="gradient-text">IDEAS INTO</span><br />
          REALITY<span class="blue-dot">.</span>
        </h1>

        <p class="hero-description">
          A business student exploring technology, digital products,
          and creative solutions. Turning curiosity into things that matter.
        </p>

        <div class="hero-actions">
          <a href="#projects" class="button-primary">
            EXPLORE MY WORLD <span>↗</span>
          </a>
          <a href="#about" class="button-secondary">
            DISCOVER MORE <span>↓</span>
          </a>
        </div>

        <div class="hero-meta">
          <span>BASED IN INDONESIA</span>
          <span class="meta-separator"></span>
          <span>ASPIRING WEB DEVELOPER</span>
        </div>
      </div>

      <div class="hero-visual reveal">
        <div class="visual-orbit orbit-one"></div>
        <div class="visual-orbit orbit-two"></div>
        <div class="visual-orbit orbit-three"></div>

        <div class="hero-glass-card">
          <div class="glass-card-top">
            <span>PERSONAL IDENTITY</span>
            <span>EST. 2026</span>
          </div>

          <div class="hero-monogram">H<span>.</span></div>

          <div class="glass-card-bottom">
            <div>
              <span class="micro-label">CREATIVE MIND / 001</span>
              <h3>Herdian Pranata</h3>
              <p>Business × Technology</p>
            </div>
            <span class="card-arrow">↗</span>
          </div>
        </div>

        <div class="floating-chip chip-top">
          <span class="chip-symbol">✳</span>
          <span>Creative Thinking</span>
        </div>

        <div class="floating-chip chip-bottom">
          <span class="chip-symbol">⌘</span>
          <span>Digital Explorer</span>
        </div>

        <div class="visual-caption">FIG. 001 — THE CREATIVE SPACE</div>
      </div>

      <a href="#about" class="scroll-cue">
        <span>SCROLL TO EXPLORE</span>
        <span class="scroll-cue-line"></span>
      </a>
    </section>

    <!-- ABOUT -->
    <section class="section about-section" id="about">
      <div class="section-heading reveal">
        <span class="section-number">01 / ABOUT</span>
        <span class="section-line"></span>
        <span class="section-caption">A LITTLE ABOUT ME</span>
      </div>

      <div class="about-grid">
        <div class="about-title reveal">
          <span class="overline">WHO I AM</span>
          <h2>
            Curious by nature.<br />
            <span class="gradient-text">Driven by ideas.</span>
          </h2>
        </div>

        <div class="about-content reveal">
          <p class="about-lead">
            I believe the future belongs to people who can connect
            different perspectives.
          </p>
          <p>
            I'm a Business Management student at UIN Sjech Djamil Djambek
            Bukittinggi with a growing interest in technology,
            entrepreneurship, and digital innovation.
          </p>
          <p>
            I enjoy learning how ideas work, exploring new tools,
            and transforming simple concepts into useful digital experiences.
          </p>

          <div class="about-tags">
            <span>Business</span>
            <span>Technology</span>
            <span>Creativity</span>
            <span>Innovation</span>
          </div>
        </div>
      </div>

      <div class="stats-grid reveal">
        <article class="stat-card">
          <span class="stat-index">01</span>
          <span class="stat-label">Business Mindset</span>
          <span class="stat-description">Understanding value and opportunity</span>
        </article>
        <article class="stat-card">
          <span class="stat-index">02</span>
          <span class="stat-label">Digital Exploration</span>
          <span class="stat-description">Learning through building</span>
        </article>
        <article class="stat-card">
          <span class="stat-index">03</span>
          <span class="stat-label">Creative Thinking</span>
          <span class="stat-description">Connecting ideas differently</span>
        </article>
      </div>
    </section>

    <!-- EXPERIENCE -->
    <section class="section experience-section" id="experience">
      <div class="section-heading reveal">
        <span class="section-number">02 / EXPERIENCE</span>
        <span class="section-line"></span>
        <span class="section-caption">MY JOURNEY SO FAR</span>
      </div>

      <div class="experience-intro reveal">
        <div>
          <span class="overline">LEARNING BY DOING</span>
          <h2>Experience shapes<br /><span class="gradient-text">perspective.</span></h2>
        </div>
        <p>
          Every experience is an opportunity to understand how things work,
          solve problems, and grow.
        </p>
      </div>

      <div class="timeline">
        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">INTERNSHIP</div>
          <div class="timeline-content">
            <span class="timeline-category">PROCUREMENT</span>
            <h3>PT Semen Padang</h3>
            <p class="timeline-role">Procurement Unit</p>
            <p>
              Gained practical exposure to procurement activities,
              workplace coordination, and business operations.
            </p>
          </div>
          <span class="timeline-arrow">↗</span>
        </article>

        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">2020 — PRESENT</div>
          <div class="timeline-content">
            <span class="timeline-category">FAMILY BUSINESS</span>
            <h3>Retail & Motorcycle Workshop</h3>
            <p class="timeline-role">Family Business Support</p>
            <p>
              Helped with daily activities in a family grocery store
              and motorcycle repair business, gaining firsthand
              experience in customer service and operations.
            </p>
          </div>
          <span class="timeline-arrow">↗</span>
        </article>
      </div>
    </section>

    <!-- PROJECTS -->
    <section class="section projects-section" id="projects">
      <div class="section-heading reveal">
        <span class="section-number">03 / PROJECTS</span>
        <span class="section-line"></span>
        <span class="section-caption">SELECTED WORK</span>
      </div>

      <div class="projects-header reveal">
        <div>
          <span class="overline">THINGS I'M BUILDING</span>
          <h2>Ideas become<br /><span class="gradient-text">experiences.</span></h2>
        </div>
        <p>
          A collection of experiments, personal projects,
          and things I'm building while learning.
        </p>
      </div>

      <div class="projects-grid">
        <article class="project-card project-featured reveal">
          <div class="project-art portfolio-art">
            <div class="art-window">
              <div class="window-top">
                <div class="window-dots"><i></i><i></i><i></i></div>
                <span>HERDIAN.PORTFOLIO</span>
              </div>
              <div class="art-content">
                <span>PERSONAL PORTFOLIO / 001</span>
                <strong>Ideas into<br />Reality.</strong>
                <div class="art-line"></div>
                <div class="art-mini-tags">
                  <i>DESIGN</i><i>CODE</i><i>CREATIVE</i>
                </div>
              </div>
            </div>
            <span class="art-index">PROJECT 001</span>
            <span class="art-orbit"></span>
          </div>

          <div class="project-info">
            <div>
              <span class="project-type">WEB DEVELOPMENT</span>
              <h3>Personal Portfolio</h3>
              <p>
                A digital space to introduce myself, showcase my journey,
                and explore modern web design.
              </p>
            </div>
            <span class="project-number">01</span>
          </div>
        </article>

        <article class="project-card reveal">
          <div class="project-art tracker-art">
            <div class="tracker-interface">
              <div class="tracker-top">
                <span>PERSONAL TRACKER</span>
                <span class="tracker-live">● PRIVATE</span>
              </div>
              <div class="tracker-title">Your progress.</div>
              <div class="tracker-subtitle">A little progress every day.</div>
              <div class="tracker-progress"><span></span></div>
              <div class="tracker-items">
                <div><i>✓</i> Daily activities</div>
                <div><i>✓</i> Personal notes</div>
                <div><i>○</i> Goals & habits</div>
              </div>
            </div>
            <span class="art-index">PROJECT 002</span>
          </div>

          <div class="project-info">
            <div>
              <span class="project-type">PERSONAL WEB APP</span>
              <h3>Personal Web Tracker</h3>
              <p>
                A private productivity experiment for tracking
                daily activities and personal progress.
              </p>
            </div>
            <span class="project-number">02</span>
          </div>
        </article>
      </div>

      <div class="projects-note reveal">
        <span class="note-symbol">✳</span>
        <p>More experiments and ideas are currently in progress.</p>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="section contact-section" id="contact">
      <div class="section-heading reveal">
        <span class="section-number">04 / CONTACT</span>
        <span class="section-line"></span>
        <span class="section-caption">LET'S CONNECT</span>
      </div>

      <div class="contact-content reveal">
        <span class="contact-eyebrow">HAVE AN IDEA IN MIND?</span>
        <h2>
          Let's build<br />
          something <span class="gradient-text">great.</span>
        </h2>
        <p>
          I'm open to meaningful conversations, new perspectives,
          collaborations, and interesting opportunities.
        </p>
        <a class="button-primary contact-button" href="mailto:your-email@example.com">
          GET IN TOUCH <span>↗</span>
        </a>
        <span class="contact-footnote">LET'S MAKE SOMETHING MEANINGFUL.</span>
      </div>

      <div class="contact-decoration">H<span>.</span></div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="footer">
    <a href="#home" class="footer-logo">HERDIAN<span>.</span></a>
    <p>DESIGNED & BUILT WITH CURIOSITY.</p>
    <span>© <span id="year"></span> HERDIAN. ALL RIGHTS RESERVED.</span>
  </footer>
`

// SMART CAPSULE NAVIGATION
const capsule = document.querySelector('#smart-capsule')
const capsuleTrigger = document.querySelector('#capsule-trigger')
const capsuleClose = document.querySelector('#capsule-close')
const capsuleLinks = document.querySelectorAll('.capsule-link')

function openCapsule() {
  capsule.classList.add('expanded')
  capsuleTrigger.setAttribute('aria-expanded', 'true')
}

function closeCapsule() {
  capsule.classList.remove('expanded')
  capsuleTrigger.setAttribute('aria-expanded', 'false')
}

capsuleTrigger.addEventListener('click', (event) => {
  event.stopPropagation()

  if (capsule.classList.contains('expanded')) {
    closeCapsule()
  } else {
    openCapsule()
  }
})

capsuleClose.addEventListener('click', closeCapsule)

document.addEventListener('click', (event) => {
  if (!capsule.contains(event.target)) {
    closeCapsule()
  }
})

capsuleLinks.forEach((link) => {
  link.addEventListener('click', () => {
    capsuleLinks.forEach((item) => item.classList.remove('active'))
    link.classList.add('active')
    closeCapsule()
  })
})

// ACTIVE SECTION DETECTION
const sections = document.querySelectorAll('main section[id]')

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        capsuleLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          )
        })
      }
    })
  },
  { rootMargin: '-35% 0px -55% 0px' }
)

sections.forEach((section) => sectionObserver.observe(section))

// SCROLL REVEAL
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 }
)

document.querySelectorAll('.reveal').forEach((element) => {
  revealObserver.observe(element)
})

// CURRENT YEAR
document.querySelector('#year').textContent = new Date().getFullYear()
