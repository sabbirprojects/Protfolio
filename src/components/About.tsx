import { Megaphone, ShoppingBag, Wrench } from "lucide-react";
import { ABOUT, SERVICES, type Service } from "../data/content";
import Reveal from "./Reveal";

const ICONS: Record<Service["icon"], typeof Wrench> = {
  store: ShoppingBag,
  wrench: Wrench,
  megaphone: Megaphone,
};

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-coral">About</p>
          <h2 className="mt-3 text-3xl font-bold text-fg sm:text-4xl">
            What I do <span className="text-coral">&</span> who I am
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ---- left: services timeline ---- */}
          <div className="relative pl-8">
            {/* vertical accent line */}
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-coral via-line to-transparent"
            />
            <ul className="space-y-10">
              {SERVICES.map((service, i) => {
                const Icon = ICONS[service.icon];
                return (
                  <Reveal as="li" key={service.title} delay={i * 120} className="relative">
                    {/* timeline dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-coral bg-ink"
                    />
                    <div className="group flex gap-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-coral transition-all duration-300 group-hover:-translate-y-1 group-hover:border-coral/50">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-fg">{service.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-body">{service.blurb}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          {/* ---- right: bio + stats ---- */}
          <div>
            <Reveal>
              <h3 className="text-2xl font-semibold text-fg">About me</h3>
              <p className="mt-5 text-base leading-[1.8] text-body">{ABOUT.text}</p>
            </Reveal>

            <Reveal delay={150}>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {ABOUT.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-3xl font-bold text-coral sm:text-4xl">{stat.value}</dd>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-mute">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
