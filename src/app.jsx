import Navbar from "./components/Navbar.jsx";
import {
  Hero, About, Skills, Projects, Education,
  Certifications, Achievements, Experience, Resume, Contact, Footer,
} from "./components/Sections.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Experience />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
