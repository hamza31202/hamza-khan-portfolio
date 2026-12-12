"use client";

import { useRef } from "react";

/**
 * Project card with a 3D tilt + glare effect on fine-pointer devices.
 * Disabled on touch devices and under prefers-reduced-motion.
 */
export default function ProjectCard({ project }) {
  const ref = useRef(null);
  const initial = project.name.charAt(0);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 8;
    el.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    el.classList.add("is-tilting");
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("is-tilting");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`project-card tilt-card${project.featured ? " is-featured" : ""}`}
    >
      <div
        className="project-visual"
        style={{ "--hue": project.hue }}
        aria-hidden="true"
      >
        <span className="project-initial">{initial}</span>
        <svg
          className="project-pattern"
          viewBox="0 0 320 140"
          preserveAspectRatio="none"
          focusable="false"
        >
          <circle cx="272" cy="18" r="64" fill="rgba(255,255,255,0.14)" />
          <circle cx="306" cy="96" r="40" fill="rgba(255,255,255,0.10)" />
          <path
            d="M0 112 C 70 78, 130 128, 200 96 S 300 70, 320 84 L320 140 L0 140 Z"
            fill="rgba(0,0,0,0.16)"
          />
        </svg>
        {project.featured ? <span className="project-badge">Featured</span> : null}
      </div>
      <div className="project-body">
        <p className="project-kind">{project.kind}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label={`${project.name} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          <a
            className="btn btn-small btn-primary"
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`View live site: ${project.name} (opens in a new tab)`}
          >
            Live site ↗
          </a>
          {project.code ? (
            <a
              className="btn btn-small btn-ghost"
              href={project.code}
              target="_blank"
              rel="noreferrer"
              aria-label={`View source code: ${project.name} on GitHub (opens in a new tab)`}
            >
              Source code
            </a>
          ) : null}
        </div>
      </div>
      <span className="card-glare" aria-hidden="true" />
    </article>
  );
}
