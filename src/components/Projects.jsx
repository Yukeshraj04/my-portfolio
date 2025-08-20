import { Briefcase } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

export default function Projects() {
  return (
    <section id="projects">
      <h2><Briefcase size={24} style={{color:"#facc15"}} /> Projects</h2>
      <div className="projects-grid">
        {personalInfo.projects.map((project) => (
          <a key={project.title} href={project.link} target="_blank" rel="noreferrer" className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
