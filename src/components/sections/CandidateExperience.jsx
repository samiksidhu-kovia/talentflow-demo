import { motion } from 'framer-motion';
import { Target, BookOpen, Building2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const benefits = [
  {
    Icon: Target,
    title: 'Personalized Job Matching',
    desc: "We go beyond keywords. Our recruiters take time to understand your skills, ambitions, and what makes you thrive, then match you accordingly.",
  },
  {
    Icon: BookOpen,
    title: 'Career Coaching',
    desc: 'Resume optimization, interview prep, and salary negotiation guidance from industry specialists who know what hiring managers actually want.',
  },
  {
    Icon: Building2,
    title: 'Access to Top Employers',
    desc: 'Exclusive roles at leading companies across tech, healthcare, finance, and more, many of which are never publicly posted.',
  },
];

export default function CandidateExperience() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-[#0A0F1A] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00E676]/4 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-[#00E676] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">For Candidates</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[0.9] mb-6">
            Looking for Your<br />Next Opportunity?
          </h2>
          <p className="text-[#94A3B8] text-lg leading-relaxed">
            We work for you. Our candidate-first approach means you get dedicated support from first contact to your first day on the job.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#00E676]/5 mb-12">
          {benefits.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.13 }}
              className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500"
            >
              <div className="w-12 h-12 bg-[#00E676]/10 border border-[#00E676]/20 flex items-center justify-center mb-6 group-hover:bg-[#00E676]/20 transition-all">
                <Icon size={19} className="text-[#00E676]" />
              </div>
              <h3 className="text-base font-black uppercase tracking-wider text-white mb-3">{title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(createPageUrl('Talent'))}
          className="group flex items-center gap-3 px-8 py-4 border border-[#00E676]/35 hover:border-[#00E676] text-[#00E676] font-black uppercase tracking-[0.2em] text-xs transition-all"
        >
          View Open Positions
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  );
}