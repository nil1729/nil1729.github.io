import { ThemeToggle } from "./theme-toggle"

export default function Navigation() {
  return (
    <nav className="ll-nav" data-scrolled="false" aria-label="Primary">
      <div className="ll-nav-inner" style={{ justifyContent: "flex-end" }}>
        <ThemeToggle />
      </div>
    </nav>
  )
}
