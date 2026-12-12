import { profile } from "@/lib/data";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${profile.name} — back to top`}>
          <span className="brand-mark" aria-hidden="true">
            HK
          </span>
          <span className="brand-text">
            Muhammad Hamza Khan
            <small>Full-Stack Developer</small>
          </span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-small btn-primary header-cta" href="#contact">
          Get in touch
        </a>
      </div>
    </header>
  );
}
