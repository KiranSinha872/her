import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './sections/HeroSection';

const MarqueeSection = lazy(() =>
  import('./sections/MarqueeSection').then((m) => ({ default: m.MarqueeSection })),
);
const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const ServicesSection = lazy(() =>
  import('./sections/ServicesSection').then((m) => ({ default: m.ServicesSection })),
);
const ProjectsSection = lazy(() =>
  import('./sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#0C0C0C] min-h-[100svh]" style={{ overflowX: 'clip' }}>
        <HeroSection />
        <Suspense fallback={null}>
          <MarqueeSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
        </Suspense>
      </main>
    </MotionConfig>
  );
}

export default App;
