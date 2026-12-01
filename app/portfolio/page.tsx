import type { Metadata } from "next"
import { projects } from "@/data/projects"
import { DocumentNav } from "../document-nav"
import { ProjectCard } from "./project-card"

export const metadata: Metadata = {
  title: "포트폴리오 - 장호진",
  description: "장호진의 개발 포트폴리오",
}

export default function PortfolioPage() {
  return (
    <div className="page">
      <DocumentNav active="/portfolio" />
      <main>
        <header className="page-heading">
          <h1>포트폴리오</h1>
        </header>
        <div className="project-grid">
          {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </main>
    </div>
  )
}
