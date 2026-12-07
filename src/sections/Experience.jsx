
import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";

const Experience = ()=> {
  return (
    <section
      id="experience"
      className="px-6 py-22 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-blue-400">
          EXPERIENCE
        </p>

        <div className="mb-12">
          <h2 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Learning, building and sharing knowledge.
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
            My experience combines practical development knowledge
            with teaching, communication and helping others understand
            technical concepts.
          </p>
        </div>

        <div className="relative border-l border-white/10 pl-7 md:pl-10">
          <div className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/40 bg-[#111318] text-blue-400">
            <BriefcaseBusiness size={15} />
          </div>

          <article className="rounded-2xl border border-white/10 bg-[#171a21] p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-blue-400">
                  PROFESSIONAL EXPERIENCE
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Skill Lecturer — Full-Stack Development
                </h3>

                <p className="mt-2 text-gray-300">
                  S.V. Virani College
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Rajkot, Gujarat
                </p>
              </div>

              <span className="w-fit rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs text-green-400">
                April 2026 — Present
              </span>
            </div>

            <div className="mt-8">
              <h4 className="mb-4 text-sm font-semibold text-white">
                Responsibilities & Contributions
              </h4>

              <ul className="space-y-4">
                {[
                  "Teaching full-stack development concepts to BCA students.",
                  "Preparing structured lecture notes and learning materials.",
                  "Creating practical coding examples to explain development concepts.",
                  "Conducting hands-on coding sessions for students.",
                  "Helping students understand programming concepts and debug code.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-wider text-gray-500">
                SKILLS DEVELOPED THROUGH THIS ROLE
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Technical Communication",
                  "Full-Stack Development",
                  "Teaching & Mentoring",
                  "Problem Solving",
                  "Concept Explanation",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <GraduationCap className="mt-1 shrink-0 text-blue-400" size={22} />

          <div>
            <h4 className="font-medium text-white">
              A developer who enjoys explaining technology
            </h4>
            <p className="mt-2 text-sm leading-7 text-gray-400">
              Teaching has strengthened my ability to break down
              complex technical ideas, communicate clearly and
              approach problems from different perspectives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience
