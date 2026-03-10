import { motion } from 'framer-motion';
import { ArrowRight, Code2, BarChart3, Headphones, Heart, TrendingUp, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const roles = [
  { Icon: Code2, title: 'Software Engineers', desc: 'Full-stack, backend, mobile, and cloud specialists ready to ship.', skills: 'React · Go · AWS · Python', count: '140+ Active' },
  { Icon: Layers, title: 'Project Managers', desc: 'Certified PMs with cross-functional leadership and delivery track records.', skills: 'Agile · Scrum · Jira · PMP', count: '65+ Active' },
  { Icon: Headphones, title: 'Customer Support', desc: 'CX specialists trained for high-volume, high-quality service delivery.', skills: 'Zendesk · Salesforce · CRM', count: '200+ Active' },
  { Icon: Heart, title: 'Healthcare Professionals', desc: 'Nurses, administrators, and clinical coordinators ready to serve.', skills: 'Epic · Clinical · Compliance', count: '90+ Active' },
  { Icon: BarChart3, title: 'Financial Analysts', desc: 'Risk modelers, strategic finance, and FP&A professionals.', skills: 'Excel · SAP · Bloomberg', count: '85+ Active' },
  { Icon: TrendingUp, title: 'Marketing Specialists', desc: 'Growth marketers, content creators, and brand strategists at scale.', skills: 'SEO · HubSpot · Analytics', count: '110+ Active' },
];

export default function TalentMarketplace() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-[#0A0F1A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Active Marketplace</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
              Browse<br />Talent
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(createPageUrl('Talent'))}
            className="group flex items-center gap-3 px-8 py-4 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-xs transition-all self-start md:self-auto"
          >
            Browse Available Talent
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {roles.map(({ Icon, title, desc, skills, count }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="group relative p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 cursor-default overflow-hidden"
            >
              {/* Top border fill on hover */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#00D2FF] to-[#00E676] group-hover:w-full transition-all duration-500" />

              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center group-hover:bg-[#00D2FF]/20 transition-all">
                  <Icon size={19} className="text-[#00D2FF]" />
                </div>
                <span className="text-[#00E676] font-mono text-[10px] font-black uppercase tracking-widest">{count}</span>
              </div>

              <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight">{title}</h4>
              <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">{desc}</p>
              <p className="font-mono text-[11px] text-[#00D2FF]/60 tracking-wider">{skills}</p>

              <div className="flex items-center gap-2 mt-6 text-xs font-bold text-white group-hover:text-[#00D2FF] transition-colors uppercase tracking-wider">
                Explore Talent
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}