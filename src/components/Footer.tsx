import { ALL_SOCIALS } from "./icons";
import { BRAND_NAME } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <a href="#home" className="text-lg font-bold tracking-[0.18em] text-fg">
          {BRAND_NAME}
          <span className="text-coral">.</span>
        </a>

        <ul className="flex items-center gap-4">
          {ALL_SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-body transition-all duration-200 hover:-translate-y-1 hover:border-coral hover:text-coral hover:shadow-[0_10px_24px_rgba(255,90,79,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-mute">
          © {new Date().getFullYear()} {BRAND_NAME.charAt(0) + BRAND_NAME.slice(1).toLowerCase()}{" "}
          Ahmed — Dhaka, Bangladesh. Hand-coded with HTML, CSS &amp; JavaScript.
        </p>
      </div>
    </footer>
  );
}
