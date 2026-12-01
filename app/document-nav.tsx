import type { ReactNode } from "react"

const destinations = [
  { href: "/career", label: "경력기술서" },
  { href: "/masters", label: "석사 전공소개서" },
  { href: "/portfolio", label: "포트폴리오" },
] as const

type DocumentNavProps = {
  active?: (typeof destinations)[number]["href"]
  actions?: ReactNode
  withinPortfolio?: boolean
}

export function DocumentNav({ active, actions, withinPortfolio }: DocumentNavProps) {
  const links = destinations.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      id={href === "/portfolio" ? "portfolio" : undefined}
      aria-current={active === href ? (withinPortfolio ? "location" : "page") : undefined}
    >
      {label}
    </a>
  ))

  return (
    <nav className="document-nav" aria-label="이력서 메뉴">
      {actions ? <div className="document-tabs">{links}</div> : links}
      {actions && <div className="document-actions">{actions}</div>}
    </nav>
  )
}
