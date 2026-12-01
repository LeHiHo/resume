import type { ReactNode } from "react"

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="/portfolio.css" precedence="default" />
      {children}
    </>
  )
}
