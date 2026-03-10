import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import CredibilityStrip from '../components/sections/CredibilityStrip';
import HiringPipeline from '../components/sections/HiringPipeline';
import Industries from '../components/sections/Industries';
import TalentMarketplace from '../components/sections/TalentMarketplace';
import CandidateExperience from '../components/sections/CandidateExperience';
import CompanyValue from '../components/sections/CompanyValue';
import SuccessMetrics from '../components/sections/SuccessMetrics';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />
      <div id="hero"><Hero /></div>
      <CredibilityStrip />
      <div id="pipeline"><HiringPipeline /></div>
      <div id="industries"><Industries /></div>
      <div id="talent"><TalentMarketplace /></div>
      <div id="candidates"><CandidateExperience /></div>
      <CompanyValue />
      <SuccessMetrics />
      <Testimonials />
      <div id="cta"><CTASection /></div>
      <Footer />
    </div>
  );
}