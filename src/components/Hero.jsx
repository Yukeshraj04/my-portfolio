import { ChevronDown } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

export default function Hero() {
  return (
    <section className="hero">
      <img src="https://img.freepik.com/premium-vector/vector-illustration-man-cartoon-character_1234575-314.jpg?semt=ais_hybrid" alt="Jane Doe" />
      <h1>Hi, I'm <span style={{color:"#facc15"}}>{personalInfo.name}</span></h1>
      <p>{personalInfo.title}</p>
      <p>{personalInfo.bio}</p>
      <div>
        <a href="#contact" className="btn btn-primary">Get in Touch</a>
        <a href="#projects" className="btn btn-outline">
          View My Work <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
}
