import HeroSection from '@/components/home/HeroSection';
import AboutSummary from '@/components/home/AboutSummary';
import ServicesSummary from '@/components/home/ServicesSummary';
import ProjectsSummary from '@/components/home/ProjectsSummary';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import CostCalculator from '@/components/home/CostCalculator';

const Index = () => {
  return (
    <main>
      <HeroSection />
      <AboutSummary />
      <ServicesSummary />
      <ProjectsSummary />
      <WhyChooseUs />
      <CostCalculator />
    </main>
  );
};

export default Index;
