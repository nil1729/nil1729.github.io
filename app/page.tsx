import Contact from "@/components/contact"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { siteConfig } from "@/lib/config"

const links = [
  { href: siteConfig.github, label: "GitHub", Icon: GithubIcon },
  { href: siteConfig.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
]

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-main">
          <h1 id="hero-title">nilanjan</h1>
          <p className="lead">data engineer building scalable data platforms and ai-driven systems.</p>
        </div>
        <div className="hero-rule">
          <div className="container hero-foot">
            <ul className="links">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a className="icon-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon />
                  </a>
                </li>
              ))}
              <li>
                <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                  resume
                </a>
              </li>
            </ul>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
      </section>

      <section id="contact" className="container contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">get in touch</h2>
          <p className="lead">send a message and i&rsquo;ll reply by email.</p>
        </div>
        <Contact />
      </section>
    </main>
  )
}
