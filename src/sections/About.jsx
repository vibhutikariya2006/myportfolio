
import {
  Code2,
  GraduationCap,
  Lightbulb,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive interfaces and developing backend functionality for real-world web applications.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Understanding implementation, testing functionality, debugging issues and improving existing code.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Pursuing a BCA degree while strengthening practical development skills.",
  },
  {
    icon: Rocket,
    title: "Building Projects",
    description:
      "Turning ideas into working applications, from frontend experiences to backend integrations.",
  },
];

const About = () => {
  return (
    <section id="about" className="px-6 py-22">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            A little about me
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
            I don't just write code.
            <span className="text-gray-500">
              {" "}I work to understand what makes it work.
            </span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          <div>
            <p className="text-lg leading-9 text-gray-400">
              I'm Vibhuti Karia, a Full-Stack Developer and BCA student
              interested in building meaningful web applications.
              I enjoy working across the frontend and backend,
              connecting user interfaces with functional server-side
              systems.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              My development approach combines AI-assisted coding
              with hands-on understanding. I use AI tools to accelerate
              implementation, while taking responsibility for testing,
              debugging, understanding and modifying the code I build.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              Alongside development, my experience teaching full-stack
              concepts has helped me strengthen my technical
              communication and explain programming concepts clearly.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                React.js
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                Node.js
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                Express.js
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                MongoDB
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon size={23} />
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
