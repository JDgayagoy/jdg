import Hero from "./components/Hero";
import Aboutme from "./components/Aboutme";
import Socials from "./components/Socials";
import Career from "./components/Career";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Certification from "./components/Certification";
import Github from "./components/Github";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex-1 font-sans transition-colors duration-300">
      <Navbar />
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col">
        <Hero />
        <Project />
        <Career />
        <Skills />
        <Aboutme />
        <Certification />
        <Github />
        <Socials />
      </main>
      <Footer />
    </div>
  );
}
