import { useRef } from "react";
import { gsap, useGSAP } from "../../animations/gsap/gsapSetup";

const THREAD_NODES = [
  { id: "hi", label: "हिन्दी", path: "M 40 55 C 210 55, 290 155, 480 160" },
  { id: "mr", label: "मराठी", path: "M 40 108 C 210 108, 290 158, 480 160" },
  { id: "bn", label: "বাংলা", path: "M 40 160 C 210 160, 310 160, 480 160" },
  { id: "ta", label: "தமிழ்", path: "M 40 212 C 210 212, 290 162, 480 160" },
  { id: "en", label: "English", path: "M 40 265 C 210 265, 290 165, 480 160" },
] as const;

export function FiveThreadsStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const paths = gsap.utils.toArray<SVGPathElement>(".bb-gold-thread");
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
            opacity: 0.9,
          });
        });

        gsap.set(".bb-thread-node", { opacity: 0.25, scale: 0.9 });
        gsap.set(".bb-central-record", { opacity: 0, y: 18, scale: 0.94 });
        gsap.set(".bb-final-vision", { opacity: 0, y: 12 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68px",
            end: "+=900",
            pin: true,
            pinSpacing: true,
            scrub: true,
            fastScrollEnd: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(".bb-thread-node", {
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.3,
        })
          .to(
            paths,
            {
              strokeDashoffset: 0,
              stagger: 0.07,
              duration: 1.0,
              ease: "none",
            },
            "<0.1",
          )
          .to(
            ".bb-central-record",
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              ease: "power2.out",
            },
            ">-0.2",
          )
          .to(
            ".bb-final-vision",
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "power2.out",
            },
            ">-0.15",
          );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="many-languages-heading"
      className="relative overflow-x-clip border-y border-border-subtle bg-navy-deep py-14 text-surface sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Multilingual Architecture
          </p>
          <h2
            id="many-languages-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-surface sm:text-4xl"
          >
            Many Languages. One Connection.
          </h2>
          <p className="mt-3 text-sm text-surface/80 sm:text-base">
            Citizens ask in the language they speak at home. BhashaBridge maps
            diverse linguistic paths into one unified, verified government scheme
            record.
          </p>
        </div>

        {/* Desktop & Tablet SVG Convergence Composition */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" aria-hidden="true">
            <svg
              viewBox="0 0 520 320"
              className="h-auto w-full overflow-visible"
              role="presentation"
            >
              {/* Subtle guide lines */}
              {THREAD_NODES.map((node) => (
                <path
                  key={`${node.id}-guide`}
                  d={node.path}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
              ))}

              {/* Animated Five Golden Threads */}
              {THREAD_NODES.map((node) => (
                <path
                  key={node.id}
                  d={node.path}
                  fill="none"
                  stroke="#F39C32"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="bb-gold-thread"
                />
              ))}

              {/* Language Origin Nodes */}
              {THREAD_NODES.map((node, index) => {
                const cy = 55 + index * 52.5;
                return (
                  <g key={`${node.id}-node`} className="bb-thread-node">
                    <circle cx="40" cy={cy} r="7" fill="#F39C32" />
                    <text
                      x="58"
                      y={cy + 5}
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="600"
                      fontFamily="Inter, Noto Sans Devanagari, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

              {/* Convergence Hub */}
              <circle
                cx="480"
                cy="160"
                r="14"
                fill="#17346B"
                stroke="#F39C32"
                strokeWidth="3"
              />
              <circle cx="480" cy="160" r="5" fill="#F39C32" />
            </svg>
          </div>

          {/* Central Information Record */}
          <div className="lg:col-span-5">
            <div className="bb-central-record rounded-2xl border border-saffron/40 bg-surface p-6 text-text-primary shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-navy-primary px-3 py-1 text-xs font-semibold text-surface">
                  Unified Scheme Record
                </span>
                <span className="rounded-full bg-indian-green/15 px-2.5 py-0.5 text-xs font-semibold text-indian-green">
                  Verified Source
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-primary">
                Cross-Language Semantic Match
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                Queries in Hindi, Marathi, Bengali, Tamil, or English resolve
                through multilingual vector embeddings to official scheme
                eligibility, benefits, and portal links.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-border-subtle pt-3 text-xs font-medium text-text-secondary">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                <span>Powered by BharatGen Param 2 Embeddings + pgvector</span>
              </div>
            </div>

            <p className="bb-final-vision mt-6 text-center text-base font-bold tracking-tight text-saffron lg:text-left sm:text-lg">
              One India. Many Languages. Equal Opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
