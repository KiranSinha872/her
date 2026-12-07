import { FadeIn } from '../components/FadeIn';

const EDUCATION = [
  {
    name: 'College — BA LL.B. (2023 – Present)',
    description:
      'Dummy Law College, New Delhi. Pursuing an integrated five-year undergraduate degree in Arts and Law with a focus on constitutional law, advocacy, and legal research.',
  },
  {
    name: 'High School — Senior Secondary (2021 – 2023)',
    description:
      'Dummy Senior Secondary School, New Delhi. Completed Humanities stream with active participation in debate, moot court, and cultural societies.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="education"
      className="bg-gradient-to-b from-white/[0.04] to-[#0C0C0C] md:bg-none md:bg-white rounded-t-[24px] md:rounded-t-[60px] border-t border-white/10 md:border-t-0 px-5 sm:px-8 md:px-10 py-14 sm:py-24 md:py-32"
    >
      <h2
        className="text-[#D7E2EA] md:text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-8 sm:mb-16 md:mb-28"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Education
      </h2>

      <div className="max-w-5xl mx-auto space-y-4 md:space-y-0">
        {EDUCATION.map((item, i) => (
          <FadeIn key={item.name} delay={i * 0.08}>
            <div className="flex flex-col gap-2.5 sm:gap-3 p-5 rounded-2xl bg-white/[0.04] border border-white/10 md:p-0 md:py-12 md:rounded-none md:bg-transparent md:border-0 md:border-b md:border-[rgba(12,12,12,0.15)]">
              <h3 className="font-medium uppercase text-[#D7E2EA] md:text-[#0C0C0C] leading-tight text-lg sm:text-[clamp(1rem,2.2vw,2.1rem)]">
                {item.name}
              </h3>
              <p className="font-light leading-relaxed max-w-2xl text-[#D7E2EA]/80 md:text-[#0C0C0C]/70 text-base sm:text-[clamp(0.85rem,1.6vw,1.25rem)]">
                {item.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
