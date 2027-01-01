<<<<<<< HEAD
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download, ExternalLink, Award, GraduationCap, Briefcase, Trophy, Code2, Sparkles, X } from "lucide-react";

import {
  profile, about, skills, projects, education,
  certifications, achievements, experience, contact,
} from "../data/portfolio.js";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <motion.div {...reveal}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <motion.div className="hero-text" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="hero-titles">{profile.titles.join(" | ")}</p>
          <p className="tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <a href={profile.resume} download className="btn btn-primary"><Download size={18} /> Download Resume</a>
            <a href="#contact" className="btn btn-outline"><Mail size={18} /> Contact Me</a>
          </div>
        </motion.div>

        <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="photo-ring">
            <img src={profile.photo} alt="Maryam Afifa Hussain" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <div className="about-grid">
        <motion.div {...reveal} className="card">
          {about.paragraphs.map((p) => <p key={p} className="body-text">{p}</p>)}
        </motion.div>
        <motion.div {...reveal} className="card">
          <h3>Interests</h3>
          <div className="chips">
            {about.interests.map((i) => <span key={i} className="chip">{i}</span>)}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills">
      <motion.div {...reveal} className="card">
        <h3><Code2 size={18} /> Technical Skills</h3>
        <div className="chips">
          {skills.technical.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
      </motion.div>
      <motion.div {...reveal} className="card">
        <h3><Sparkles size={18} /> Soft Skills</h3>
        <div className="chips">
          {skills.soft.map((s) => <span key={s} className="chip chip--gold">{s}</span>)}
        </div>
      </motion.div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="What I have built" title="Projects">
      <div className="project-grid">
        {projects.map((p, i) => (
          <motion.article key={p.title} className="card project-card" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <p className="eyebrow">{p.subtitle}</p>
            <h3>{p.title}</h3>
            <p className="body-text">{p.description}</p>
            <ul className="highlights">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="chips">
              {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <div className="btn-row">
              <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm"><Github size={16} /> GitHub</a>
              {p.live && p.live !== "#" && (
                <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"><ExternalLink size={16} /> Live Demo</a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="My academic journey" title="Education">
      <div className="timeline">
        {education.map((e, i) => (
          <motion.div key={e.degree} className="timeline-item" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <GraduationCap size={20} className="timeline-icon" />
            <h3>{e.degree}</h3>
            <p className="body-text">{e.institution}</p>
            <p className="accent-text">{e.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  const [active, setActive] = useState(null);

  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <div className="cert-grid">
        {certifications.map((c, i) => (
          <motion.div
            key={c.title}
            className="card cert-card"
            {...reveal}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            onClick={() => c.image && setActive(c)}
            style={{ cursor: c.image ? "pointer" : "default" }}
          >
            {c.image ? (
              <img src={c.image} alt={c.title} className="cert-thumb" loading="lazy" />
            ) : (
              <Award size={28} className="cert-icon" />
            )}
            <span className="chip chip--small">{c.category}</span>
            <h3>{c.title}</h3>
            <p className="body-text">{c.issuer}</p>
            {c.date && <p className="muted">{c.date}</p>}
            {c.verifyCode && <p className="muted mono">Verification: {c.verifyCode}</p>}
            {c.image && <p className="muted">Click to view</p>}
          </motion.div>
        ))}
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">
            <X size={28} />
          </button>
          <img src={active.image} alt={active.title} className="lightbox-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements">
      <div className="cert-grid">
        {achievements.map((a, i) => (
          <motion.div key={a.title} className="card achievement-card" {...reveal} transition={{ duration: 0.5, delay: i * 0.1 }}>
            <Trophy size={28} className="gold-icon" />
            <h3>{a.title}</h3>
            <p className="body-text">{a.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Practical exposure" title="Experience">
      <div className="timeline">
        {experience.map((e, i) => (
          <motion.div key={e.role} className="timeline-item" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <Briefcase size={20} className="timeline-icon" />
            <h3>{e.role}</h3>
            <p className="accent-text">{e.org}</p>
            <p className="muted">{e.period}</p>
            <ul className="highlights">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Resume() {
  return (
    <Section id="resume" eyebrow="Documents" title="Resume">
      <motion.div {...reveal} className="card resume-card">
        <p className="body-text">Download my full resume for a complete view of my education, skills, projects and experience.</p>
        <a href={profile.resume} download className="btn btn-primary"><Download size={18} /> Download Resume (PDF)</a>
      </motion.div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="Let us connect" title="Contact">
      <div className="contact-grid">
        <motion.a {...reveal} href={`mailto:${contact.email}`} className="card contact-card"><Mail size={22} /> {contact.email}</motion.a>
        <motion.a {...reveal} href={`tel:${contact.phone}`} className="card contact-card"><Phone size={22} /> {contact.phone}</motion.a>
        <motion.a {...reveal} href={contact.linkedin} target="_blank" rel="noreferrer" className="card contact-card"><Linkedin size={22} /> LinkedIn</motion.a>
        <motion.a {...reveal} href={contact.github} target="_blank" rel="noreferrer" className="card contact-card"><Github size={22} /> GitHub</motion.a>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Maryam Afifa Hussain. Built with React.</p>
    </footer>
  );
}
=======
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download, ExternalLink, Award, GraduationCap, Briefcase, Trophy, Code2, Sparkles, X } from "lucide-react";

import {
  profile, about, skills, projects, education,
  certifications, achievements, experience, contact,
} from "../data/portfolio.js";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <motion.div {...reveal}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <motion.div className="hero-text" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="hero-titles">{profile.titles.join(" | ")}</p>
          <p className="tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <a href={profile.resume} download className="btn btn-primary"><Download size={18} /> Download Resume</a>
            <a href="#contact" className="btn btn-outline"><Mail size={18} /> Contact Me</a>
          </div>
        </motion.div>

        <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="photo-ring">
            <img src={profile.photo} alt="Maryam Afifa Hussain" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <div className="about-grid">
        <motion.div {...reveal} className="card">
          {about.paragraphs.map((p) => <p key={p} className="body-text">{p}</p>)}
        </motion.div>
        <motion.div {...reveal} className="card">
          <h3>Interests</h3>
          <div className="chips">
            {about.interests.map((i) => <span key={i} className="chip">{i}</span>)}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills">
      <motion.div {...reveal} className="card">
        <h3><Code2 size={18} /> Technical Skills</h3>
        <div className="chips">
          {skills.technical.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
      </motion.div>
      <motion.div {...reveal} className="card">
        <h3><Sparkles size={18} /> Soft Skills</h3>
        <div className="chips">
          {skills.soft.map((s) => <span key={s} className="chip chip--gold">{s}</span>)}
        </div>
      </motion.div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="What I have built" title="Projects">
      <div className="project-grid">
        {projects.map((p, i) => (
          <motion.article key={p.title} className="card project-card" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <p className="eyebrow">{p.subtitle}</p>
            <h3>{p.title}</h3>
            <p className="body-text">{p.description}</p>
            <ul className="highlights">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="chips">
              {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <div className="btn-row">
              <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm"><Github size={16} /> GitHub</a>
              {p.live && p.live !== "#" && (
                <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"><ExternalLink size={16} /> Live Demo</a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="My academic journey" title="Education">
      <div className="timeline">
        {education.map((e, i) => (
          <motion.div key={e.degree} className="timeline-item" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <GraduationCap size={20} className="timeline-icon" />
            <h3>{e.degree}</h3>
            <p className="body-text">{e.institution}</p>
            <p className="accent-text">{e.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  const [active, setActive] = useState(null);

  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <div className="cert-grid">
        {certifications.map((c, i) => (
          <motion.div
            key={c.title}
            className="card cert-card"
            {...reveal}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            onClick={() => c.image && setActive(c)}
            style={{ cursor: c.image ? "pointer" : "default" }}
          >
            {c.image ? (
              <img src={c.image} alt={c.title} className="cert-thumb" loading="lazy" />
            ) : (
              <Award size={28} className="cert-icon" />
            )}
            <span className="chip chip--small">{c.category}</span>
            <h3>{c.title}</h3>
            <p className="body-text">{c.issuer}</p>
            {c.date && <p className="muted">{c.date}</p>}
            {c.verifyCode && <p className="muted mono">Verification: {c.verifyCode}</p>}
            {c.image && <p className="muted">Click to view</p>}
          </motion.div>
        ))}
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">
            <X size={28} />
          </button>
          <img src={active.image} alt={active.title} className="lightbox-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements">
      <div className="cert-grid">
        {achievements.map((a, i) => (
          <motion.div key={a.title} className="card achievement-card" {...reveal} transition={{ duration: 0.5, delay: i * 0.1 }}>
            <Trophy size={28} className="gold-icon" />
            <h3>{a.title}</h3>
            <p className="body-text">{a.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Practical exposure" title="Experience">
      <div className="timeline">
        {experience.map((e, i) => (
          <motion.div key={e.role} className="timeline-item" {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <Briefcase size={20} className="timeline-icon" />
            <h3>{e.role}</h3>
            <p className="accent-text">{e.org}</p>
            <p className="muted">{e.period}</p>
            <ul className="highlights">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Resume() {
  return (
    <Section id="resume" eyebrow="Documents" title="Resume">
      <motion.div {...reveal} className="card resume-card">
        <p className="body-text">Download my full resume for a complete view of my education, skills, projects and experience.</p>
        <a href={profile.resume} download className="btn btn-primary"><Download size={18} /> Download Resume (PDF)</a>
      </motion.div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="Let us connect" title="Contact">
      <div className="contact-grid">
        <motion.a {...reveal} href={`mailto:${contact.email}`} className="card contact-card"><Mail size={22} /> {contact.email}</motion.a>
        <motion.a {...reveal} href={`tel:${contact.phone}`} className="card contact-card"><Phone size={22} /> {contact.phone}</motion.a>
        <motion.a {...reveal} href={contact.linkedin} target="_blank" rel="noreferrer" className="card contact-card"><Linkedin size={22} /> LinkedIn</motion.a>
        <motion.a {...reveal} href={contact.github} target="_blank" rel="noreferrer" className="card contact-card"><Github size={22} /> GitHub</motion.a>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Maryam Afifa Hussain. Built with React.</p>
    </footer>
  );
}
>>>>>>> 537a3876df07bb33e35c5180afaa90980cbc2b8e
