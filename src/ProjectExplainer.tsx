import { Footer } from './Contact'
import { person } from './content'
import { getExplainer } from './data/explainers'
import { ExternalLink, Shot } from './ui'

export function ProjectExplainer({ slug }: { slug: string }) {
  const project = getExplainer(slug)

  return (
    <>
      <a className="skip-link" href="#project-title">Skip to content</a>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="wordmark" href="/#work">
            <span className="wordmark-mark" aria-hidden="true">CS</span>
            <span className="wordmark-name">{person.name}</span>
          </a>
        </div>
      </header>
      <main className="wrap explainer">
        <a className="text-link" href="/#work">← Selected work</a>
        <h1 id="project-title" tabIndex={-1}>{project?.title ?? 'Project not found'}</h1>
        {project && (
          <>
            <p className="explainer-purpose">{project.purpose}</p>
            <section>
              <h2>How it works</h2>
              <ol className="explainer-flow" aria-label="System architecture">
                {project.architecture.map(({ name, detail }) => (
                  <li key={name}><strong>{name}</strong><p>{detail}</p></li>
                ))}
              </ol>
              <dl className="explainer-tools">
                {project.tools.map(({ name, reason }) => (
                  <div key={name}><dt>{name}</dt><dd>{reason}</dd></div>
                ))}
              </dl>
            </section>
            <section>
              <h2>Features</h2>
              {project.features.map(({ title, text, image, video }) => (
                <div className="explainer-feature" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {image && <Shot src={image.src} alt={image.alt} />}
                  {video && (
                    <video controls playsInline preload="none" src={video.src} poster={video.poster}
                      width={video.width} height={video.height}>
                      {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" />}
                    </video>
                  )}
                </div>
              ))}
            </section>
            <section>
              <h2>How to use it</h2>
              <ol>{project.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              {project.liveUrl && <ExternalLink href={project.liveUrl}>Open {project.title}</ExternalLink>}
            </section>
            <section>
              <h2>Roadmap</h2>
              <ul>{project.roadmap.map((item) => <li key={item}>{item}</li>)}</ul>
              {project.sourceUrl && <ExternalLink href={project.sourceUrl}>Project repository</ExternalLink>}
            </section>
          </>
        )}
      </main>
      <Footer backTo="#project-title" />
    </>
  )
}