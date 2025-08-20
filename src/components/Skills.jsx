import { Code } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

export default function Skills() {
  return (
    <section>
      <h2><Code size={24} style={{color:"#facc15"}} /> Skills</h2>
      <div className="skills-grid">
        {personalInfo.skills.map((skill) => (
          <div key={skill.name} className="skill-card">
            <div style={{fontSize:"2rem"}}>{skill.icon}</div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
