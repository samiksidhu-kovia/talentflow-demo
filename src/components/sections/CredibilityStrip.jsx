import { motion } from 'framer-motion';
import { Building2, Users, Globe, Award } from 'lucide-react';

const stats = [
  { icon: Building2, value: '150+', label: 'Companies Served' },
  { icon: Users, value: '3,000+', label: 'Candidates Placed' },
  { icon: Globe, value: '12', label: 'Industries Supported' },
  { icon: Award, value: '10 Yrs', label: 'Years of Experience' },
];

export default function CredibilityStrip() {
  return (
    <div className="border-y border-white/5 bg-[#161E2D]/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center flex-shrink-0">
                <Icon size={17} className="text-[#00D2FF]" />
              </div>
              <div>
                <div className="text-white font-black text-2xl leading-none tracking-tight">{value}</div>
                <div className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-[0.2em] mt-1">{label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}