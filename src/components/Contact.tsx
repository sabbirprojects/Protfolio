import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { PROFILES } from "./icons";
import { CONTACT_EMAIL, LOCATION } from "../data/content";
import Reveal from "./Reveal";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setStatus("sent");
    form.reset();
    window.setTimeout(() => setStatus("idle"), 6000);
  };

  return (
    <section id="contacts" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* ---- left: headline + direct channels ---- */}
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-coral">Contacts</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight text-fg sm:text-5xl">
            Have a project?
            <span className="block text-coral">Let's talk!</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-body">
            Tell me about your store, landing page or the bug that's been bugging you — I usually
            reply within a day.
          </p>

          <ul className="mt-9 space-y-4">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group inline-flex items-center gap-3 text-body transition-colors hover:text-coral"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-coral transition-colors group-hover:border-coral/50">
                  <Mail size={17} />
                </span>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3 text-body">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-coral">
                <MapPin size={17} />
              </span>
              {LOCATION}
            </li>
          </ul>

          <div className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Hire me on</p>
            <ul className="mt-4 flex items-center gap-3">
              {PROFILES.map(({ label, href, Icon }) => (
                <li key={label} className="group relative">
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-surface text-body shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60 hover:text-coral hover:shadow-[0_16px_36px_rgba(255,90,79,0.22)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    <Icon
                      size={22}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                  {/* floating tooltip */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1.5 rounded-md border border-line bg-surface2 px-2.5 py-1 text-xs font-medium text-fg opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {label}
                    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-line bg-surface2" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* ---- right: underline form ---- */}
        <Reveal delay={150}>
          <form onSubmit={handleSubmit} className="space-y-8" noValidate={false}>
            <div>
              <label htmlFor="name" className="sr-only">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className="field-underline w-full px-0 py-3 text-base"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your email"
                className="field-underline w-full px-0 py-3 text-base"
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell me about your project…"
                className="field-underline w-full resize-none px-0 py-3 text-base"
              />
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-coral px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <Send size={15} />
                Send Message
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 text-sm text-body transition-opacity duration-300 ${
                  status === "sent" ? "opacity-100" : "opacity-0"
                }`}
              >
                <CheckCircle2 size={16} className="text-coral" />
                Opening your mail app — thanks!
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
