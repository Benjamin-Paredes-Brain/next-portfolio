import { lazy, Suspense } from "react";
import { CiLinkedin } from "react-icons/ci";
import { BiLogoGithub } from "react-icons/bi";

const StarsCanvas = lazy(() => import("@/components/models/Stars.jsx"));

const Home = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center px-4 py-12"
    >
      <h1 className="text-stroke text-3xl uppercase text-balance text-center xl:text-4xl">
        Benjamín Martín Paredes Brain
      </h1>
      <p className="mt-3 text-balance text-center text-lg font-semibold text-customColor5 xl:text-xl">
        Full Stack Developer · Córdoba, Argentina
      </p>
      <p className="mt-4 max-w-xl text-balance text-center text-customColor3">
        I build web applications that help businesses manage day-to-day operations, from internal tools to customer-facing websites.
      </p>

      <div className="flex items-center justify-center gap-10 text-customColor2 z-30 text-5xl my-2 lg:my-4">
        <a
          href="https://www.linkedin.com/in/benjamin-martin-paredes-brain/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <CiLinkedin />
        </a>
        <a
          href="https://github.com/Benjamin-Paredes-Brain"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <BiLogoGithub />
        </a>
      </div>
      <Suspense fallback={null}>
        <StarsCanvas />
      </Suspense>
    </section>
  );
};
export default Home;
