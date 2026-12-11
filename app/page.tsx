import Contact from "@/components/contact"
import { siteConfig } from "@/lib/config"

const links = [
  { href: siteConfig.github, label: "GitHub" },
  { href: siteConfig.linkedin, label: "LinkedIn" },
]

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-main">
          <h1 id="hero-title">Nilanjan Deb</h1>
          <p className="lead">Data engineer building scalable data platforms and AI-driven systems.</p>
          <div className="hero-actions">
            <a className="button" href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </div>
        <div className="hero-rule">
          <div className="container hero-foot">
            <ul className="links">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </section>

      <section id="contact" className="container contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p className="lead">Send a message and I&apos;ll reply by email.</p>
        </div>
        <Contact />
      </section>
    </main>
  )
}
