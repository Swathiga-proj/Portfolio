import type { Project } from "@/lib/content";
export default function ProjectCard({project:p, compact=false}:{project:Project;compact?:boolean}) {
 return <article className={`project-card ${compact ? "compact" : ""}`}><div className={`project-art ${p.color}`}>{p.logo ? <div className="project-brand"><img src={p.image} alt={`${p.name} logo`} width="96" height="96"/><span>{p.name}</span></div> : p.image ? <img src={p.image} alt={`${p.name} application screens from Swathiga’s portfolio`} loading="lazy"/> : <div className="project-letter" aria-hidden="true">{p.name.split(/[ -]/).map(s=>s[0]).slice(0,2).join("")}<span>{p.category}</span></div>}<span className="project-number">{p.number} / {p.platform ?? "iOS"}</span></div><div className="project-info"><p className="eyebrow">{p.category}</p><h3>{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}<span aria-hidden="true">↗</span></a> : p.name}</h3><ul className="highlights">{p.highlights.map(point => <li key={point}>{point}</li>)}</ul><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.demo && <details className="project-demo">
  <summary>Watch {p.name} demo · 32 sec</summary>
  <video controls playsInline preload="none" aria-label={p.name + " sample walkthrough"} src={p.demo} />
  <p>Sample data · On-screen instructions with music</p>
</details>}{!p.url && <p className="unlisted">Unlisted App Store distribution</p>}</div></article>;
}
