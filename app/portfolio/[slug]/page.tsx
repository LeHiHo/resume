import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projects, type Project } from "@/data/projects"
import { DocumentNav } from "../../document-nav"

type ProjectPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params
  const project = projects.find(entry => entry.slug === slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params)
  return { title: `${project.title} - 장호진 포트폴리오`, description: project.description }
}

function ProjectOverview({ project }: { project: Project }) {
  return (
    <header className="page-heading">
      <a className="back-link" href="/portfolio">← 포트폴리오 목록</a>
      <h1>{project.title}</h1>
      <p>{project.introduction}</p>
      <ul className="project-keywords" role="list" aria-label="핵심 키워드">
        {project.keywords.map(keyword => <li key={keyword}>{keyword}</li>)}
      </ul>
      {project.serviceUrl && <a className="service-link" href={project.serviceUrl}>서비스 열기</a>}
    </header>
  )
}

function ProjectImplementation({ project }: { project: Project }) {
  return (
    <section>
      <h2 className="section-heading">구현 방식</h2>
      <ol className="implementation-steps" role="list">
        {project.implementation.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="project-stack"><strong>주요 기술</strong>{" "}{project.stack.join(" · ")}</p>
    </section>
  )
}

function ProjectFeatures({ project }: { project: Project }) {
  return (
    <section aria-labelledby="features-title">
      <h2 id="features-title" className="section-heading">주요 기능</h2>
      {project.galleryNote && <p className="gallery-note">{project.galleryNote}</p>}
      <div className="feature-grid">
        {project.features.map(({ title, text, image, linkLabel }, index) => (
          <figure key={image.src}>
            <a href={image.src} aria-label={linkLabel}>
              <img src={image.src} width={image.width} height={image.height} alt={image.alt}
                loading={index >= 2 ? "lazy" : undefined} />
            </a>
            <figcaption>
              <h3>{title}</h3>
              <p>{text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params)

  return (
    <div className="page">
      <DocumentNav active="/portfolio" withinPortfolio />
      <main>
        <ProjectOverview project={project} />
        <ProjectImplementation project={project} />
        <ProjectFeatures project={project} />
      </main>
    </div>
  )
}
