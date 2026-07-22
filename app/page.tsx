const projects = [
  {
    label: "88RISING",
    title: "Buzz Album Campaign",
    role: "Day-To-Day Artist Manager",
    services: [
      "Social Strategy, Content Creation,",
      "Campaign Ideation, Project Management",
    ],
  },
  {
    label: "AMAZON RING",
    title: "Product Experience Design",
    role: "Graphic Designer",
    services: [
      "Typesetting, Multi-Language Localization,",
      "Technical Illustration",
    ],
  },
  {
    label: "ASIANBOSSGIRL",
    title: "Digital Brand Design Refresh",
    role: "Social Media Manager, Graphic Designer",
    services: [
      "Social Strategy, Brand Design,",
      "Email Marketing, Copywriting",
    ],
  },
  {
    label: "LOCKET STUDIO",
    title: "Layover Events",
    role: "Brand Designer",
    services: [
      "Social Media Design, Email Marketing,",
      "Event Collateral",
    ],
  },
  {
    label: "COSORI",
    title: "TurboBlaze™ Launch Campaign",
    role: "Digital Designer",
    services: [
      "Creative Concepting, Email Marketing,",
      "Image Retouching, Social Media Design",
    ],
  },
  {
    label: "ASIANBOSSGIRL",
    title: "Digital Campaigns — Merch & Community",
    role: "Graphic Designer",
    services: [
      "Merchandise Design, Digital Design,",
      "Campaign Ideation",
    ],
  },
  {
    label: "COSORI",
    title: "Packaging & Production Design",
    role: "Graphic Designer",
    services: [
      "Typesetting, Technical Illustration,",
      "Multi-Language Localization",
    ],
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <section className="mt-28">
      <div className="font-mono text-sm tracking-wider text-zinc-500">
        {project.label}
      </div>
      <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        {project.title}
      </h2>

      <div className="mt-8 flex flex-col gap-8 text-left font-mono text-sm italic text-zinc-600 md:flex-row md:gap-16">
        <div className="md:w-72 md:shrink-0">
          <div>Role;</div>
          <div>{project.role}</div>
        </div>
        <div>
          <div>Services;</div>
          {project.services.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>

      {/* Image row */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="aspect-[4/3] rounded-2xl bg-zinc-800" />
        <div className="aspect-[3/4] rounded-2xl bg-zinc-300 md:-mt-2" />
        <div className="aspect-[4/3] rounded-2xl bg-zinc-800" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 px-8 py-8 text-black sm:px-14">
      {/* Nav */}
      <header className="flex items-center justify-between">
        <div className="font-mono text-sm font-bold tracking-wider">
          ASHLEY L CHEN <span className="font-normal">*°◎°</span>
        </div>
        <nav className="flex gap-8 font-mono text-sm tracking-wider sm:gap-16">
          <span>PLAY</span>
          <span>CONNECT</span>
          <span>ABOUT</span>
        </nav>
      </header>

      {/* Intro + Lately */}
      <section className="mt-24 flex flex-col justify-between gap-12 md:flex-row">
        <div className="max-w-md font-mono text-xl leading-relaxed sm:text-2xl">
          <div className="mb-3 text-zinc-400">*°✿+°✦ ✦</div>
          <p>
            Ashley is a designer @ Ring (Amazon),
            <br />
            who finds joy in{" "}
            <span className="italic text-zinc-500">niche substack essays</span>
            <span className="text-zinc-400">|</span>
          </p>
        </div>

        <div className="font-mono text-sm tracking-wider">
          <div className="mb-4 text-zinc-500">LATELY I&apos;VE BEEN</div>
          <ul className="space-y-3">
            <li>→ READING</li>
            <li>→ LISTENING TO</li>
            <li>→ MAKING</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      {projects.map((project, i) => (
        <ProjectCard key={`${project.label}-${i}`} project={project} />
      ))}
    </div>
  );
}
