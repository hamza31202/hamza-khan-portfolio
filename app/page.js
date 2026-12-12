import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import HeroFx from "@/components/HeroFx";
import {
  profile,
  services,
  experience,
  skillGroups,
  projects,
  stats,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" id="top" aria-labelledby="hero-heading">
        <HeroFx />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Open to freelance &amp; full-time opportunities
            </p>
            <h1 id="hero-heading">
              Muhammad Hamza Khan
              <span className="hero-role">
                Full-Stack Developer <span className="accent">(Frontend-Focused)</span>
              </span>
            </h1>
            <p className="hero-stack">React.js · Next.js · WordPress</p>
            <p className="lead">
              I build fast, responsive and search-friendly websites and web
              applications. With <strong>50+ web projects</strong> delivered
              across real estate, SaaS and e-commerce, I focus on clean user
              interfaces, strong performance and practical business results.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View my work
              </a>
              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
            </div>
            <ul className="hero-links" aria-label="Profiles">
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>Email</a>
              </li>
            </ul>
          </div>
          <figure className="hero-photo parallax-photo">
            <Image
              src="/images/hero.jpg"
              alt="Portrait of Muhammad Hamza Khan"
              width={1200}
              height={800}
              priority
              sizes="(max-width: 900px) 100vw, 520px"
            />
            <figcaption>
              Frontend-focused full-stack development — React, Next.js,
              WordPress, APIs.
            </figcaption>
          </figure>
        </div>
        <div className="container">
          <dl className="stats-bar">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <dt className="stat-value">{stat.value}</dt>
                <dd className="stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span className="marquee-group" key={copy}>
                {["React.js", "Next.js", "WordPress", "JavaScript", "Node.js", "REST APIs", "Headless CMS", "Technical SEO", "Core Web Vitals", "E-commerce", "SaaS", "Real Estate"].map((item) => (
                  <span className="marquee-item" key={item}>{item}<span className="marquee-dot">✦</span></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About / What I do ---------- */}
      <section className="section" id="about" aria-labelledby="about-heading">
        <div className="container">
          <p className="eyebrow">About</p>
          <h2 id="about-heading">What I do</h2>
          <p className="section-lead">
            I am primarily a frontend developer who also works across the
            stack. My day-to-day work is building and improving production
            websites: modern React and Next.js interfaces, WordPress builds,
            API and headless CMS integrations, and the performance and
            technical SEO work that makes sites fast and findable.
          </p>
          <div className="card-grid">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 90}>
                <article className="service-card">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section
        className="section section-alt"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <div className="container">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-heading">Where I have worked</h2>
          <div className="experience-list">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 110}>
              <article className="experience-card">
                <div className="experience-head">
                  <h3>{job.role}</h3>
                  <p className="experience-company">{job.company}</p>
                </div>
                <p>{job.summary}</p>
                <ul className="check-list">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="section" id="skills" aria-labelledby="skills-heading">
        <div className="container">
          <p className="eyebrow">Skills</p>
          <h2 id="skills-heading">Tech stack</h2>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={(i % 4) * 80}>
              <div className="skill-group">
                <h3>{group.title}</h3>
                <ul className="chip-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section
        className="section section-alt"
        id="projects"
        aria-labelledby="projects-heading"
      >
        <div className="container">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-heading">Selected work</h2>
          <p className="section-lead">
            Live projects and production websites. The featured Next.js
            applications include public source code — feel free to explore
            both the live demos and the code behind them.
          </p>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <Reveal key={project.name} delay={(i % 3) * 100} className="reveal-card">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="section" id="contact" aria-labelledby="contact-heading">
        <div className="container narrow center">
          <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">Let&apos;s build something fast and useful</h2>
          <p className="lead">
            I am open to freelance projects and full-time developer
            opportunities, remote and on-site. The fastest way to reach me is
            by email or LinkedIn.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-primary"
              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                "Project / role enquiry for Muhammad Hamza Khan"
              )}`}
            >
              Email me
            </a>
            <a
              className="btn btn-ghost"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
            <a
              className="btn btn-ghost"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub ↗
            </a>
          </div>
          <p className="contact-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
