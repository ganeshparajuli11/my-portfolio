import { useEffect } from 'react'
import { cases, type Case as CaseData, type Shot } from '../cases'
import { ArrowUpRight } from './Icons'
import { Screenshot } from './Screenshot'

function Figure({ shot, eager }: { shot: Shot; eager?: boolean }) {
  return (
    <figure className="case-shot">
      <Screenshot src={shot.image} alt={shot.alt} eager={eager} />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

export function Case({ data }: { data: CaseData }) {
  const next = cases[(cases.indexOf(data) + 1) % cases.length]

  useEffect(() => {
    document.title = `${data.name} — Ganesh Parajuli`
  }, [data])

  return (
    <article className="case">
      <header className="case-head">
        <div className="case-inner">
          <a className="case-back" href="/#work">
            ← All work
          </a>
          <h1 className="case-title display">{data.name}</h1>
          <div className="case-intro">
            <p className="case-summary">{data.summary}</p>
            {data.links.length > 0 && (
              <div className="case-actions">
                {data.links.map((l, i) => (
                  <a key={l.href} className={`btn ${i ? 'btn-ghost' : 'btn-dark'}`} href={l.href} target="_blank" rel="noreferrer">
                    {l.label} <ArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="case-inner case-body">
        <Figure shot={data.cover} eager />
        <dl className="case-facts">
          {data.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        {data.sections.map((s) => (
          <section key={s.title} className="case-section">
            <h2>{s.title}</h2>
            <div className="case-text">
              <p>{s.body}</p>
              {s.points && (
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
            {s.shots?.map((shot) => <Figure key={shot.image} shot={shot} />)}
          </section>
        ))}

        <a className="case-next" href={`/projects/${next.slug}`}>
          <span>Next project</span>
          <strong className="display">{next.name}</strong>
        </a>
      </div>
    </article>
  )
}
