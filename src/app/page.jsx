import Navbar from "@/components/Navbar";
import Home from "@/components/home/Home";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import Experience from "@/components/experience/Experience";

const Page = () => {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="space-y-24 lg:space-y-36">
        <Home />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Page;
