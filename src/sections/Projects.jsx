
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Cineflow",
    category: "FULL-STACK MOVIE PLATFORM",
    description:
      "A movie discovery platform with a custom backend, secure authentication and an administration dashboard. Users can explore movie information, watch trailers and access full-movie links through YouTube.",
    image: "/images/cineflow-home.png",
    gallery: [
      "/images/cineflow-explore.png",
      "/images/cineflow-admin.png",
    ],
    features: [
      "Custom REST API with Node.js and Express",
      "JWT-based authentication and authorization",
      "Admin management for movies, users and categories",
      "Search, filtering and movie details",
      "Analytics dashboard with charts",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    live: "https://cineflow-lilac.vercel.app/",
    github: "https://github.com/vibhutikariya2006/Cineflow",
  },
  {
    number: "02",
    name: "SkillBridge",
    category: "FULL-STACK CAREER PORTAL",
    description:
      "A full-stack career portal built with React and Node.js, featuring authentication, protected dashboards, data management and an administrative interface.",
    image: "/images/skillbridge-home.png",
    gallery: [
      "/images/skillbridge-dashboard.png",
      "/images/skillbridge-admin.png",
    ],
    features: [
      "JWT authentication and role-based authorization",
      "Protected routes and role-based dashboards",
      "REST API development with Express.js",
      "Search, filtering and form validation",
      "File and image upload functionality",
      "Admin management and analytics",
    ],
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    live: "https://skillbridge-eight-sandy.vercel.app/",
    github: "https://github.com/vibhutikariya2006/skillbridge",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171a21]">
      <div className="relative overflow-hidden bg-[#101217]">
        <img
          src={project.image}
          alt={`${project.name} main interface`}
          className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">
          PROJECT {project.number}
        </span>
      </div>

      <div className="p-6 md:p-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-blue-400">
          {project.category}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-3xl font-semibold text-white">
            {project.name}
          </h3>

          <div className="flex gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
            >
              Live Demo <ExternalLink size={15} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="text-gray-300 transition hover:text-white"
            >
              {/* <Github size={20} /> */}
            </a>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        <div className="mt-7">
          <h4 className="mb-3 text-sm font-semibold text-white">
            Key Contributions
          </h4>

          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-6 text-gray-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7">
          <h4 className="mb-3 text-sm font-semibold text-white">
            Technology Stack
          </h4>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {project.gallery.map((image, index) => (
            <div
              key={image}
              className="overflow-hidden rounded-lg border border-white/10 bg-[#101217]"
            >
              <img
                src={image}
                alt={`${project.name} additional screen ${index + 1}`}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-blue-400"
        >
          Explore source code <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}

const Projects= () =>{
  return (
    <section id="projects" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-blue-400">
          SELECTED WORK
        </p>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Projects built with purpose.
          </h2>

          <p className="max-w-sm text-sm leading-7 text-gray-400">
            A closer look at the applications I've designed, developed and
            worked on across the full stack.
          </p>
        </div>

        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Projects