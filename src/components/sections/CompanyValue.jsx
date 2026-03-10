import { motion } from 'framer-motion';
import { Clock, Users, Target, Headphones } from 'lucide-react';

const advantages = [
  { Icon: Clock, title: 'Faster Hiring Timelines', desc: '10-day average placement vs. the 45+ day industry standard.' },
  { Icon: Users, title: 'Pre-Screened Candidates', desc: 'Every candidate clears our rigorous 5-stage vetting process before you see them.' },
  { Icon: Target, title: 'Industry-Specific Recruiters', desc: 'Specialists who deeply understand your sector and exactly what top talent looks like in it.' },
  { Icon: Headphones, title: 'Dedicated Account Managers', desc: 'One person who knows your business, your culture, and your hiring bar, from day one.' },
];

const NetworkGraphic = () => (
  <div className="relative w-full h-full flex items-center justify-center min-h-[360px]">
    <svg viewBox="0 0 420 380" className="w-full max-w-[420px]" fill="none">
      {/* Central hub */}
      <motion.circle cx={210} cy={190} r={28}
        stroke="#00D2FF" strokeWidth={1.5}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <circle cx={210} cy={190} r={8} fill="#00D2FF" opacity={0.9} />
      <motion.circle cx={210} cy={190} r={20}
        stroke="#00D2FF" strokeWidth={0.5} strokeDasharray="4 6"
        animate={{ rotate: 360 }}
        style={{ transformOrigin: '210px 190px' }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      {/* Satellite nodes */}
      {[
        [90, 80], [330, 70], [60, 260], [360, 260], [210, 50], [210, 340],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2={210} y2={190}
            stroke="#00D2FF" strokeWidth={0.6} opacity={0.18}
          />
          <motion.circle cx={cx} cy={cy} r={6}
            fill="none" stroke={i % 2 === 0 ? '#00D2FF' : '#00E676'}
            strokeWidth={1}
            animate={{ opacity: [0.3, 0.9, 0.3], r: [5, 7, 5] }}
            transition={{ duration: 2.5 + i * 0.3, delay: i * 0.5, repeat: Infinity }}
          />
          <circle cx={cx} cy={cy} r={2.5}
            fill={i % 2 === 0 ? '#00D2FF' : '#00E676'} opacity={0.7}
          />
        </g>
      ))}

      {/* Secondary connections */}
      {[[90, 80, 210, 50], [330, 70, 360, 260], [60, 260, 210, 340]].map(([x1, y1, x2, y2], i) => (
        <motion.line key={`sc-${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#00E676" strokeWidth={0.4}
          animate={{ opacity: [0.05, 0.25, 0.05] }}
          transition={{ duration: 4, delay: i * 0.8, repeat: Infinity }}
        />
      ))}
    </svg>

    {/* Overlay fade at edges */}
    <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1A]/20 via-transparent to-[#0A0F1A]/20 pointer-events-none" />
    <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A]/30 via-transparent to-[#0A0F1A]/30 pointer-events-none" />
  </div>
);

export default function CompanyValue() {
  return (
    <section className="py-24 bg-[#161E2D]/25">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Network graphic */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <NetworkGraphic />
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Why Us</span>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white leading-[0.92] mb-12">
              Why Companies Trust Us to Hire for Them
            </h2>

            <div className="space-y-6">
              {advantages.map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="w-10 h-10 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00D2FF]/20 transition-all mt-0.5">
                    <Icon size={15} className="text-[#00D2FF]" />
                  </div>
                  <div>
                    <h4 className="text-white font-black uppercase tracking-wider text-xs mb-1.5">{title}</h4>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}