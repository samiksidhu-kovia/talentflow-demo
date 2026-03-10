import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="py-28 bg-[#00D2FF] relative overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#0A0F1A 1px, transparent 1px), linear-gradient(90deg, #0A0F1A 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }}
      />

      {/* Glow core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-[#00E5FF]/25 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-[#0A0F1A] mb-6 leading-[0.88]">
            Build Your Team With the Right Talent.
          </h2>
          <p className="text-[#0A0F1A]/65 text-lg mb-14 leading-relaxed max-w-xl mx-auto">
            Whether you're scaling fast or making a key hire, we have the network, the process, and the expertise to deliver the right person — fast.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Talent'))}
              className="group flex items-center justify-center gap-3 px-10 py-5 bg-[#0A0F1A] hover:bg-[#161E2D] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
            >
              Hire Talent
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group flex items-center justify-center gap-3 px-10 py-5 border-2 border-[#0A0F1A] hover:bg-[#0A0F1A]/10 text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-xs transition-all"
            >
              Submit Your Resume
              <Send size={13} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}