import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    company: 'NovaTech Solutions',
    role: 'VP of Engineering',
    quote: "We went from a months-long hiring struggle to placing three senior engineers in under two weeks. TalentFlow's process is genuinely different, they actually understood what we needed.",
  },
  {
    name: 'Marcus Chen',
    company: 'Meridian Health Group',
    role: 'Director of Operations',
    quote: "In healthcare, quality placements matter enormously. Every candidate TalentFlow sent us was pre-screened, culturally aligned, and ready to contribute from day one.",
  },
  {
    name: 'Priya Okafor',
    company: 'Apex Financial Group',
    role: 'Head of Talent Acquisition',
    quote: "The dedicated account manager model is what sets them apart. Having one person who knows our team dynamics and hiring bar made every conversation instantly productive.",
  },
  {
    name: 'Jake Thurston',
    company: 'BuildRight Manufacturing',
    role: 'HR Director',
    quote: "We needed specialized manufacturing talent fast. TalentFlow delivered a shortlist of 5 candidates in 72 hours, all qualified, all vetted. Three are still with us two years later.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(i => (i + 1) % testimonials.length);

  return (
    <section className="py-24 bg-[#161E2D]/35">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Client Stories</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            What Our Clients<br />Are Saying
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-3 gap-px bg-[#00D2FF]/5"
            >
              {/* Main quote */}
              <div className="lg:col-span-2 p-12 bg-[#0A0F1A]">
                {/* Large quote mark */}
                <div className="text-[#00D2FF]/15 font-black text-[120px] leading-none mb-2 select-none">"</div>
                <blockquote className="text-2xl lg:text-3xl text-white font-light leading-relaxed mb-10 -mt-8">
                  {testimonials[current].quote}
                </blockquote>
                <div>
                  <div className="text-white font-black uppercase tracking-wider text-sm">{testimonials[current].name}</div>
                  <div className="text-[#00D2FF] font-mono text-xs mt-1 tracking-wider">
                    {testimonials[current].role} · {testimonials[current].company}
                  </div>
                </div>
              </div>

              {/* Sidebar list */}
              <div className="hidden lg:flex flex-col gap-px bg-[#00D2FF]/5">
                {testimonials.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`flex-1 p-6 text-left transition-all duration-300 ${
                      i === current ? 'bg-[#161E2D]' : 'bg-[#0A0F1A] hover:bg-[#161E2D]/50'
                    }`}
                  >
                    <div className={`text-xs font-black uppercase tracking-wider mb-1 ${i === current ? 'text-[#00D2FF]' : 'text-[#94A3B8]'}`}>
                      {t.name}
                    </div>
                    <div className="text-[#94A3B8] text-[11px] tracking-wide">{t.company}</div>
                    {i === current && <div className="w-6 h-[2px] bg-[#00D2FF] mt-2" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-11 h-11 border border-white/10 hover:border-[#00D2FF]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#00D2FF] transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 border border-white/10 hover:border-[#00D2FF]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#00D2FF] transition-all"
            >
              <ChevronRight size={18} />
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-2 ml-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-[2px] transition-all duration-300 ${i === current ? 'w-8 bg-[#00D2FF]' : 'w-2 bg-[#94A3B8]/25 hover:bg-[#94A3B8]/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}