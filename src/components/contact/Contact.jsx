import { lazy, Suspense } from "react";
import { ContactForm } from "./ContactForm";

const LazyUFOCanvas = lazy(() => import("@/components/models/UFO"));

const Contact = () => {
  return (
    <section id="contact" className="section-separation">
      <h2 className="text-stroke title">CONTACT</h2>
      <div
        className="flex flex-col items-center lg:grid lg:gap-8"
        style={{ gridTemplateColumns: "1fr 1fr" }}
      >
        <div className="w-full space-y-5 text-customColor4">
          <ContactForm />
          <a
            href="https://www.linkedin.com/in/benjamin-martin-paredes-brain/"
            className="inline-block font-bold underline underline-offset-4"
          >
            Connect on LinkedIn
          </a>
        </div>
        <Suspense fallback={null}>
          <div aria-hidden="true" className="relative z-0 mt-8 flex h-64 w-full items-center justify-center">
            <LazyUFOCanvas />
          </div>
        </Suspense>
      </div>
    </section>
  );
};

export default Contact;
