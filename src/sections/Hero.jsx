
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32"
    >
      <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-blue-300">
              Open to Full-Stack Developer Opportunities
            </span>
          </div>

          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-gray-400">
            Hello, I'm Vibhuti Karia
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight text-white md:text-7xl">
            Building digital products,
            <span className="block bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              from idea to deployment.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            Full-Stack Developer focused on building responsive web
            applications, developing backend systems and turning
            ideas into functional digital experiences.
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={16} />
            Rajkot, Gujarat, India
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-medium text-white transition hover:bg-blue-500"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-medium text-white transition hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
            </a>
          </div>

          <a
            href="#about"
            className="mt-14 inline-flex items-center gap-3 text-sm text-gray-500 transition hover:text-blue-400"
          >
            Scroll to explore
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="absolute -inset-4 rounded-3xl border border-blue-500/20" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#e5e5e5]">
            <img
              src="/profile.png"
              alt="Vibhuti Karia - Full-Stack Developer"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute -bottom-6 -left-8 rounded-2xl border border-white/10 bg-[#1b202a] p-5 shadow-2xl">
            <p className="text-xs text-gray-400">Currently focused on</p>
            <p className="mt-1 font-semibold text-white">
              Full-Stack Development
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
