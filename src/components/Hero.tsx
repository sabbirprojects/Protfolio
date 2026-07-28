import { ArrowDown, MoveUpRight } from "lucide-react";
import { HERO } from "../data/content";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden">
      {/* faint ambient glow behind the portrait side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #FF5A4F 0%, transparent 65%)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-32 sm:px-8 md:grid-cols-2 md:pb-20 md:pt-40">
        {/* ---- left: copy ---- */}
        <div>
          <Reveal>
            <p className="flex items-center gap-2 text-base font-medium text-body sm:text-lg">
              {HERO.greeting.replace(".", "")}
              <span className="inline-block h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-fg sm:text-5xl">
              {HERO.headline}
              <span className="mt-1 block text-coral">{HERO.tagline}</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-body">{HERO.subtext}</p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={HERO.primaryCta.href}
                className="rounded-md bg-coral px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(255,90,79,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {HERO.primaryCta.text}
              </a>
              <a
                href={HERO.secondaryCta.href}
                className="rounded-md border border-coral px-6 py-3 text-sm font-medium text-fg transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {HERO.secondaryCta.text}
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-body">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
              </span>
              Available for freelance projects
            </p>
          </Reveal>
        </div>

        {/* ---- right: portrait composition ---- */}
        <Reveal delay={200} className="relative mx-auto w-full max-w-sm md:max-w-md">
          <div className="relative aspect-square">
            {/* rotating dashed accent ring with orbiting dot */}
            <div
              aria-hidden="true"
              className="animate-spin-slower absolute -inset-5 rounded-full border border-dashed border-coral/35"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-coral" />
            </div>
            {/* static inner ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-full border border-line"
            />

            {/* floating portrait */}
            <div className="animate-float-soft absolute inset-0">
              <img
                src={HERO.portrait}
                alt="Portrait of Md Sabbir Ahmed, front-end web developer"
                className="h-full w-full rounded-full border-4 border-surface2 object-cover shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* geometric outline arrows */}
            <MoveUpRight
              aria-hidden="true"
              className="absolute -right-4 -top-6 text-coral/30 transition-colors duration-300 hover:text-coral/60"
              size={44}
              strokeWidth={1.25}
            />
            <MoveUpRight
              aria-hidden="true"
              className="absolute -bottom-6 -left-5 rotate-180 text-coral/25"
              size={36}
              strokeWidth={1.25}
            />

            {/* scroll hint */}
            <a
              href="#about"
              aria-label="Scroll to about section"
              className="absolute -bottom-14 right-2 hidden items-center gap-2 text-xs font-medium text-mute transition-colors hover:text-coral md:flex"
            >
              Scroll
              <ArrowDown size={14} className="animate-bounce" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
