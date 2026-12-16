const caseStudies = [
  {
    id: "clinica-nahas",
    label: "How I replaced the spreadsheets",
    problem:
      "The clinic used Excel spreadsheets to track administrative and financial activity. Staff needed a shared place to maintain records and prepare reports.",
    approach:
      "I designed and built the application independently. I kept session and treatment tracking, practitioner records, income and expenses, and reporting in one internal system. The React interface serves administrative staff, while the NestJS backend uses Prisma and PostgreSQL for persistence.",
    outcome:
      "The system replaced the spreadsheets for those workflows and remains in production, used by approximately five administrative staff.",
  },
  {
    id: "tixpays",
    label: "How I connected sales and ticketing",
    problem:
      "Multiple sellers can make sales at the same time during an event. Organizers also need to issue tickets, track stock and cash, and consolidate activity for reporting.",
    approach:
      "I designed and built the platform independently. I brought sales, ticket issuance, inventory and cash management into the same platform and added exportable reports for organizers. The application uses React, Node.js, Express and MongoDB.",
    outcome:
      "The platform supported ticket issuance and concurrent sales at multiple events and remains in production.",
  },
];

const workExperiences = [
  {
    company: "Estética Dra. Marcela Montivero",
    duration: "December 2026 – Present",
    status: "In development",
    description:
      "I lead requirements, architecture and development for a modular platform covering the website, service catalog and scheduling.",
    stack: "Astro, React, NestJS, PostgreSQL",
  },
  {
    company: "Clínica Nahas",
    duration: "February – September 2026",
    status: "In production",
    description:
      "I built an internal system to replace spreadsheets and centralize the clinic’s administrative and financial workflows.",
    stack: "React, NestJS, Prisma, PostgreSQL",
    caseId: "clinica-nahas",
  },
  {
    company: "TixPays",
    duration: "March – November 2025",
    status: "In production",
    description:
      "I built a system for concurrent sales, ticket issuance, inventory and cash management at live events.",
    stack: "React, Node.js, Express, MongoDB",
    caseId: "tixpays",
  },
  {
    company: "Inmobiliaria Milanesio",
    duration: "November 2024 – March 2025",
    status: "In production",
    description:
      "I delivered a public property website and an administration dashboard with search filters, contact forms and technical SEO.",
    stack: "Next.js, React, Node.js, Express",
  },
  {
    company: "Más que Muebles",
    duration: "May – August 2024",
    description:
      "I built the React frontend and Firebase backend for a product catalog with WhatsApp inquiries, as part of a three-person team working from Figma designs.",
    stack: "React, Firebase, Sass",
  },
];

export function ExperienceTimeline() {
  return (
    <ol className="ml-2 space-y-8 border-l border-customColor7/60 md:space-y-10">
      {workExperiences.map(({ company, duration, status, description, stack, caseId }) => (
        <li key={company} className="relative space-y-2 pl-6 md:pl-9">
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-customColor7"
          />
          <h3 className="text-xl font-bold text-customColor5 md:text-2xl">{company}</h3>
          <p className="text-sm text-customColor3">
            Full Stack Developer · Independent · {duration}
          </p>
          {status && <p className="text-sm font-bold text-customColor4">{status}</p>}
          <p className="max-w-3xl text-customColor3">{description}</p>
          <p className="text-sm text-customColor3">{stack}</p>
          {caseId && <CaseStudy caseId={caseId} />}
        </li>
      ))}
    </ol>
  );
}

function CaseStudy({ caseId }) {
  const { label, problem, approach, outcome } = caseStudies.find(({ id }) => id === caseId);
  return (
    <details className="max-w-3xl rounded-lg border border-customColor7/60 bg-customColor6/20">
      <summary className="cursor-pointer px-4 py-3 font-bold text-customColor5">{label}</summary>
      <dl className="space-y-4 border-t border-customColor7/40 px-4 py-4 text-customColor3">
        <div>
          <dt className="font-bold text-customColor5">Problem</dt>
          <dd className="mt-1 leading-relaxed">{problem}</dd>
        </div>
        <div>
          <dt className="font-bold text-customColor5">My role and technical decisions</dt>
          <dd className="mt-1 leading-relaxed">{approach}</dd>
        </div>
        <div>
          <dt className="font-bold text-customColor5">Outcome</dt>
          <dd className="mt-1 leading-relaxed">{outcome}</dd>
        </div>
      </dl>
    </details>
  );
}
