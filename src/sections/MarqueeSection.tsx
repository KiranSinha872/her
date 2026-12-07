import { useEffect, useRef } from 'react';

const PHOTOS = [
  '/marquee/1.webp',
  '/marquee/2.webp',
  '/marquee/3.webp',
  '/marquee/4.webp',
  '/marquee/5.webp',
  '/marquee/6.webp',
  '/marquee/7.webp',
];

const ROW_1_TRIPLED = [...PHOTOS, ...PHOTOS, ...PHOTOS];
const ROW_2_BASE = [...PHOTOS.slice(4), ...PHOTOS.slice(0, 4)];
const ROW_2_TRIPLED = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const updateScroll = () => {
      if (window.innerWidth < 768) return;
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-10 sm:pt-20 md:pt-40 pb-8 sm:pb-10 overflow-hidden"
    >
      {/* Mobile Scroll-Snap Photo Strip with Peek */}
      <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3 px-5 pb-2 scrollbar-none">
        {PHOTOS.map((src, idx) => (
          <img
            key={`m-${idx}`}
            src={src}
            alt="Dikshaa"
            width={320}
            height={240}
            loading="lazy"
            decoding="async"
            className="w-[78vw] aspect-[4/3] shrink-0 snap-center rounded-2xl object-cover object-[50%_20%] bg-white/5"
          />
        ))}
      </div>

      {/* Desktop 2-Row Scroll-Driven Marquee (unchanged) */}
      <div className="hidden md:flex flex-col gap-3">
        <div
          ref={row1Ref}
          className="flex gap-3 w-max"
          style={{ willChange: 'transform' }}
        >
          {ROW_1_TRIPLED.map((src, idx) => (
            <img
              key={`r1-${idx}`}
              src={src}
              alt="Dikshaa"
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover object-[50%_20%] bg-white/5"
            />
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex gap-3 w-max"
          style={{ willChange: 'transform' }}
        >
          {ROW_2_TRIPLED.map((src, idx) => (
            <img
              key={`r2-${idx}`}
              src={src}
              alt="Dikshaa"
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover object-[50%_20%] bg-white/5"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
