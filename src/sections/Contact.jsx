
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Send,
  MapPin,
} from "lucide-react";

const Contact = ()=> {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Message could not be sent.");
      }

      setStatus("success");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
          website: "",
      });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="px-6 py-22 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-blue-400">
          GET IN TOUCH
        </p>

        <h2 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-5xl">
          Have an opportunity in mind?
          <span className="text-blue-400"> Let's talk.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
          I'm open to full-time Full-Stack Developer opportunities
          and conversations about building meaningful digital products.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* CONTACT INFORMATION */}

          <div className="space-y-7">
            <div className="rounded-2xl border border-white/10 bg-[#171a21] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                  <Mail size={21} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">EMAIL</p>
                  <a
                    href="mailto:vibhutikariya2009@gmail.com"
                    className="mt-1 text-sm text-white transition hover:text-blue-400"
                  >
                    vibhutikariya2009@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#171a21] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">LOCATION</p>
                  <p className="mt-1 text-sm text-white">
                    Rajkot, Gujarat, India
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold tracking-wider text-gray-500">
                FIND ME ONLINE
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/vibhutikariya2006"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition hover:border-blue-400 hover:text-blue-400"
                >
                    <i className="ri-github-fill text-2xl"></i>
                  {/* <Github size={20} /> */}
                </a>

                <a
                  href="https://www.linkedin.com/in/vibhuti-karia-b0b3473b8/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition hover:border-blue-400 hover:text-blue-400"
                >
                                <i className="ri-linkedin-box-fill text-2xl"></i>

                  {/* <Linkedin size={20} /> */}
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-green-400/20 bg-green-400/[0.05] p-5">
              <p className="text-sm font-medium text-green-400">
                Available for opportunities
              </p>
              <p className="mt-2 text-xs leading-6 text-gray-400">
                Open to full-time roles — Remote, Hybrid or On-site.
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#171a21] p-6 md:p-8"
          >
            <input
  type="text"
  name="website"
  value={form.website}
  onChange={handleChange}
  tabIndex={-1}
  autoComplete="off"
  aria-hidden="true"
  className="hidden"
/>
            <h3 className="mb-7 text-xl font-semibold text-white">
              Send me a message
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full rounded-lg border border-white/10 bg-[#101217] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  className="w-full rounded-lg border border-white/10 bg-[#101217] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                required
                maxLength={150}
                className="w-full rounded-lg border border-white/10 bg-[#101217] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                className="w-full resize-y rounded-lg border border-white/10 bg-[#101217] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>

            {status === "success" && (
              <p role="status" className="mt-4 text-sm text-green-400">
                Your message has been sent successfully.
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="mt-4 text-sm text-red-400">
                Message could not be sent. Please try again.
              </p>
            )}

            <p className="mt-4 text-center text-xs text-gray-500">
              Your information will only be used to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>

      {/* FOOTER */}

      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/10 pt-7">
        <div className="flex flex-col justify-between gap-4 text-sm text-gray-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Vibhuti Karia. All rights reserved.</p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 transition hover:text-blue-400"
          >
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </section>
  );
}

export default Contact