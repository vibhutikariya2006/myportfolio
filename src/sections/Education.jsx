
import {
  GraduationCap,
  Trophy,
  Award,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    type: "DEGREE",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Manipal University Jaipur",
    // duration: "Expected Graduation: 2028",
    description:
      "Currently pursuing undergraduate studies in computer applications, programming and software development.",
  },
  {
    icon: BookOpen,
    type: "PROFESSIONAL TRAINING",
    title: "Full-Stack Development",
    institution: "Red & White Education",
    duration: "Course Completed",
    description:
      "Completed professional training focused on frontend and backend web development.",
  },
];

const Education= ()=> {
  return (
    <section
      id="education"
      className="px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-blue-400">
          EDUCATION & RECOGNITION
        </p>

        <h2 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-5xl">
          The foundation behind the work.
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
          A combination of academic learning, practical training
          and achievements that continue to shape my development journey.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#171a21] p-7 transition hover:border-blue-400/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                  <Icon size={22} />
                </div>

                <p className="mt-7 text-xs font-semibold tracking-[0.18em] text-blue-400">
                  {item.type}
                </p>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-300">
                  {item.institution}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {item.duration}
                </p>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="mb-7 flex items-center gap-3">
            <Trophy className="text-blue-400" size={22} />
            <h3 className="text-2xl font-semibold text-white">
              Achievements
            </h3>
          </div>

          <article className="overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#192438] to-[#171a21] p-7 md:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <Award className="text-blue-400" size={24} />
                  <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                    COMPETITIVE ACHIEVEMENT
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-semibold text-white">
                  First Rank — TechWar
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  Achieved first rank in TechWar, demonstrating
                  technical knowledge and competitive problem-solving ability.
                </p>
              </div>

              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10">
                <Trophy size={42} className="text-blue-400" />
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs text-gray-500">
              Certificate and achievement photograph available.
            </p>
          </article>
        </div>


{/* CERTIFICATIONS SECTION */}

<div id="certifications" className="mt-20">
  <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-blue-400">
    CERTIFICATIONS
  </p>

  <h3 className="text-3xl font-semibold text-white md:text-4xl">
    Learning backed by credentials.
  </h3>

  <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
    Training programs, internships and practical project
    experiences that contributed to my web development journey.
  </p>

  <div className="mt-9 grid gap-5 md:grid-cols-2">
    
{[
  {
    title: "Web Development Internship",
    issuer: "LaunchED Global — FutureeX.ai",
    date: "July – September 2026",
    detail:
      "Completed a web development mentorship internship.",
    file: "/certificates/launched-internship.pdf",
  },
  {
    title: "HTML & CSS Internship",
    issuer: "EWB Courses",
    date: "October 2026",
    detail:
      "Completed a one-month internship including an assigned real-world project.",
    file: "/certificates/ewb-html-css.pdf",
  },
  {
    title: "Course Catalog Website Project",
    issuer: "LaunchED Global",
    date: "October 2026",
    detail:
      "Completed a project demonstrating HTML, CSS, JavaScript, responsive design and DOM manipulation.",
    file: "/certificates/launched-project.pdf",
  },
].map((certificate) => (
      <article
        key={certificate.title}
        className="rounded-xl border border-white/10 bg-[#171a21] p-6 transition hover:border-blue-400/40"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-blue-400">
            <Award size={20} />
          </div>

          <span className="text-xs text-gray-500">
            {certificate.date}
          </span>
        </div>

        <h4 className="mt-5 text-lg font-semibold text-white">
          {certificate.title}
        </h4>

        <p className="mt-2 text-sm text-blue-400">
          {certificate.issuer}
        </p>

        <p className="mt-3 text-sm leading-6 text-gray-400">
          {certificate.detail}
        </p>

        <a
          href={certificate.file}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-blue-400"
        >
          View Certificate <ArrowUpRight size={16} />
        </a>
      </article>
    ))}
  </div>
</div>

      </div>
    </section>
  );
}

export default Education
