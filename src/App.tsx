import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsTicker from "./components/SkillsTicker";
import About from "./components/About";
import Certification from './components/Certification'
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-body antialiased">
      <Navbar />
      <main>
        <Hero />
        <SkillsTicker />
        <About />
        <Certification />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
