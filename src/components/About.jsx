import { User } from "lucide-react";

export default function About() {
  return (
    <section>
      <h2><User size={24} style={{color:"#facc15"}} /> About Me</h2>
      <p style={{textAlign:"center", maxWidth:"700px", margin:"0 auto"}}>
       "I’m a passionate web developer who enjoys building modern, user-friendly, and scalable applications. I love turning ideas into clean, functional solutions that make an impact. With a strong focus on performance and design, I aim to create experiences that are both efficient and engaging."
      </p>
    </section>
  );
}
