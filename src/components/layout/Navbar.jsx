import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const navItems = [
  { label: 'Services', type: 'page', page: 'Services' },
  { label: 'Industries', type: 'anchor', anchor: 'industries' },
  { label: 'Talent', type: 'page', page: 'Talent' },
  { label: 'About', type: 'page', page: 'About' },
  { label: 'Contact', type: 'page', page: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (item) => {
    setIsOpen(false);
    if (item.type === 'page') {
      navigate(createPageUrl(item.page));
    } else if (item.type === 'anchor') {
      if (location.pathname === '/' || location.pathname.includes('Home')) {
        const el = document.getElementById(item.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(createPageUrl('Home') + '#' + item.anchor);
      }
    }
  };

  const handleCTA = (anchor) => {
    setIsOpen(false);
    if (location.pathname === '/' || location.pathname.includes('Home')) {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(createPageUrl('Home') + '#' + anchor);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0A0F1A]/90 backdrop-blur-xl border-b border-white/5' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to={createPageUrl('Home')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#00D2FF] flex items-center justify-center">
            <Zap size={15} className="text-[#0A0F1A]" fill="#0A0F1A" />
          </div>
          <span className="text-white font-black text-lg tracking-tight uppercase">TalentFlow</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <button
              key={item.label}
              onClick={() => handleNav(item)}
              className="text-[#94A3B8] hover:text-white transition-colors text-xs font-bold uppercase tracking-[0.2em]"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleCTA('candidates')}
            className="px-5 py-2.5 text-[#00D2FF] border border-[#00D2FF]/30 hover:border-[#00D2FF] text-xs font-bold uppercase tracking-[0.2em] transition-all"
          >
            Find a Job
          </button>
          <button
            onClick={() => handleCTA('cta')}
            className="px-5 py-2.5 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] text-xs font-bold uppercase tracking-[0.2em] transition-all"
          >
            Hire Talent
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#161E2D] border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map(item => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item)}
                  className="text-left text-[#94A3B8] hover:text-white text-xs font-bold uppercase tracking-[0.2em] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                <button onClick={() => handleCTA('candidates')} className="py-3 text-[#00D2FF] border border-[#00D2FF]/30 text-xs font-bold uppercase tracking-[0.2em]">Find a Job</button>
                <button onClick={() => handleCTA('cta')} className="py-3 bg-[#00D2FF] text-[#0A0F1A] text-xs font-bold uppercase tracking-[0.2em]">Hire Talent</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}