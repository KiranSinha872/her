const PHOTOS = [
  '/marquee/1.webp',
  '/marquee/2.webp',
  '/marquee/3.webp',
  '/marquee/4.webp',
  '/marquee/5.webp',
  '/marquee/6.webp',
  '/marquee/7.webp',
];

const ROW_1_HALF = [...PHOTOS, ...PHOTOS];
const ROW_1_LOOP = [...ROW_1_HALF, ...ROW_1_HALF];

const ROW_2_BASE = [...PHOTOS.slice(4), ...PHOTOS.slice(0, 4)];
const ROW_2_HALF = [...ROW_2_BASE, ...ROW_2_BASE];
const ROW_2_LOOP = [...ROW_2_HALF, ...ROW_2_HALF];

export function MarqueeSection() {
  return (
    <section className="bg-[#0C0C0C] pt-10 sm:pt-20 md:pt-40 pb-8 sm:pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3 w-max animate-marquee-right"
          style={{ willChange: 'transform' }}
        >
          {ROW_1_LOOP.map((src, idx) => (
            <img
              key={`r1-${idx}`}
              src={src}
              alt="Dikshaa"
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="w-[240px] h-[160px] sm:w-[320px] sm:h-[210px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl object-cover object-[50%_20%] bg-white/5"
            />
          ))}
        </div>

        <div
          className="flex gap-3 w-max animate-marquee-left"
          style={{ willChange: 'transform' }}
        >
          {ROW_2_LOOP.map((src, idx) => (
            <img
              key={`r2-${idx}`}
              src={src}
              alt="Dikshaa"
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="w-[240px] h-[160px] sm:w-[320px] sm:h-[210px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl object-cover object-[50%_20%] bg-white/5"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
