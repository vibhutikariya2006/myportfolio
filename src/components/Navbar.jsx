
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.06] bg-[#111318]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 lg:px-20">

        {/* LOGO */}

        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-white"
        >
          Vibhuti<span className="text-blue-400">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP SOCIAL LINKS */}

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="https://github.com/vibhutikariya2006"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition hover:text-white"
          >
            {/* <Github size={19} /> */}
            <i className="ri-github-fill text-xl"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/vibhuti-karia-b0b3473b8/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 transition hover:text-white"
          >
            {/* <Linkedin size={19} /> */}
            <i className="ri-linkedin-box-fill text-xl"></i>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-400"
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#111318] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-5 border-t border-white/10 pt-5">
            <a
              href="https://github.com/vibhutikariya2006"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-white"
            >
              {/* <Github size={20} /> */}
              <i className="ri-github-fill"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/vibhuti-karia-b0b3473b8/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-white"
            >
              {/* <Linkedin size={20} /> */}
              <i className="ri-linkedin-box-fill"></i>
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="ml-auto rounded-lg bg-blue-500 px-4 py-2.5 text-sm text-white"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
