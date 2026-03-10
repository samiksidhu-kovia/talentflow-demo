import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PipelineVisual = () => {
  const stages = [
    { label: 'Talent Discovery', count: 5 },
    { label: 'Candidate Screening', count: 4 },
    { label: 'Skill Matching', count: 3 },
    { label: 'Interview Coordination', count: 2 },
    { label: 'Placement', count: 1 },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-center gap-3">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-[#00D2FF]/5 blur-[80px] rounded-full pointer-events-none" />

      {stages.map((stage, i) => (
        <motion.div
          key={stage.label}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 + i * 0.18, duration: 0.7 }}
          className="relative flex items-center gap-4 p-4 bg-[#161E2D]/80 border border-[#00D2FF]/15 backdrop-blur-xl group hover:border-[#00D2FF]/40 transition-all duration-300"
        >
          {/* Step badge */}
          <div className="w-9 h-9 bg-[#00D2FF]/10 border border-[#00D2FF]/25 flex items-center justify-center flex-shrink-0">
            <span className="text-[#00D2FF] font-mono text-[10px] font-black">0{i + 1}</span>
          </div>

          {/* Stage label */}
          <span className="text-white text-sm font-bold uppercase tracking-wider flex-1">{stage.label}</span>

          {/* Animated dots */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: stage.count }).map((_, j) => (
              <motion.div
                key={j}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.1, 0.7] }}
                transition={{ duration: 2.2, delay: j * 0.35 + i * 0.4, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#00D2FF]"
              />
            ))}
          </div>

          {/* Connector to next */}
          {i < stages.length - 1 && (
            <div className="absolute left-[26px] -bottom-3 w-px h-3 bg-[#00D2FF]/30" />
          )}
        </motion.div>
      ))}

      {/* Placed badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="flex items-center gap-3 p-4 bg-[#00E676]/8 border border-[#00E676]/30 mt-1"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#00E676] animate-pulse flex-shrink-0" />
        <span className="text-[#00E676] font-mono text-xs font-black uppercase tracking-[0.25em]">
          Talent Placed, 10 Day Avg.
        </span>
      </motion.div>
    </div>
  );
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1A] pt-20">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#00D2FF]/6 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#00E676]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center py-20">
        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#00D2FF]/10 border border-[#00D2FF]/20 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em]">Now Placing Top Talent</span>
          </motion.div>

          <h1 className="text-6xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tighter text-white leading-[0.88] mb-8 uppercase">
            Find The<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] to-[#00E676]">Right</span><br />
            Talent<br />
            Faster.
          </h1>

          <p className="text-[#94A3B8] text-lg leading-relaxed max-w-lg mb-10">
            We help companies hire qualified candidates without the delays, guesswork, or endless resumes. Precision recruiting for the modern era.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-sm transition-all"
            >
              Hire Talent
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('candidates')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center justify-center gap-3 px-8 py-4 border border-[#94A3B8]/25 hover:border-[#00D2FF]/50 text-white font-black uppercase tracking-[0.2em] text-sm transition-all"
            >
              Find a Job
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Pipeline Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="hidden lg:block"
        >
          <PipelineVisual />
        </motion.div>
      </div>
    </section>
  );
}