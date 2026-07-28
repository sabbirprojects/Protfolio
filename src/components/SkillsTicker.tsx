import { TICKER_SKILLS } from "../data/content";

export default function SkillsTicker() {
  const items = [...TICKER_SKILLS, ...TICKER_SKILLS];

  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-surface/40 py-4"
      aria-label="Technical skills"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap pr-8">
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            aria-hidden={i >= TICKER_SKILLS.length}
            className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.25em] text-mute/70"
          >
            {skill}
            <span className="h-1 w-1 rounded-full bg-coral/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
