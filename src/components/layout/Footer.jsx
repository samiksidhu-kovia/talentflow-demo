import { Zap, Linkedin, Twitter, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', page: 'About' },
      { label: 'Our Story', page: 'About' },
      { label: 'Leadership', page: 'About' },
      { label: 'Careers', page: null },
      { label: 'Press', page: null },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Permanent Placement', page: 'Services' },
      { label: 'Contract Staffing', page: 'Services' },
      { label: 'Executive Search', page: 'Services' },
      { label: 'RPO Solutions', page: 'Services' },
      { label: 'Consulting', page: 'Services' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Technology', page: null },
      { label: 'Healthcare', page: null },
      { label: 'Finance', page: null },
      { label: 'Manufacturing', page: null },
      { label: 'Administrative', page: null },
    ],
  },
  {
    title: 'Candidates',
    links: [
      { label: 'Browse Jobs', page: 'Talent' },
      { label: 'Submit Resume', page: 'Contact' },
      { label: 'Interview Prep', page: 'Talent' },
      { label: 'Salary Guide', page: null },
      { label: 'Career Resources', page: null },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'contact@talentflow.io', page: 'Contact' },
      { label: '+1 (800) 555-HIRE', page: null },
      { label: 'New York, NY', page: 'Contact' },
      { label: 'Chicago, IL', page: 'Contact' },
      { label: 'Austin, TX', page: 'Contact' },
    ],
  },
];

const ticker = [
  'New York · Senior Engineer · Placed Mar 2026',
  'Chicago · Financial Analyst · Placed Mar 2026',
  'Austin · Product Manager · Placed Feb 2026',
  'Seattle · Healthcare Admin · Placed Feb 2026',
  'Boston · Data Scientist · Placed Jan 2026',
  'Denver · DevOps Engineer · Placed Jan 2026',
  'Miami · Customer Success · Placed Mar 2026',
  'LA · UX Designer · Placed Feb 2026',
  'Phoenix · Operations Lead · Placed Jan 2026',
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1A] border-t border-white/5">
      {/* Data wash ticker */}
      <div className="border-b border-white/5 py-3 overflow-hidden">
        <div className="flex gap-16 whitespace-nowrap" style={{ animation: 'marquee 35s linear infinite' }}>
          {[...ticker, ...ticker, ...ticker].map((item, i) => (
            <span key={i} className="text-[#94A3B8]/25 text-[10px] font-mono uppercase tracking-[0.2em] flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Logo */}
        <Link to={createPageUrl('Home')} className="flex items-center gap-2.5 mb-16 w-fit">
          <div className="w-8 h-8 bg-[#00D2FF] flex items-center justify-center">
            <Zap size={15} className="text-[#0A0F1A]" fill="#0A0F1A" />
          </div>
          <span className="text-white font-black text-lg tracking-tight uppercase">TalentFlow</span>
        </Link>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
          {columns.map(col => (
            <div key={col.title}>
              <h5 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-6">{col.title}</h5>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    {link.page ? (
                      <Link to={createPageUrl(link.page)} className="text-[#94A3B8] hover:text-white text-sm transition-colors leading-relaxed">
                        {link.label}
                      </Link>
                    ) : (
                      <span className="text-[#94A3B8] text-sm leading-relaxed cursor-default">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-[#94A3B8]/60 text-xs tracking-wide">© 2026 TalentFlow. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Linkedin, href: 'https://linkedin.com' },
              { Icon: Twitter, href: 'https://x.com' },
              { Icon: Github, href: 'https://github.com' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-8 h-8 border border-white/8 hover:border-[#00D2FF]/50 flex items-center justify-center text-[#94A3B8]/60 hover:text-[#00D2FF] transition-all">
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}