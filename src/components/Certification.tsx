import { useEffect, useRef, useCallback, useState } from 'react'
import { certification } from '../data/content'
import certImg from '../assets/cert-nsda.jpg'
import receivingImg from '../assets/cert-receiving.jpg'

type Lightbox = { src: string; alt: string } | null

/* Scroll-reveal hook — reuses your global .reveal / .is-visible CSS */
function useReveal() {
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            obs.unobserve(e.target)
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    refs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return useCallback(
    (i: number) => (el: HTMLElement | null) => {
      refs.current[i] = el
    },
    [],
  )
}

export default function Certification() {
  const reveal = useReveal()
  const [lightbox, setLightbox] = useState<Lightbox>(null)
  const c = certification

  const certImage = {
    src: certImg,
    alt: 'NSDA Web Design and Development Level 3 Certificate',
  }
  const recImage = {
    src: receivingImg,
    alt: 'Sabbir Ahmed receiving the NSDA certificate from his mentor',
  }

  /* Close lightbox on Escape + lock page scroll while open */
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <section
      id="certification"
      aria-labelledby="cert-heading"
      className="scroll-mt-24"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 30%, transparent)',
      }}
    >
      {/* Top divider */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--color-line) 30%, var(--color-line) 70%, transparent)',
        }}
      />

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ── LEFT: content ── */}
          <div>
            <p
              ref={reveal(0)}
              className="reveal font-mono text-xs uppercase tracking-[0.3em]"
              style={{ color: 'var(--color-coral)' }}
            >
              {c.label}
            </p>

            <h2
              id="cert-heading"
              ref={reveal(1)}
              className="reveal mt-3 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--color-fg)', transitionDelay: '80ms' }}
            >
              {c.headingLead}
              <span style={{ color: 'var(--color-coral)' }}> {c.headingAccent}</span>
            </h2>

            <span
              ref={reveal(2)}
              aria-hidden="true"
              className="reveal mt-5 block h-1 w-12 rounded-full"
              style={{ backgroundColor: 'var(--color-coral)', transitionDelay: '120ms' }}
            />

            <p
              ref={reveal(3)}
              className="reveal mt-6 text-base leading-[1.8]"
              style={{ color: 'var(--color-body)', transitionDelay: '160ms' }}
            >
              {c.body}
            </p>

            {/* Achievement details */}
            <dl
              ref={reveal(4)}
              className="reveal mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-8"
              style={{ borderColor: 'var(--color-line)', transitionDelay: '240ms' }}
            >
              {c.details.map((d) => (
                <div key={d.label}>
                  <dt
                    className="text-xs font-medium uppercase tracking-wider"
                    style={{ color: 'var(--color-mute)' }}
                  >
                    {d.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-fg)' }}>
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Skills */}
            <div ref={reveal(5)} className="reveal mt-8" style={{ transitionDelay: '320ms' }}>
              <p
                className="mb-3 text-xs font-medium uppercase tracking-wider"
                style={{ color: 'var(--color-mute)' }}
              >
                Core Skills
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Skills earned from this certification">
                {c.skills.map((s) => (
                  <li key={s}>
                    <span
                      className="inline-block rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200"
                      style={{
                        borderColor: 'var(--color-line)',
                        backgroundColor: 'var(--color-surface)',
                        color: 'var(--color-body)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,90,79,0.5)'
                        e.currentTarget.style.color = 'var(--color-fg)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-line)'
                        e.currentTarget.style.color = 'var(--color-body)'
                      }}
                    >
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metadata + verify link */}
            <div
              ref={reveal(6)}
              className="reveal mt-8 flex flex-wrap items-center gap-6 border-t pt-6"
              style={{ borderColor: 'var(--color-line)', transitionDelay: '400ms' }}
            >
              {c.metadata.map((m) => (
                <div key={m.label} className="flex items-center gap-2">
                  <span
                    className="text-xs font-medium uppercase tracking-wider"
                    style={{ color: 'var(--color-mute)' }}
                  >
                    {m.label}:
                  </span>
                  <span className="font-mono text-xs font-medium" style={{ color: 'var(--color-fg)' }}>
                    {m.value}
                  </span>
                </div>
              ))}
              <a
                href={c.verifyUrl}
                className="ml-auto font-mono text-xs font-medium transition-colors duration-200"
                style={{ color: 'var(--color-coral)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-coral-soft)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-coral)')}
              >
                Verify Credential →
              </a>
            </div>
          </div>

          {/* ── RIGHT: visual stack ── */}
          <div
            ref={reveal(7)}
            className="reveal flex justify-center lg:justify-end"
            style={{ transitionDelay: '200ms' }}
          >
            <div
              className="relative w-full max-w-[480px]"
              style={{ paddingBottom: '3.5rem', paddingRight: '2rem' }}
            >
              {/* Coral glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  inset: '-15%',
                  background:
                    'radial-gradient(circle at 55% 55%, var(--color-coral) 0%, transparent 65%)',
                  opacity: 0.07,
                  filter: 'blur(32px)',
                }}
              />

              <div className="animate-float-soft relative">
                {/* Certificate card — click to expand, hover to zoom */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightbox(certImage)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setLightbox(certImage)
                    }
                  }}
                  aria-label="Expand the NSDA Level 3 Certificate to full size"
                  className="group relative z-10 cursor-zoom-in rounded-xl border p-3 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03]"
                  style={{
                    borderColor: 'var(--color-line)',
                    backgroundColor: 'var(--color-surface)',
                    boxShadow:
                      '0 18px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="mb-2.5 flex items-center gap-1.5 px-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--color-coral)' }} />
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--color-line)' }} />
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--color-line)' }} />
                    <span
                      className="ml-auto font-mono text-[10px]"
                      style={{ color: 'var(--color-mute)' }}
                    >
                      NSDA Level 3 Certificate
                    </span>
                  </div>
                  <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: '16 / 10' }}>
                    <img
                      src={certImg}
                      alt={certImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Receiving photo card — click to expand, hover to zoom */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightbox(recImage)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setLightbox(recImage)
                    }
                  }}
                  aria-label="Expand the ceremony photograph to full size"
                  className="group absolute bottom-0 -right-4 z-10 cursor-zoom-in overflow-hidden rounded-xl border p-2 transition-transform duration-300 hover:z-30 hover:scale-[1.08]"
                  style={{
                    width: '46%',
                    aspectRatio: '4 / 3',
                    borderColor: 'var(--color-line)',
                    backgroundColor: 'var(--color-surface)',
                    boxShadow: '0 18px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)',
                    transform: 'rotate(2deg)',
                    animation: 'float-soft 12s ease-in-out infinite',
                    animationDelay: '-4s',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-lg">
                    <img
                      src={receivingImg}
                      alt={recImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Level 3 Certified badge */}
                <div
                  aria-label="Achievement: Level 3 Certified"
                  className="absolute -top-3 -right-3 z-20 rounded-full border px-3 py-1 font-mono text-xs font-medium"
                  style={{
                    borderColor: 'rgba(255,90,79,0.35)',
                    backgroundColor: 'var(--color-surface2)',
                    color: 'var(--color-coral)',
                    boxShadow: '0 10px 30px rgba(255,90,79,0.25)',
                  }}
                >
                  Level 3 Certified
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--color-line) 30%, var(--color-line) 70%, transparent)',
        }}
      />

      {/* ── Lightbox (full-screen expanded image) ── */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundColor: 'rgba(4,10,15,0.82)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            animation: 'cert-lb-fade 300ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close expanded image"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border text-lg transition-colors duration-200"
            style={{
              borderColor: 'var(--color-line)',
              backgroundColor: 'var(--color-surface2)',
              color: 'var(--color-fg)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,90,79,0.5)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-line)')}
          >
            ×
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border p-2 sm:p-3"
            style={{
              borderColor: 'var(--color-line)',
              backgroundColor: 'var(--color-surface)',
              boxShadow: '0 40px 120px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
              animation: 'cert-lb-zoom 360ms cubic-bezier(0.22,1,0.36,1)',
            }}
          >
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="h-auto max-h-[82vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}