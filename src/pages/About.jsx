import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Filter, Zap, CheckCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const approach = [
  { Icon: Search, num: '01', title: 'Sourcing', desc: 'We build a targeted talent map using our network, proprietary databases, and direct outreach, focused on passive candidates who aren\'t actively applying.' },
  { Icon: Filter, num: '02', title: 'Screening', desc: 'Every candidate goes through a structured 5-stage screening: skills assessment, background check, reference verification, culture fit evaluation, and motivation alignment.' },
  { Icon: Zap, num: '03', title: 'Matching', desc: 'We match on more than keywords. Our recruiters align candidate competencies, career trajectories, and working styles with your team\'s actual needs.' },
  { Icon: CheckCircle, num: '04', title: 'Placement', desc: 'We manage the offer process, guide both sides through negotiation, and provide 30-60-90 day check-ins to ensure the placement sticks.' },
];

const leadership = [
  { name: 'Alexandra Reyes', title: 'CEO & Co-Founder', bio: '20 years of executive recruiting across technology and finance. Former VP of Talent at two Fortune 500 companies.' },
  { name: 'Marcus Webb', title: 'COO & Co-Founder', bio: 'Built and scaled recruiting operations at three fast-growth startups. Expert in RPO design and talent operations.' },
  { name: 'Priya Okonkwo', title: 'VP of Recruiting', bio: 'Leads our team of 40+ industry-specialist recruiters. Former national practice director at a Big 4 consulting firm.' },
  { name: 'James Callahan', title: 'VP of Client Success', bio: 'Manages enterprise client relationships. 15 years ensuring placement quality and long-term employer partnerships.' },
];

export default function About() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/3 left-1/2 w-[700px] h-[500px] bg-[#00D2FF]/5 blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Our Story</span>
            <h1 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-8">
              About<br />TalentFlow
            </h1>
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              Founded in 2016, TalentFlow was built on a single conviction: the recruiting industry was broken. Too many agencies prioritized volume over quality, speed over fit, and commissions over outcomes.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="p-10 bg-[#161E2D] border border-[#00D2FF]/10"
          >
            <p className="text-white text-lg leading-relaxed mb-6">
              "We started TalentFlow because we'd been on both sides of bad hiring. We knew what it cost companies to make a wrong hire, and what it cost candidates to land in the wrong role."
            </p>
            <div>
              <div className="text-white font-black uppercase tracking-wider text-sm">Alexandra Reyes</div>
              <div className="text-[#00D2FF] font-mono text-xs mt-1">CEO & Co-Founder</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 px-6 bg-[#161E2D]/25">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-6">Our Philosophy</h2>
            <div className="space-y-5 text-[#94A3B8] text-base leading-relaxed">
              <p>We operate on a simple belief: the right hire changes everything. For a company, it unlocks growth. For a candidate, it changes the trajectory of their career. That's a responsibility we take seriously.</p>
              <p>That's why we reject the high-volume, spray-and-pray model. Instead, we invest deeply in understanding what "right" actually means, for each company, each role, each candidate, and we build our process around making that match with precision.</p>
              <p>Our recruiters are industry specialists, not generalists. They understand the technical landscape of the roles they fill, the culture dynamics of the companies they serve, and the career motivations of the candidates they represent.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-6">By The Numbers</h2>
            <div className="grid grid-cols-2 gap-px bg-white/5">
              {[
                { v: '10', s: 'Yrs', l: 'In Business' },
                { v: '40+', s: '', l: 'Expert Recruiters' },
                { v: '12', s: '', l: 'Industries Served' },
                { v: '92%', s: '', l: 'Retention at 1 Year' },
              ].map(({ v, s, l }) => (
                <div key={l} className="p-8 bg-[#0A0F1A]">
                  <div className="text-4xl font-black text-white tracking-tighter mb-1">{v}<span className="text-[#00D2FF] text-3xl">{s}</span></div>
                  <div className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-[0.2em]">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <span className="text-[#00E676] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">How We Work</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">Our Approach</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {approach.map(({ Icon, num, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 relative overflow-hidden"
              >
                <span className="absolute top-4 right-5 text-5xl font-black text-[#0A0F1A] group-hover:text-[#00D2FF]/8 transition-colors select-none leading-none">{num}</span>
                <div className="w-12 h-12 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center mb-6">
                  <Icon size={19} className="text-[#00D2FF]" />
                </div>
                <h3 className="text-base font-black uppercase tracking-wider text-white mb-3">{title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00D2FF] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 px-6 bg-[#161E2D]/25">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">The Team</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">Leadership</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {leadership.map(({ name, title, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500"
              >
                {/* Avatar placeholder */}
                <div className="w-14 h-14 bg-[#00D2FF]/10 border border-[#00D2FF]/20 flex items-center justify-center mb-6 group-hover:bg-[#00D2FF]/20 transition-all">
                  <span className="text-[#00D2FF] font-black text-xl">{name[0]}</span>
                </div>
                <h4 className="text-white font-black uppercase tracking-tight mb-1">{name}</h4>
                <p className="text-[#00D2FF] font-mono text-[10px] tracking-wider mb-4">{title}</p>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{bio}</p>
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
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white mb-6">Work With Our Recruiters</h2>
            <p className="text-[#94A3B8] text-lg mb-10 max-w-xl mx-auto">Get connected with an industry specialist who understands your hiring challenges.</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-xs transition-all"
            >
              Get In Touch <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}