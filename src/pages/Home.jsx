import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import CaseStudies from '../components/CaseStudies';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <Process />
      <CaseStudies />
      <CTA />
    </div>
  );
};

export default Home;
