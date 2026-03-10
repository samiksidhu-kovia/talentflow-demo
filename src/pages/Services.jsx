import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Users, FileText, Star, RefreshCw, Lightbulb } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const services = [
  {
    Icon: Users,
    title: 'Permanent Placement',
    description: 'Full-cycle recruiting for direct-hire roles across all seniority levels. We own the search from job brief to signed offer, your team only meets candidates worth your time.',
    benefits: ['Pre-screened, interview-ready candidates', 'Dedicated recruiter per search', '90-day replacement guarantee', 'Salary benchmarking included'],
    process: 'We start with a deep-dive brief, build a targeted sourcing strategy, screen applicants through our 5-stage process, and present a curated shortlist, typically within 5 business days.',
    accent: '#00D2FF',
  },
  {
    Icon: RefreshCw,
    title: 'Contract Staffing',
    description: 'Flexible talent for project-based needs, peak periods, or interim gaps. Access skilled professionals quickly without the overhead of full-time hires.',
    benefits: ['On-demand talent in 48–72 hours', 'Flexible contract terms', 'Full HR and payroll management', 'Convert to permanent at any time'],
    process: 'We maintain a bench of pre-vetted contract professionals across all major disciplines. Once we receive a brief, our team activates matching candidates within 24 hours.',
    accent: '#00E676',
  },
  {
    Icon: Star,
    title: 'Executive Search',
    description: 'Retained search for C-suite, VP, and Director-level roles. Discreet, thorough, and built for critical leadership hires that define your company\'s trajectory.',
    benefits: ['Confidential nationwide search', 'Market mapping and competitor analysis', 'Executive assessment included', 'Board-level communication throughout'],
    process: 'We conduct a comprehensive market analysis, identify passive candidates through deep network outreach, assess leadership competencies, and manage the entire process with strict confidentiality.',
    accent: '#00D2FF',
  },
  {
    Icon: FileText,
    title: 'RPO, Recruitment Process Outsourcing',
    description: 'End-to-end or modular recruiting process outsourcing. We embed into your organization as a seamless extension of your internal talent team.',
    benefits: ['Scalable recruiter capacity', 'Consistent hiring process', 'ATS and HRIS integration', 'Real-time pipeline reporting'],
    process: 'After a process audit, we design and implement a recruiting workflow tailored to your brand, culture, and hiring velocity, then run it as your team.',
    accent: '#00E676',
  },
  {
    Icon: Lightbulb,
    title: 'Consulting',
    description: 'Strategic talent advisory for companies building or restructuring their hiring infrastructure. From employer branding to compensation strategy, we advise on the full talent lifecycle.',
    benefits: ['Compensation benchmarking', 'Employer brand positioning', 'Interview process design', 'Talent market insights'],
    process: 'We audit your current talent acquisition function, identify gaps and opportunities, and deliver an actionable roadmap, with the option for ongoing advisory support.',
    accent: '#00D2FF',
  },
];

export default function Services() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/2 left-1/3 w-[600px] h-[400px] bg-[#00D2FF]/5 blur-[130px] pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">What We Offer</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">
              Our<br />Services
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Five specialized service lines built around one goal: placing the right talent faster than anyone else in the market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-px">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group grid lg:grid-cols-3 gap-px bg-white/5"
            >
              {/* Left: Header */}
              <div className="p-10 bg-[#161E2D] group-hover:bg-[#1A2438] transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full transition-all duration-500" style={{ background: svc.accent }} />
                <div className="w-12 h-12 flex items-center justify-center mb-6 border transition-all duration-300"
                  style={{ background: `${svc.accent}10`, borderColor: `${svc.accent}25` }}>
                  <svc.Icon size={19} style={{ color: svc.accent }} />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-4">{svc.title}</h2>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{svc.description}</p>
              </div>

              {/* Middle: Benefits */}
              <div className="p-10 bg-[#0A0F1A]">
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-6">Key Benefits</h4>
                <ul className="space-y-3">
                  {svc.benefits.map(b => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: svc.accent }} />
                      <span className="text-white text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Process */}
              <div className="p-10 bg-[#0A0F1A]">
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-6">How It Works</h4>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{svc.process}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#00D2FF] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#0A0F1A 1px, transparent 1px), linear-gradient(90deg, #0A0F1A 1px, transparent 1px)`, backgroundSize: '44px 44px' }}
        />
        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-[#0A0F1A] mb-6">Start Hiring Faster</h2>
            <p className="text-[#0A0F1A]/65 text-lg mb-10 max-w-xl mx-auto">Tell us who you need. We'll have qualified candidates in front of you within days, not months.</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Talent'))}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#0A0F1A] hover:bg-[#161E2D] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
            >
              Hire Talent <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}