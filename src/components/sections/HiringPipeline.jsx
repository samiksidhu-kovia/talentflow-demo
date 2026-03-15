import { motion } from 'framer-motion';
import { Search, Filter, Zap, Calendar, CheckCircle } from 'lucide-react';

const steps = [
  {
    num: '01',
    Icon: Search,
    title: 'Talent Discovery',
    desc: 'We source candidates from our curated network, targeted job boards, and proactive outreach campaigns built for speed.',
  },
  {
    num: '02',
    Icon: Filter,
    title: 'Candidate Screening',
    desc: 'Multi-stage screening: skill assessments, background checks, and culture fit analysis before you see a single resume.',
  },
  {
    num: '03',
    Icon: Zap,
    title: 'Skill Matching',
    desc: 'Our matching process aligns candidate competencies precisely with your role requirements, no guesswork.',
  },
  {
    num: '04',
    Icon: Calendar,
    title: 'Interview Coordination',
    desc: 'We manage scheduling, prep candidates, and coordinate feedback loops so your team stays focused.',
  },
  {
    num: '05',
    Icon: CheckCircle,
    title: 'Placement',
    desc: 'Successful onboarding with 30-60-90 day follow-up support to ensure lasting success for both sides.',
  },
];

export default function HiringPipeline() {
  return (
    <section className="py-24 bg-[#0A0F1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">The Process</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            The Hiring<br />Pipeline
          </h2>
        </motion.div>
      </div>

      {/* Grid cards */}
      <div className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-[52px] left-[52px] h-px bg-gradient-to-r from-[#00D2FF]/50 via-[#00D2FF]/20 to-transparent pointer-events-none"
            style={{ width: `calc(100% - 100px)` }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative p-8 bg-[#161E2D] border border-[#00D2FF]/10 hover:border-[#00D2FF]/35 transition-all duration-400 cursor-default overflow-hidden"
            >
              {/* Ghost number */}
              <span className="absolute top-4 right-5 text-3xl md:text-5xl font-black text-[#0A0F1A] group-hover:text-[#00D2FF]/8 transition-colors leading-none select-none">
                {step.num}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center mb-7 group-hover:bg-[#00D2FF]/20 transition-all">
                <step.Icon size={19} className="text-[#00D2FF]" />
              </div>

              <h3 className="text-xs md:text-base font-black uppercase tracking-wider text-white mb-3">{step.title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{step.desc}</p>

              {/* Bottom fill */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#00D2FF] to-[#00E676] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}