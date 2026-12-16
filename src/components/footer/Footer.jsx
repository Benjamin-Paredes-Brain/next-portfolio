import { CiLinkedin } from "react-icons/ci";
import { BiLogoGithub } from "react-icons/bi";
import { Suspense, lazy } from "react";

const ArrowButtonUp = lazy(
  () => import("@/components/footer/ArrowButtonUp.jsx"),
);

const Footer = () => {
  return (
    <footer className="section-separation text-customColor2 mt-12 flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:mt-20 lg:text-xl">
      <p className="text-center lg:text-left">© 2026 Benjamín Martín Paredes Brain.</p>
      <div className="flex items-center justify-center gap-4 text-3xl">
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
        <Suspense fallback={null}>
          <ArrowButtonUp />
        </Suspense>
      </div>
    </footer>
  );
};

export default Footer;
