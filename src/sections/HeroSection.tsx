import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';

const MOBILE_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Moments', href: '#moments' },
  { label: 'Contact', href: 'mailto:hello@dikshaa.studio' },
];

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <section
      className="min-h-[100svh] sm:h-[100svh] flex flex-col justify-between relative"
      style={{ overflowX: 'clip' }}
    >
      {/* Mobile Compact Hamburger Header */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-end px-5 pb-2"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#D7E2EA] rounded-full bg-[#0C0C0C]/75 backdrop-blur-md border border-white/10 active:scale-95 active:bg-white/10 transition-transform"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile Full-Screen Nav Overlay */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-0 z-30 bg-[#0C0C0C]/95 backdrop-blur-md flex flex-col items-center justify-center gap-5 px-6"
          style={{
            paddingTop: 'env(safe-area-inset-top)',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          {MOBILE_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#D7E2EA] font-medium uppercase tracking-widest text-2xl min-h-[48px] px-6 flex items-center justify-center active:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {/* Desktop Blank Navbar Spacer (unchanged) */}
      <div className="hidden md:block relative z-20" aria-hidden="true">
        <nav
          className="px-6 md:px-10 pt-6 md:pt-8 min-h-[76px]"
          style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}
        />
      </div>

      {/* Hero Heading — order-2 on mobile (after portrait), top on sm+ */}
      <div className="order-2 sm:order-none overflow-hidden relative z-0 pt-2 sm:pt-14 md:pt-0 px-5 md:px-8">
        <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.95] sm:leading-none whitespace-normal sm:whitespace-nowrap w-full text-center text-[clamp(2.25rem,12vw,3.5rem)] sm:text-[12.2vw] md:text-[13vw] lg:text-[13.4vw] mt-0 sm:mt-2 md:mt-0 select-none">
          Hi, i&apos;m{' '}
          <span className="block sm:inline">dikshaa</span>
        </h1>
      </div>

      {/* Living Portrait — order-1 on mobile (first), centered overlay on sm+ */}
      <div className="order-1 sm:order-none pt-16 pb-2 sm:pt-0 sm:pb-0 w-full flex items-center justify-center relative sm:contents">
        <div className="hero-portrait-wrap" id="magnetWrap">
          <div
            className="hero-portrait-inner fade-in"
            id="magnetInner"
            style={{ '--fade-y': '30px' } as React.CSSProperties}
            data-delay="600"
          >
            <img
              id="faceFallback"
              width={512}
              height={512}
              decoding="async"
              {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_040619_2f6f349e-a4a7-40db-8e9b-03b6acd8b99a.png&w=512&q=80"
              alt="Portrait of Dikshaa"
            />
              <canvas id="faceGl" aria-hidden="true" />
              <div id="faceProps" aria-hidden="true">
                <svg id="faceFly" viewBox="0 0 32 32">
                  <path
                    className="wing"
                    d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z"
                  />
                  <path
                    className="wing r"
                    d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z"
                  />
                  <ellipse cx="16" cy="19.500" rx="4" ry="6.500" />
                  <circle cx="16" cy="11.500" r="3.300" />
                </svg>
                <svg id="faceHand" viewBox="0 0 32 32">
                  <path
                    className="open"
                    d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z"
                  />
                  <path
                    className="grab"
                    d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z"
                  />
                </svg>
              </div>
            </div>
        </div>
      </div>

      {/* Bottom Bar — order-3 on mobile (tagline then CTA) */}
      <div
        className="order-3 sm:order-none flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:items-end px-5 sm:px-6 md:px-10 pt-3 sm:pt-0 relative z-20 sm:mt-auto"
        style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
      >
        <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-relaxed text-[15px] sm:text-[clamp(0.875rem,1.4vw,1.5rem)] max-w-[32ch] sm:max-w-[240px] md:max-w-[290px] text-center sm:text-left mx-auto sm:mx-0">
          An aspiring legal professional driven by justice, integrity, and the power of advocacy.
        </p>

        <div className="w-full max-w-[320px] sm:w-auto sm:max-w-none">
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
