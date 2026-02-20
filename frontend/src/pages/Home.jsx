import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { AboutSection } from '../components/home/AboutSection';

export default function Home() {
  return (
    <main data-testid="home-page">
      <HeroSlideshow />
      <AboutSection />
    </main>
  );
}
