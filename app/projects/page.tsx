import type { Metadata } from "next";
import { projects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  const groups = [
    { id: "backend", title: "Backend projects", items: projects.filter(p => p.platform) },
    { id: "ios", title: "iOS applications", items: projects.filter(p => !p.platform) },
  ];
  return (
    <main id="main">
      <section className="page-intro">
        <p className="eyebrow">THE PORTFOLIO / 01—{String(projects.length).padStart(2, "0")}</p>
        <h1>A few things<br/>I’ve <span>helped build.</span></h1>
        <p>My current work on document search and shared finances, alongside the iOS applications that shaped my engineering experience.</p>
      </section>
      {groups.map(({id, title, items}) => (
        <section key={id} id={id} className="section project-list">
          <div className="section-heading"><h2>{title}</h2></div>
          <div className="project-grid">
            {items.map(p => <ProjectCard key={p.name} project={p}/>)}
          </div>
        </section>
      ))}
    </main>
  );
}
