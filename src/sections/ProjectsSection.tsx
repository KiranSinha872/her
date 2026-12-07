import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';

interface VideoItem {
  id: string;
  src: string;
  poster: string;
}

const VIDEOS: VideoItem[] = [
  { id: 'v1', src: '/videos/video1.mp4', poster: '/marquee/2.webp' },
  { id: 'v2', src: '/videos/video2.mp4', poster: '/marquee/3.webp' },
  { id: 'v3', src: '/videos/video3.mp4', poster: '/marquee/4.webp' },
];

function playWithAudioFallback(vid: HTMLVideoElement) {
  vid.muted = false;
  const p = vid.play();
  if (p !== undefined) {
    p.catch(() => {
      vid.muted = true;
      vid.play().catch(() => {});
    });
  }
}

interface StickyVideoCardProps {
  video: VideoItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  wrapperRef: (el: HTMLDivElement | null) => void;
  videoRef: (el: HTMLVideoElement | null) => void;
}

function StickyVideoCard({
  video,
  index,
  totalCards,
  progress,
  wrapperRef,
  videoRef,
}: StickyVideoCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      ref={wrapperRef}
      className="h-[85svh] flex items-start justify-center sticky top-24 md:top-32"
    >
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[28px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        <div className="relative w-full flex items-center justify-center rounded-[20px] sm:rounded-[36px] md:rounded-[44px] overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            playsInline
            loop
            preload="none"
            className="w-full h-auto max-h-[55svh] sm:max-h-[60svh] object-contain"
          />
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [desktopActiveIndex, setDesktopActiveIndex] = useState<number | null>(null);

  // Mobile carousel state
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const mobileVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [mobileInView, setMobileInView] = useState(false);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Desktop sticky-card active index
  const computeDesktopActiveIndex = useCallback(() => {
    if (window.innerWidth < 768) {
      setDesktopActiveIndex(null);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const vh = window.innerHeight;

    if (cRect.bottom < vh * 0.25 || cRect.top > vh * 0.85) {
      setDesktopActiveIndex((prev) => (prev === null ? prev : null));
      return;
    }

    let next = 0;
    for (let i = 1; i < VIDEOS.length; i++) {
      const w = wrapperRefs.current[i];
      if (w && w.getBoundingClientRect().top <= vh * 0.55) {
        next = i;
      }
    }

    setDesktopActiveIndex((prev) => (prev === next ? prev : next));
  }, []);

  useEffect(() => {
    computeDesktopActiveIndex();
    window.addEventListener('scroll', computeDesktopActiveIndex, { passive: true });
    window.addEventListener('resize', computeDesktopActiveIndex, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeDesktopActiveIndex);
      window.removeEventListener('resize', computeDesktopActiveIndex);
    };
  }, [computeDesktopActiveIndex]);

  useEffect(() => {
    desktopVideoRefs.current.forEach((vid, i) => {
      if (!vid || i === desktopActiveIndex) return;
      vid.pause();
      vid.muted = true;
    });

    if (desktopActiveIndex === null) return;

    const activeVid = desktopVideoRefs.current[desktopActiveIndex];
    if (activeVid) playWithAudioFallback(activeVid);
  }, [desktopActiveIndex]);

  // Mobile carousel visibility & active slide tracking
  useEffect(() => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setMobileInView(entry.isIntersecting),
      { threshold: 0.25 },
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  const handleMobileScroll = () => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;
    const slideWidth = carousel.scrollWidth / VIDEOS.length;
    const idx = Math.round(carousel.scrollLeft / slideWidth);
    setMobileActiveIndex(Math.max(0, Math.min(VIDEOS.length - 1, idx)));
  };

  useEffect(() => {
    mobileVideoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (mobileInView && i === mobileActiveIndex && window.innerWidth < 768) {
        playWithAudioFallback(vid);
      } else {
        vid.pause();
        vid.muted = true;
      }
    });
  }, [mobileInView, mobileActiveIndex]);

  // Unlock unmuted audio on first user gesture anywhere on the page
  useEffect(() => {
    const unlockAudio = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile && mobileInView) {
        const vid = mobileVideoRefs.current[mobileActiveIndex];
        if (vid) {
          vid.muted = false;
          vid.play().catch(() => {});
        }
      } else if (!isMobile && desktopActiveIndex !== null) {
        const vid = desktopVideoRefs.current[desktopActiveIndex];
        if (vid) {
          vid.muted = false;
          vid.play().catch(() => {});
        }
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [mobileInView, mobileActiveIndex, desktopActiveIndex]);

  return (
    <section
      id="moments"
      className="bg-[#0C0C0C] rounded-t-[24px] md:rounded-t-[60px] md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-14 sm:py-24 md:py-32"
      style={{ paddingBottom: 'max(3.5rem, env(safe-area-inset-bottom))' }}
    >
      <p className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-[0.3em] text-center mb-2 sm:mb-3">
        Moments
      </p>
      <h2
        className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-8 sm:mb-16 md:mb-28"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        In Motion
      </h2>

      {/* Mobile Swipeable Carousel with Scroll-Snap & Dot Indicators */}
      <div className="md:hidden">
        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-4 scrollbar-none"
        >
          {VIDEOS.map((video, index) => (
            <div
              key={video.id}
              className="w-[88vw] shrink-0 snap-center rounded-2xl border border-[#D7E2EA]/35 bg-[#0C0C0C] p-2.5"
            >
              <video
                ref={(el) => {
                  mobileVideoRefs.current[index] = el;
                }}
                src={video.src}
                poster={video.poster}
                playsInline
                loop
                preload="none"
                className="w-full aspect-[4/5] rounded-xl object-cover bg-black"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-2">
          {VIDEOS.map((v, i) => (
            <span
              key={v.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === mobileActiveIndex
                  ? 'w-6 bg-[#D7E2EA]'
                  : 'w-1.5 bg-[#D7E2EA]/35'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Sticky-Stacking Videos */}
      <div ref={containerRef} className="hidden md:block relative">
        {VIDEOS.map((video, index) => (
          <StickyVideoCard
            key={video.id}
            video={video}
            index={index}
            totalCards={VIDEOS.length}
            progress={scrollYProgress}
            wrapperRef={(el) => {
              wrapperRefs.current[index] = el;
            }}
            videoRef={(el) => {
              desktopVideoRefs.current[index] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
}
