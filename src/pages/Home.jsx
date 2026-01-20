import Hero from '../components/sections/Hero';
import ServicesPreview from '../components/sections/ServicesPreview';
import AboutPreview from '../components/sections/AboutPreview';
import PortfolioPreview from '../components/sections/PortfolioPreview';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <PortfolioPreview />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
