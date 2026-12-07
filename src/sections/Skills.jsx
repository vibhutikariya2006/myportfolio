
import {
  Monitor,
  Server,
  Database,
  Wrench,
  Cloud,
  Brain,
  Code2,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Building user interfaces",
    icon: Monitor,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
      "React Router",
    ],
    level: "Intermediate",
  },
  {
    title: "Backend Development",
    subtitle: "Server-side development",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Mongoose",
    ],
    level: "Intermediate",
  },
  {
    title: "Database & Storage",
    subtitle: "Managing application data",
    icon: Database,
    skills: [
      "MongoDB",
      "Cloudinary",
    ],
    level: "Intermediate",
  },
  {
    title: "Development Tools",
    subtitle: "Building and testing applications",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Redux Toolkit",
      "Axios",
      "Postman",
      "Vite",
    ],
    level: "Intermediate",
  },
  {
    title: "Deployment",
    subtitle: "Publishing web applications",
    icon: Cloud,
    skills: [
      "Vercel",
      "Netlify",
      "Render",
      "Environment Variables",
    ],
    level: "Intermediate",
  },
  {
    title: "AI-Assisted Development",
    subtitle: "Using AI in development workflows",
    icon: Brain,
    skills: [
      "ChatGPT",
      "Claude",
      "AI-assisted debugging",
      "Code understanding",
    ],
    level: "Practical Experience",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-22">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Technical capabilities
          </p>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
            The tools I use to
            <span className="text-gray-500">
              {" "}bring ideas to life.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            My development toolkit covers frontend interfaces,
            backend systems, databases, API integration and
            deployment workflows.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-[#171a21] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="mb-7 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                    {group.level}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {group.subtitle}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500/40 hover:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
          <Code2 size={17} className="text-blue-400" />
          Skills are presented according to my current practical experience.
        </div>

      </div>
    </section>
  );
};

export default Skills;
