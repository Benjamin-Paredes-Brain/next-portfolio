import Image from "next/image";
import BackgroundGradient from "./BackgroundGradient";

const projects = [
  {
    title: "Inmobiliaria Milanesio",
    type: "Client project",
    description:
      "Public property listings with search filters and a contact form, plus a dashboard to manage listings.",
    thumbnail: "/img/projects/InmobiliariaMilanesio.webp",
    url: "https://milanesioinmobiliaria.com.ar/",
    action: "Visit the Inmobiliaria Milanesio website",
  },
  {
    title: "Más que Muebles",
    type: "Client project",
    description:
      "Product catalog with WhatsApp inquiries. I built the React frontend and Firebase backend in a three-person team.",
    thumbnail: "/img/projects/mqm.webp",
    url: "https://masquemuebles.com.ar/",
    action: "Visit the Más que Muebles website",
  },
  {
    title: "CitaClick",
    type: "Personal project",
    description: "A full-stack prototype for managing appointments.",
    thumbnail: "/img/projects/CitaClick.webp",
    url: "https://www.youtube.com/watch?v=cN0IDI12Sz0",
    action: "Watch the CitaClick demo",
  },
];

export default function ProjectsCard() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <BackgroundGradient
          key={project.title}
          animate={false}
          containerClassName="w-full min-w-0"
          className="h-full rounded-[22px] bg-customColor1 text-customColor5"
        >
          <article className="flex h-full flex-col gap-3 p-5">
            <Image
              width={600}
              height={300}
              className="aspect-[2/1] w-full rounded-lg bg-black/20 object-contain"
              src={project.thumbnail}
              alt=""
            />
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p className="text-sm text-customColor3">{project.type}</p>
            <p className="text-customColor3">{project.description}</p>
            <a href={project.url} className="mt-auto pt-2 text-customColor5 underline underline-offset-4">
              {project.action}
            </a>
          </article>
        </BackgroundGradient>
      ))}
    </div>
  );
}
