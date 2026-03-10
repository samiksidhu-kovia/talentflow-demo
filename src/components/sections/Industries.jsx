import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Heart, DollarSign, FileText, Factory, Headphones } from 'lucide-react';

const industries = [
  { Icon: Cpu, title: 'Technology', desc: 'From early-stage startups to global enterprises — engineers, PMs, and tech leadership.' },
  { Icon: Heart, title: 'Healthcare', desc: 'Clinical and administrative staffing for hospitals, clinics, and integrated health systems.' },
  { Icon: DollarSign, title: 'Finance', desc: 'Analysts, advisors, and compliance experts for financial institutions of all sizes.' },
  { Icon: FileText, title: 'Administrative', desc: 'Executive assistants, office managers, and operational professionals who keep things running.' },
  { Icon: Factory, title: 'Manufacturing', desc: 'Floor supervisors, process engineers, and quality control specialists for production environments.' },
  { Icon: Headphones, title: 'Customer Support', desc: 'CX teams, support leads, and contact center professionals trained for performance.' },
];

export default function Industries() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section className="py-24 bg-[#161E2D]/25 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#00E676] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Sectors We Serve</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            Industries
          </h2>
          <p className="text-[#94A3B8]/60 text-xs uppercase tracking-[0.2em] mt-4">Hover to learn more about each sector</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#00E676]/5">
          {industries.map(({ Icon, title, desc }, i) => {
            const isActive = hoveredIndex === i;
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative p-10 transition-all duration-500 cursor-default overflow-hidden ${isActive ? 'bg-[#161E2D]' : 'bg-[#0A0F1A]'}`}
              >
                {/* Left border accent */}
                <div className={`absolute left-0 top-0 w-[2px] bg-[#00E676] transition-all duration-500 ${isActive ? 'h-full' : 'h-0'}`} />

                <div className={`w-12 h-12 border border-[#00E676]/20 flex items-center justify-center mb-6 transition-all ${isActive ? 'bg-[#00E676]/20' : 'bg-[#00E676]/10'}`}>
                  <Icon size={19} className="text-[#00E676]" />
                </div>

                <h3 className="text-lg font-black uppercase tracking-wider text-white mb-3">{title}</h3>

                <p className={`text-[#94A3B8] text-sm leading-relaxed overflow-hidden transition-all duration-500 ${isActive ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                  {desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}