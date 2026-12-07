import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

const ABOUT_COPY =
  "I’m Dikshaa, a BA LL.B. student with an interest in exploring new perspectives, connecting with people, and continuously learning. I’m expressive, curious, and creative, with a passion for dance, travelling, and capturing meaningful moments. I enjoy bringing my own perspective to everything I do while embracing new experiences and opportunities for growth.";

export function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-[100svh] px-5 sm:px-8 md:px-10 py-14 sm:py-20 relative flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative 3D Images — desktop/tablet only */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          width={210}
          height={210}
          loading="lazy"
          decoding="async"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          width={180}
          height={180}
          loading="lazy"
          decoding="async"
          className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          width={210}
          height={210}
          loading="lazy"
          decoding="async"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          width={220}
          height={220}
          loading="lazy"
          decoding="async"
          className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
        />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 w-full flex flex-col items-center gap-10 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-7 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-[1.6] sm:leading-relaxed max-w-[60ch] md:max-w-[560px] text-base sm:text-[clamp(1rem,2vw,1.35rem)]"
          />
        </div>

        <div className="w-full max-w-[320px] sm:w-auto sm:max-w-none flex justify-center">
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
