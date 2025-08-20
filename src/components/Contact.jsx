import { Mail, Linkedin, Github } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

export default function Contact() {
  return (
    <section id="contact">
      <h2><Mail size={24} style={{color:"#facc15"}} /> Contact Me</h2>
      <p style={{textAlign:"center"}}>I'm always open to opportunities. Reach out!</p>
      <div className="contact-links" style={{textAlign:"center", marginTop:"1rem"}}>
        <a href={`mailto:${personalInfo.contact.email}`}><Mail /></a>
        <a href={personalInfo.contact.linkedin} target="_blank" rel="noreferrer"><Linkedin /></a>
        <a href={personalInfo.contact.github} target="_blank" rel="noreferrer"><Github /></a>
      </div>
    </section>
  );
}
