import { BestGoalsSection } from './components/BestGoalsSection';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NextEditionSection } from './components/NextEditionSection';
import { OneLineSection } from './components/OneLineSection';
import { PixelFootballer } from './components/PixelFootballer';
import { PrizesSection } from './components/PrizesSection';
import { RegisterSection } from './components/RegisterSection';
import { RoadSection } from './components/RoadSection';
import { RulesSection } from './components/RulesSection';

export function App() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar />
      <main>
        <Hero />
        <PixelFootballer mode="dribble" />
        <CategoriesSection />
        <NextEditionSection />
        <RulesSection />
        <RoadSection />
        <PrizesSection />
        <BestGoalsSection />
        <OneLineSection />
        <RegisterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
