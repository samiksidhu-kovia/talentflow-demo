import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Layers, Headphones, Heart, BarChart3, TrendingUp, Users, Network, Handshake } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const roles = [
  {
    Icon: Code2,
    title: 'Software Engineers',
    desc: 'Full-stack, backend, frontend, mobile, and cloud engineers across all major stacks.',
    skills: ['React', 'Node.js', 'Python', 'Go', 'AWS', 'Kubernetes'],
    levels: ['Mid-Level', 'Senior', 'Staff', 'Principal'],
    count: '140+ Active',
    accent: '#00D2FF',
  },
  {
    Icon: Layers,
    title: 'Project Managers',
    desc: 'PMP-certified and Agile PMs with track records of on-time, on-budget delivery.',
    skills: ['Agile', 'Scrum', 'Jira', 'Confluence', 'Stakeholder Mgmt'],
    levels: ['Junior PM', 'Senior PM', 'Program Manager', 'Director'],
    count: '65+ Active',
    accent: '#00E676',
  },
  {
    Icon: Headphones,
    title: 'Customer Support',
    desc: 'CX specialists, team leads, and operations managers built for scale.',
    skills: ['Zendesk', 'Salesforce', 'Intercom', 'CSAT', 'Queue Mgmt'],
    levels: ['Tier 1', 'Tier 2', 'Team Lead', 'CX Manager'],
    count: '200+ Active',
    accent: '#00D2FF',
  },
  {
    Icon: Heart,
    title: 'Healthcare Professionals',
    desc: 'Nurses, clinical coordinators, medical admin, and allied health professionals.',
    skills: ['Epic', 'Cerner', 'HL7', 'ICD-10', 'Clinical Workflows'],
    levels: ['CNA', 'LPN', 'RN', 'NP', 'Clinical Manager'],
    count: '90+ Active',
    accent: '#00E676',
  },
  {
    Icon: BarChart3,
    title: 'Financial Analysts',
    desc: 'FP&A, risk modeling, strategic finance, and investment professionals.',
    skills: ['Excel', 'SAP', 'Bloomberg', 'SQL', 'Financial Modeling'],
    levels: ['Analyst', 'Senior Analyst', 'Manager', 'Director'],
    count: '85+ Active',
    accent: '#00D2FF',
  },
  {
    Icon: TrendingUp,
    title: 'Marketing Specialists',
    desc: 'Growth marketers, content strategists, performance marketers, and brand leads.',
    skills: ['HubSpot', 'Google Ads', 'SEO', 'Analytics', 'Copywriting'],
    levels: ['Specialist', 'Manager', 'Director', 'VP Marketing'],
    count: '110+ Active',
    accent: '#00E676',
  },
];

const networkStats = [
  { Icon: Users, value: '10,000+', label: 'Professionals in Network' },
  { Icon: Network, value: '65%', label: 'Passive Candidates' },
  { Icon: Handshake, value: '30+', label: 'Recruiter Partnerships' },
];

export default function Talent() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#00E676 1px, transparent 1px), linear-gradient(90deg, #00E676 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] bg-[#00E676]/5 blur-[130px] pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00E676] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Active Marketplace</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">
              Explore<br />Available<br />Talent
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Browse our pre-screened talent pool. Every professional in our marketplace has been through our rigorous 5-stage vetting process.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Role Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {roles.map(({ Icon, title, desc, skills, levels, count, accent }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(to right, ${accent}, ${accent === '#00D2FF' ? '#00E676' : '#00D2FF'})` }}
                />

                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 flex items-center justify-center border transition-all group-hover:bg-opacity-30"
                    style={{ background: `${accent}10`, borderColor: `${accent}25` }}>
                    <Icon size={19} style={{ color: accent }} />
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase tracking-widest" style={{ color: accent }}>{count}</span>
                </div>

                <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight">{title}</h4>
                <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">{desc}</p>

                <div className="mb-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/60 mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/8 text-[#94A3B8] text-[10px] font-mono">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/60 mb-2">Levels</p>
                  <div className="flex flex-wrap gap-1.5">
                    {levels.map(l => (
                      <span key={l} className="px-2 py-0.5 text-[10px] font-mono border" style={{ borderColor: `${accent}30`, color: accent }}>{l}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-6 text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all" style={{ color: accent }}>
                  Request Talent <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Network */}
      <section className="py-24 px-6 bg-[#161E2D]/35">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Scale</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">Our Talent Network</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {networkStats.map(({ Icon, value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 bg-[#0A0F1A] text-center"
              >
                <Icon size={24} className="text-[#00D2FF] mx-auto mb-6 opacity-60" />
                <div className="text-5xl font-black text-white tracking-tighter mb-2">{value}</div>
                <div className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-[0.25em]">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#0A0F1A] relative overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00D2FF]/6 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white mb-6">Ready to Request Candidates?</h2>
            <p className="text-[#94A3B8] text-lg mb-10 max-w-xl mx-auto">Tell us the role and we'll have a curated shortlist in your inbox within 5 business days.</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-xs transition-all"
            >
              Request Candidates <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}