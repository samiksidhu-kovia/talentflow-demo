import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Building2, TrendingUp, Clock } from 'lucide-react';

function useCounter(target, isActive, duration = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (frame >= totalFrames) {
        setCount(target);
        clearInterval(timer);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isActive, target, duration]);

  return count;
}

const MetricCard = ({ Icon, value, suffix, label, delay, color = '#00D2FF' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useCounter(value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="relative p-10 bg-[#161E2D] border border-white/5 overflow-hidden group hover:border-[#00D2FF]/20 transition-all duration-500"
    >
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: `${color}08` }}
      />

      <Icon size={22} className="mb-6 opacity-50" style={{ color }} />

      <div className="text-6xl font-black text-white tracking-tighter mb-2 leading-none">
        {count}
        <span style={{ color }} className="text-5xl">{suffix}</span>
      </div>

      <div className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-[0.25em]">{label}</div>
    </motion.div>
  );
};

export default function SuccessMetrics() {
  return (
    <section className="py-24 bg-[#0A0F1A] relative overflow-hidden">
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#00E676] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">By The Numbers</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            Results That<br />Speak Volumes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          <MetricCard Icon={Users} value={3000} suffix="+" label="Candidates Placed" delay={0} color="#00D2FF" />
          <MetricCard Icon={Building2} value={150} suffix="+" label="Companies Served" delay={0.1} color="#00E676" />
          <MetricCard Icon={TrendingUp} value={92} suffix="%" label="Placement Success Rate" delay={0.2} color="#00D2FF" />
          <MetricCard Icon={Clock} value={10} suffix=" Days" label="Avg. Hiring Time" delay={0.3} color="#00E676" />
        </div>
      </div>
    </section>
  );
}