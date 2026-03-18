import { useEffect, useState } from 'react'
import profilePic from './assets/pro_pic.jpg'
import './App.css'
import libraryImg from './assets/book.png'
import bagpackImg from './assets/backpack.png'
import ebbokImg from './assets/ebook.png'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const typingLines = [
  'Web and mobile apps for startups and local businesses.',
  'AI automation that saves hours every week.',
  'Product builds that turn visitors into paying customers.',
]

const techStack = [
  { name: 'React', abbr: 'R', tone: 'react' },
  { name: 'Node.js', abbr: 'N', tone: 'node' },
  { name: 'MongoDB', abbr: 'M', tone: 'mongo' },
  { name: 'MySQL', abbr: 'SQL', tone: 'mysql' },
  { name: 'Python', abbr: 'Py', tone: 'python' },
  { name: 'HTML5', abbr: 'H5', tone: 'html' },
  { name: 'CSS3', abbr: 'C3', tone: 'css' },
  { name: 'LLMs', abbr: 'AI', tone: 'llm' },
  { name: 'TypeScript', abbr: 'TS', tone: 'ts' },
  { name: 'Docker', abbr: 'DK', tone: 'docker' },
]

const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 88 },
      { name: 'React Native', level: 82 },
      { name: 'HTML', level: 86 },
      { name: 'CSS', level: 84 },
      { name: 'Tailwind', level: 78 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express', level: 78 },
      { name: 'REST APIs', level: 80 },
      { name: 'Authentication', level: 76 },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL / SQLite', level: 72 },
      { name: 'MySQL', level: 77 },
    ],
  },
  {
    title: 'Other',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Web scraping', level: 70 },
      { name: 'AI integrations (OpenAI APIs, agents)', level: 75 },
    ],
  },
]

const projectTemplates = [
  {
    id: 1,
    title: 'Library management system',
    description: 'Access the vast collection of resources, and stay updated',
    tech: 'Typescript,CSS,Javascript',
    image: libraryImg,
    liveLink: 'https://library-mgmt-three.vercel.app',
    githubLink: 'https://github.com/Omkarmahanandia36/Library_Management.git',
  },
  {
    id: 2,
    title: 'Bagpack',
    description: 'Never worry about your next trip',
    tech: 'Typescript,CSS,Javascript',
    image: bagpackImg,
    liveLink: 'https://bagpack-three.vercel.app',
    githubLink: 'https://github.com/Omkarmahanandia36/Bagpack.git',
  },
  {
    id: 3,
    title: 'E-learning website',
    description: 'User friendly resposive platform to access educationl contain',
    tech: 'Typescript,CSS,Javascript,Node js,react',
    image: ebbokImg,
    liveLink: 'https://keerti1924.github.io/E-Learning-Website-HTML-CSS/',
    githubLink: 'https://github.com/Omkarmahanandia36/E-learning/tree/main/E-Learning-Website-HTML-CSS-main'
  },
]

const services = [
  {
    name: 'Web Development',
    description: 'Modern, responsive websites with clean UI and solid performance.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    )
  },
  {
    name: 'Chatbot Service',
    description: 'Custom chatbots for websites or WhatsApp to automate support.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    )
  },
  {
    name: 'AI Software',
    description: 'ML/AI solutions for data, automation, and intelligent workflows.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
        <rect x="9" y="9" width="6" height="6"></rect>
        <line x1="9" y1="1" x2="9" y2="4"></line>
        <line x1="15" y1="1" x2="15" y2="4"></line>
        <line x1="9" y1="20" x2="9" y2="23"></line>
        <line x1="15" y1="20" x2="15" y2="23"></line>
        <line x1="20" y1="9" x2="23" y2="9"></line>
        <line x1="20" y1="14" x2="23" y2="14"></line>
        <line x1="1" y1="9" x2="4" y2="9"></line>
        <line x1="1" y1="14" x2="4" y2="14"></line>
      </svg>
    )
  },
]

const testimonials = [
  {
    quote:
      "Omkar is an exceptionally results-driven developer. He engineered our web application to be fast, scalable, and wildly efficient. He has an incredible knack for taking complex software requirements and turning them into a smooth, elegant user experience that directly impacts our bottom line.",
    name: 'RevBaar',
    role: 'Digital Marketing & Review Management',
    project: 'Full-Stack Web Application',
    link: 'https://www.revbaar.in/',
  },
]

function App() {
  const [typingText, setTypingText] = useState('')
  const [typingIndex, setTypingIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    if (!typingLines.length) return

    const currentLine = typingLines[typingIndex]

    if (!isDeleting && charIndex === currentLine.length) {
      const pause = setTimeout(() => setIsDeleting(true), 1200)
      return () => clearTimeout(pause)
    }

    if (isDeleting && charIndex === 0) {
      const pause = setTimeout(() => {
        setIsDeleting(false)
        setTypingIndex((prev) => (prev + 1) % typingLines.length)
      }, 300)
      return () => clearTimeout(pause)
    }

    const timeout = setTimeout(() => {
      const nextCharIndex = charIndex + (isDeleting ? -1 : 1)
      setCharIndex(nextCharIndex)
      setTypingText(currentLine.slice(0, nextCharIndex))
    }, isDeleting ? 35 : 55)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, typingIndex])

  useEffect(() => {
    if (!formStatus) return
    const timeout = setTimeout(() => setFormStatus(''), 3500)
    return () => clearTimeout(timeout)
  }, [formStatus])

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormStatus('Thanks! Your message is ready. I will reply within 24 hours.')
    event.target.reset()
  }

  return (
    <div className="page">
      <header className="hero" id="top">
        <div className="container">
          <nav className="nav">
            <div className="nav-logo">OM</div>
            <div className="nav-links">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <a className="btn small" href="#contact">
              Get in Touch
            </a>
          </nav>

          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-badge">
                <span className="pulse-dot"></span>
                Available for New Projects
              </div>
              <h1 className="hero-title">OMKAR MAHANANDIA</h1>
              <p className="hero-role">
                Full-Stack Developer <span className="highlight-pipe">|</span> React.js & AI Automation
              </p>
              <p className="typing-line" aria-live="polite">
                <span>{typingText}</span>
                <span className="cursor" aria-hidden="true">|</span>
              </p>
              <p className="hero-sub">
                I build intelligent software and high-performance web applications that convert complex ideas into elegant, production-ready systems.
              </p>
              <div className="hero-actions">
                <a className="btn primary hero-primary-btn" href="#projects">
                  <span>View Projects</span>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="18" height="18"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
                <a className="btn ghost hover-glow" href="#contact">
                  Let&#39;s Talk
                </a>
              </div>
              <div className="hero-tags">
                <span className="tag premium-tag"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> India-based</span>
                <span className="tag premium-tag"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Remote-friendly</span>
                <span className="tag premium-tag"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> Fast delivery</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait">
                <div className="portrait-glow" />
                <div className="portrait-ring" />
                <img
                  className="portrait-img"
                  src={profilePic}
                  alt="OMKAR MAHANANDIA portrait"
                />
              </div>
              <div className="floating-card premium-float">
                <p className="floating-title">
                  <svg style={{ color: 'var(--accent-3)', marginRight: '6px', verticalAlign: 'text-bottom' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" width="18" height="18" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  Focus Areas
                </p>
                <div className="floating-tags">
                  <span className="glass-tag">Web Development</span>
                  <span className="glass-tag">Artificial Intelligence</span>
                  <span className="glass-tag">Automation</span>
                  <span className="glass-tag">Chatbots</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="location">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Location</p>
                <h2>Based in Bhubaneswar, Odisha</h2>
              </div>
              <p className="section-subtitle">India · IST (UTC+5:30)</p>
            </div>
            <div className="location-grid premium-location">
              <div className="location-card premium-card interactive-card">
                <div className="location-header">
                  <div className="location-icon premium-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <div className="radar-sweep"></div>
                  </div>
                  <div>
                    <div className="location-pill premium-pill">
                      <span className="pulse-dot-small"></span>
                      Current Base
                    </div>
                    <h3>Bhubaneswar, Odisha</h3>
                    <p>India &middot; IST (UTC+5:30)</p>
                  </div>
                </div>
              </div>
              <div className="location-card premium-card location-stats">
                <div className="location-pill premium-pill">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2" style={{ marginRight: '6px' }}><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Location Snapshot
                </div>
                <ul className="location-list premium-list">
                  <li>
                    <span className="list-label">City</span>
                    <strong className="list-value">Bhubaneswar</strong>
                  </li>
                  <li>
                    <span className="list-label">State</span>
                    <strong className="list-value">Odisha</strong>
                  </li>
                  <li>
                    <span className="list-label">Country</span>
                    <strong className="list-value">India</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">About Me</p>
                <h2>Problem Solving, Not Storytelling</h2>
              </div>
            </div>
            <div className="about-grid premium-about">
              <div className="about-copy">
                <div className="about-text-content">
                  <p>
                    I build ML/AI software and modern websites with clean, maintainable
                    architecture.
                  </p>
                  <p>
                    I specialize in React, Node.js, Python, and modern ML tooling for model
                    inference, APIs, and data pipelines.
                  </p>
                  <p>
                    I focus on performant UIs, reliable backends, and production-ready ML
                    integrations.
                  </p>
                </div>
                <ul className="about-highlights premium-highlights">
                  <li>
                    <svg className="highlight-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Model inference services and API-first backends
                  </li>
                  <li>
                    <svg className="highlight-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                    Data pipelines, automation scripts, and workflow tooling
                  </li>
                  <li>
                    <svg className="highlight-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                    Reusable UI systems with clean state management
                  </li>
                </ul>
              </div>
              <div className="about-stack premium-stack-card">
                <h3>Tech Stack</h3>
                <div className="stack-grid premium-stack">
                  {techStack.map((tech) => (
                    <div key={tech.name} className={`stack-item stack-${tech.tone} premium-stack-item`}>
                      <div className="stack-icon">{tech.abbr}</div>
                      <span>{tech.name}</span>
                      <div className="stack-hover-glow" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Skills</p>
                <h2>Visual Skill Map</h2>
              </div>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <div className="skill-item" key={skill.name}>
                        <div className="skill-header">
                          <span>{skill.name}</span>
                          <span className="skill-level">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div
                            className="skill-bar-fill"
                            style={{ '--level': `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Projects</p>
                <h2>Your 3 Strongest ML & AI Projects</h2>
              </div>
            </div>
            <div className="projects-grid">
              {projectTemplates.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-media">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="project-img"
                      />
                    ) : (
                      'Screenshot / GIF'
                    )}
                  </div>
                  <div className="project-body">
                    <div className="project-title">{project.title}</div>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-meta">
                      <span>Tech stack:</span>
                      <span className="muted">{project.tech}</span>
                    </div>
                    <div className="project-links">
                      <a className="btn ghost" href={project.liveLink} target="_blank" rel="noreferrer" aria-label={`View live site for ${project.title}`}>
                        Live Link
                      </a>
                      <a className="btn outline" href={project.githubLink} target="_blank" rel="noreferrer" aria-label={`View GitHub repository for ${project.title}`}>
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Services</p>
                <h2>Services Built to Deliver</h2>
              </div>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <div className="service-card" key={service.name}>
                  <div className="service-card-bg-number">0{index + 1}</div>
                  <div className="service-icon-wrapper">
                    {service.icon}
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Testimonials</p>
                <h2>My Clients</h2>
              </div>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((item, index) => (
                <div className="testimonial-card premium" key={`${item.name}-${index}`}>
                  <div className="testimonial-icon">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                  </div>
                  <p className="testimonial-quote">&quot;{item.quote}&quot;</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author">
                      <div className="author-avatar">{item.name.charAt(0)}</div>
                      <div className="author-info">
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                        <span className="author-project">Project: {item.project}</span>
                      </div>
                    </div>
                    {item.link && (
                      <a className="btn outline small testimonial-link" href={item.link} target="_blank" rel="noreferrer" aria-label={`Visit ${item.name} website`}>
                        Visit Website
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="16" height="16">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="section-heading">
              <div>
                <h2>Contact</h2>
              </div>
            </div>
            <div className="contact-grid">
              <div className="contact-card premium">
                <h3>Get in Touch</h3>
                <p className="contact-desc">Let's build something extraordinary together. I'm available for freelance opportunities and full-time roles.</p>
                <div className="contact-links-list">
                  <a className="contact-link-row" href="mailto:omkarmahanandia@gmail.com">
                    <div className="contact-icon">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-label">Email</span>
                      <span className="contact-value">omkarmahanandia@gmail.com</span>
                    </div>
                  </a>
                  <a className="contact-link-row" href="https://wa.me/919337886360" target="_blank" rel="noreferrer">
                    <div className="contact-icon">
                      <svg fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12.01 12.01 0 0 0 1.94 6.556L.51 24l5.632-1.428A11.956 11.956 0 0 0 11.944 24 12 12 0 0 0 24 12c0-6.627-5.373-12-12.056-12zM20.3 17c-.312.87-1.572 1.625-2.583 1.777-.735.11-1.688.243-5.26-1.237-4.28-1.775-7.058-6.14-7.269-6.425-.213-.284-1.74-2.316-1.74-4.417s1.09-3.14 1.488-3.565c.397-.426.853-.533 1.137-.533.284 0 .568.005.816.015.258.01.603-.098.943.722.341.82 1.166 2.84 1.28 3.053.114.214.185.467.042.751-.142.285-.213.463-.427.712-.213.25-.44.53-.64.71-.214.197-.442.417-.184.858.256.44 1.144 1.888 2.455 3.056 1.696 1.508 3.12 1.972 3.546 2.15.426.177.682.16.937-.133.256-.293 1.05-1.22 1.334-1.64.285-.42.569-.35.952-.206.384.143 2.418 1.14 2.83 1.353.413.214.683.322.782.5.1.18.1.18-.084.771l-.128.318z" /></svg>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-label">WhatsApp</span>
                      <span className="contact-value">Message on WhatsApp</span>
                    </div>
                  </a>
                  <a className="contact-link-row" href="https://www.linkedin.com/in/omkarmahanandia" target="_blank" rel="noreferrer">
                    <div className="contact-icon">
                      <svg fill="currentColor" viewBox="0 0 24 24"><path d="M22.23 0H1.77C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.77 24h20.46c.978 0 1.77-.773 1.77-1.729V1.729C24 .774 23.208 0 22.23 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.434a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM20.452 20.452h-3.56v-5.57c0-1.328-.024-3.037-1.852-3.037-1.852 0-2.134 1.446-2.134 2.94v5.667h-3.56V9h3.414v1.566h.048c.476-.9 1.637-1.85 3.37-1.85 3.606 0 4.27 2.372 4.27 5.457v6.28z" /></svg>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-label">LinkedIn</span>
                      <span className="contact-value">Omkar Mahanandia</span>
                    </div>
                  </a>
                  <a className="contact-link-row" href="https://github.com/Omkarmahanandia36" target="_blank" rel="noreferrer">
                    <div className="contact-icon">
                      <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-label">GitHub</span>
                      <span className="contact-value">Omkarmahanandia36</span>
                    </div>
                  </a>
                </div>
                <div className="contact-tags">
                  <span className="tag-premium"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> Fast replies</span>
                  <span className="tag-premium"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> Freelance ready</span>
                  <span className="tag-premium"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Remote friendly</span>
                </div>
              </div>
              <form className="contact-form premium-form" onSubmit={handleSubmit}>
                <div className="form-header">
                  <h3>Start a Project</h3>
                  <p>Send me a message below, and I'll get back to you promptly.</p>
                </div>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell me about the scope, timeline, and goals..."
                    required
                  />
                </div>
                <button className="btn primary submit-btn" type="submit">
                  <span>Send Message</span>
                  <svg style={{ marginLeft: '6px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="18" height="18"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
                {formStatus && (
                  <div className="form-status-alert">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="18" height="18"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>{formStatus}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-premium">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="footer-logo">OM</span>
              <p className="footer-brand-title">OMKAR MAHANANDIA<br /><span className="footer-subtitle">Full-Stack Developer</span></p>
            </div>
            <div className="footer-links">
              <a href="#projects">Projects</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Omkar Mahanandia. All rights reserved.</p>
            <p className="footer-build">Designed and Built for the Web.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
