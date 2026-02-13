import HeroSection from '../sections/HeroSection';
import ImageSliderSection from '../sections/ImageSliderSection';
import SimulationPreviewSection from '../sections/SimulationPreviewSection';
import ComparisonSection from '../sections/ComparisonSection';

const LandingPage = () => {
  return (
    <div className="bg-black">
      <HeroSection />
      <ImageSliderSection />
      <SimulationPreviewSection />
      <ComparisonSection />
    </div>
  );
};

export default LandingPage;
