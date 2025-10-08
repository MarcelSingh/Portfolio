//src/components/app/page.tsx



import { About } from "@/components/aboout/About";
import Contact from "@/components/contact/Contact";
import { HomePage } from "@/components/home/Page";
import Nav from "@/components/Nav/Nav";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";


export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Nav/>
      <HomePage/>
      <About/>
      <Projects/>
      <Skills/>
      <Contact/>
    </div>
  );
}
