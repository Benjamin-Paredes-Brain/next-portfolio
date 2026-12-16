import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-separation">
      <h2 className="text-stroke title">ABOUT</h2>
      <div className="grid items-center gap-8 lg:grid-cols-[3fr_1fr]">
        <div className="space-y-4 text-customColor4 md:text-lg">
          <p>
            I work with clients to understand how they operate and where software can help. I turn those needs into requirements, design the data model and build the application.
          </p>
          <p>
            My work includes management systems for clinics and live events, as well as public websites with tools for managing listings and catalogs. I deliver in small increments and validate each change against the requirements.
          </p>
          <p>
            I&apos;m studying Artificial Intelligence and Robotics at Universidad Empresarial Siglo 21. My English level is B1 (intermediate).
          </p>
        </div>
        <Image
          width={256}
          height={256}
          className="shadow-img mx-auto h-auto max-w-full"
          src="/img/web/avatar.webp"
          alt="Portrait of Benjamín Paredes"
        />
      </div>
    </section>
  );
}
