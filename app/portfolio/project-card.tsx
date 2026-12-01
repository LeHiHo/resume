import type { Project } from "@/data/projects"

export function ProjectCard({ project }: { project: Project }) {
  const heading = `${project.slug}-title`

  return (
    <a className="project-link" href={`/portfolio/${project.slug}`} aria-labelledby={heading}>
      <article className="project-card">
        <img src={project.cover.src} width={project.cover.width} height={project.cover.height} alt="" />
        <h2 id={heading}>{project.title}</h2>
        <p>{project.summary}</p>
        <span className="project-card-action" aria-hidden="true">상세 보기 →</span>
      </article>
    </a>
  )
}
