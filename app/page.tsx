'use client'

import { useState, useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Code2, Mail, Menu, X } from 'lucide-react'
import Image from 'next/image'
import { SpeedInsights } from "@vercel/speed-insights/next"

const heroImages = [
  '/myPictures/hero-bg.jpeg',
  '/myPictures/WhatsApp Image 2026-10-10 at 00.24.58.jpeg',
  '/myPictures/WhatsApp Image 2026-10-10 at 00.18.07.jpeg',
  '/myPictures/WhatsApp Image 2026-10-10 at 00.24.58 (2).jpeg',
  '/myPictures/red-tshirt.jpeg',
]

const projects = [
  {
    title: 'Mzansi ScholarFlash',
    year: '2026',
    category: 'Web App · School Communication',
    image: '/projects/scholarflash.png',
    copy: 'A school communication platform designed to improve information sharing between schools and parents, with targeted updates by learner, class, grade or school, alongside delivery tracking and access management.',
    link: 'https://mzansi-scholarflash.vercel.app',
    status: 'Live',
    tone: 'project-tone-1',
  },
  {
    title: 'UMP Co-Curricular System',
    year: '2025',
    category: 'Web App · Student Management',
    image: '/projects/co-curricular.png',
    copy: 'A student management platform that simplifies access to university co-curricular activities. Students can discover opportunities, submit applications and track participation from one central system.',
    link: 'http://co-curricular-activities.vercel.app/',
    status: 'Live',
    tone: 'project-tone-2',
  },
  {
    title: 'StudyMate',
    year: '2025',
    category: 'Web App · EdTech',
    image: null,
    copy: 'An educational technology platform designed to help students organise learning materials, manage study activities and access AI-assisted academic support.',
    link: 'https://github.com/Nokwanda09-nono/Studymate-Frontend.git',
    status: 'GitHub · Prototype',
    tone: 'project-tone-3',
  },
  {
    title: 'GovTraceAI',
    year: '2026',
    category: 'AI · Civic Tech',
    image: null,
    copy: 'An AI-powered civic technology concept exploring how data analysis can support public-sector transparency, tender monitoring, project accountability and citizen feedback.',
    link: 'https://github.com/Mpumalanga-AI-Student-Hackathon/Group-3-GovGuard-Technologies.git',
    status: 'GitHub · Concept',
    tone: 'project-tone-4',
  },
]

const skillGroups = [
  {
    title: 'Systems & Technical',
    skills: [
      'Systems Analysis & Problem Solving',
      'Requirements Understanding',
      'Database Management',
      'Application Development',
      'Software Testing & Troubleshooting',
      'Basic Networking Fundamentals',
    ],
  },
  {
    title: 'Technologies & Tools',
    skills: [
      'HTML & CSS',
      'JavaScript',
      'React & Next.js',
      'Python',
      'Java & C++',
      'SQL & NoSQL',
      'Git & GitHub',
      'Microsoft 365',
      'Windows Operating Systems',
    ],
  },
  {
    title: 'Professional Competencies',
    skills: [
      'Analytical Thinking',
      'Technical Documentation',
      'Communication & Teamwork',
      'Problem Identification',
      'Continuous Learning',
    ],
  },
]


export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bgIndex, setBgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [])

  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }
  return <main className="portfolio-shell">
    <header className="portfolio-nav"><button className="wordmark" onClick={() => go('home')}><span>SG</span></button><nav className="nav-links" aria-label="Primary navigation">{['about', 'projects', 'education', 'skills', 'contact'].map((item) => <button key={item} onClick={() => go(item)}>{item}</button>)}</nav><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>{menuOpen && <nav className="mobile-links" aria-label="Mobile navigation">{['about', 'projects', 'education', 'skills', 'contact'].map((item) => <button key={item} onClick={() => go(item)}>{item}<ArrowUpRight /></button>)}</nav>}</header>

    <section id="home" className="hero">
      <div className="hero-backgrounds">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className="hero-bg-layer"
            style={{
              backgroundImage: `linear-gradient(rgba(17,19,26,0.35), rgba(17,19,26,0.65)), url('${src}')`,
              opacity: i === bgIndex ? 1 : 0
            }}
          />
        ))}
      </div>
      <div className="hero-text"><p className="eyebrow"><span className="pulse" /> Systems Analysis · Application Development · ICT Solutions</p><h1>Sibongikhosi<br /><i>Gama.</i></h1><p className="hero-role">Systems Analysis | Problem Solving | Application Development</p><p className="hero-description">I enjoy understanding complex problems, analysing systems and developing practical technology solutions.</p><button className="round-link" onClick={() => go('projects')} aria-label="Explore projects"><ArrowDown /></button></div><div className="hero-index"><br /><span>PORTFOLIO</span></div>
    </section>

    <section id="about" className="section about"><div className="section-label"><span>About</span><span>Systems thinker · Problem solver · Learner</span></div><div className="about-grid"><div><p className="section-kicker">ICT & Systems Professional</p><h2>I solve with<br /><i>understanding and purpose.</i></h2></div><div className="about-copy"><p className="lead">I work across systems analysis, application development and IT problem-solving, with a focus on understanding needs and building practical technology solutions.</p><p>I enjoy understanding how existing systems work, identifying challenges and exploring practical ways to improve processes through technology.</p><p>Through academic and independent projects, I have gained experience analysing requirements, working with databases, developing applications and translating ideas into functional solutions.</p><div className="about-facts"><span>Problem identification</span><span>Systems analysis</span><span>Application support</span><span>Always learning</span></div></div></div></section>

    <section id="projects" className="section projects">
      <div className="section-label"><span>Selected Projects</span><span>Live · Prototype · Concept</span></div>
      <div className="projects-heading">
        <h2>Technology with<br /><i>real purpose.</i></h2>
        <p>A collection of technology projects demonstrating my approach to problem-solving, system development, database management and the practical application of ICT concepts.</p>
      </div>
      <div className="project-marquee-wrap">
        <div className="project-marquee">
          {[...projects, ...projects].map((project, index) => (
            <a
              className={`project-card-new ${project.tone}`}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              key={`${project.title}-${index}`}
            >
              <div className="project-card-img">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-no-img">
                    <span className="project-no-img-label">Coming Soon</span>
                  </div>
                )}
                <div className="project-card-badge">
                  {project.status}
                </div>
              </div>
              <div className="project-card-info">
                <div>
                  <h3>{project.title}</h3>
                  <p className="project-cat">{project.category} · {project.year}</p>
                </div>
                <p className="project-desc">{project.copy}</p>
                <span className="project-cta">View project <ArrowUpRight size={13} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section id="education" className="section education"><div className="section-label"><span>Education</span><span>My learning path</span></div><div className="education-grid"><h2>My Academic<br /><i>journey.</i></h2><div className="timeline"><div><span>2023 — 2025</span><h3>Diploma in ICT in Application Development</h3><p>Developed foundational knowledge in application development, systems analysis, database management, software engineering and user-focused problem-solving.</p></div><div><span>2026 — Present</span><h3>Advanced Diploma in ICT in Application Development</h3><p>Further developing knowledge in advanced application development, NoSQL databases, cybersecurity, DevOps and software engineering practices.</p></div><div><span>Always</span><h3>Independent Learning</h3><p>Beyond formal education, I continuously explore technology through independent projects and practical problem-solving. I analyse challenges, translate ideas into logical solutions and identify opportunities to improve existing systems. I also value sharing knowledge and helping others improve their solutions.</p></div></div></div></section>

    <section id="skills" className="section skills-section">
      <div className="section-label"><span>Skills</span><span>Tools in my kit</span></div>
      <div className="skills-layout">
        <h2>What I<br /><i>work with.</i></h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="contact" className="contact"><div className="section-label"><span>Contact</span><span>Open to opportunities and collaboration</span></div><div className="contact-body"><h2>Let&apos;s work towards<br /><i>better solutions.</i></h2><a className="contact-circle" href="mailto:sibonginkosigama646@gmail.com">Say hello <ArrowUpRight /></a></div><div className="contact-bottom"><a href="mailto:sibonginkosigama646@gmail.com"><Mail />sibonginkosigama646@gmail.com</a><span>Mpumalanga, South Africa</span></div></section>

    <footer className="footer"><span>© 2026 SG / Portfolio</span><div><a href="https://github.com/Gama646" target="_blank" rel="noreferrer"><Code2 /> GitHub</a><a href="https://www.linkedin.com/in/gama646" target="_blank" rel="noreferrer"><Code2 /> LinkedIn</a></div><button onClick={() => go('home')}>Back to top ↑</button></footer>
    <SpeedInsights />
  </main>
}
