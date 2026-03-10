import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const offices = [
  { city: 'New York', address: '350 Fifth Avenue, Suite 4100', state: 'New York, NY 10118', phone: '+1 (212) 555-0141' },
  { city: 'Chicago', address: '111 West Jackson Blvd, Suite 1700', state: 'Chicago, IL 60604', phone: '+1 (312) 555-0182' },
  { city: 'Austin', address: '515 Congress Avenue, Suite 1900', state: 'Austin, TX 78701', phone: '+1 (512) 555-0193' },
];

export default function Contact() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [form, setForm] = useState({ name: '', company: '', email: '', role: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/2 right-1/3 w-[600px] h-[400px] bg-[#00D2FF]/5 blur-[130px] pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00D2FF] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Get In Touch</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">Contact Us</h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Whether you're looking to hire or find your next opportunity, start here. We typically respond within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-px bg-white/5">
          {/* Form */}
          <div className="lg:col-span-3 p-12 bg-[#0A0F1A]">
            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8">Send Us a Message</h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <CheckCircle size={48} className="text-[#00E676] mb-6" />
                <h3 className="text-2xl font-black uppercase text-white mb-3">Message Received</h3>
                <p className="text-[#94A3B8] max-w-sm">A member of our team will reach out within one business day to schedule your consultation.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { id: 'name', label: 'Full Name', placeholder: 'Jane Smith', type: 'text' },
                    { id: 'company', label: 'Company', placeholder: 'Acme Corp', type: 'text' },
                  ].map(field => (
                    <div key={field.id}>
                      <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.id]}
                        onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                        required
                        className="w-full bg-[#161E2D] border border-white/8 hover:border-[#00D2FF]/30 focus:border-[#00D2FF]/60 text-white placeholder-[#94A3B8]/40 px-4 py-3.5 text-sm outline-none transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                      className="w-full bg-[#161E2D] border border-white/8 hover:border-[#00D2FF]/30 focus:border-[#00D2FF]/60 text-white placeholder-[#94A3B8]/40 px-4 py-3.5 text-sm outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-2">Role Hiring For</label>
                    <input
                      type="text"
                      placeholder="Senior Software Engineer"
                      value={form.role}
                      onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                      className="w-full bg-[#161E2D] border border-white/8 hover:border-[#00D2FF]/30 focus:border-[#00D2FF]/60 text-white placeholder-[#94A3B8]/40 px-4 py-3.5 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-2">Message</label>
                  <textarea
                    rows={6}
                    placeholder="Tell us about your hiring needs, timeline, and any specific requirements..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full bg-[#161E2D] border border-white/8 hover:border-[#00D2FF]/30 focus:border-[#00D2FF]/60 text-white placeholder-[#94A3B8]/40 px-4 py-3.5 text-sm outline-none transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#00D2FF] hover:bg-[#00E5FF] text-[#0A0F1A] font-black uppercase tracking-[0.2em] text-xs transition-all"
                >
                  Schedule Hiring Consultation
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 bg-[#161E2D]">
            <div className="p-10 border-b border-white/5">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <a href="mailto:contact@talentflow.io" className="flex items-center gap-3 text-[#94A3B8] hover:text-[#00D2FF] transition-colors group">
                  <Mail size={15} className="text-[#00D2FF]" />
                  <span className="text-sm">contact@talentflow.io</span>
                </a>
                <a href="tel:+18005554473" className="flex items-center gap-3 text-[#94A3B8] hover:text-[#00D2FF] transition-colors">
                  <Phone size={15} className="text-[#00D2FF]" />
                  <span className="text-sm">+1 (800) 555-HIRE</span>
                </a>
              </div>
            </div>

            <div className="p-10">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-6">Office Locations</h3>
              <div className="space-y-8">
                {offices.map(({ city, address, state, phone }) => (
                  <div key={city}>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={13} className="text-[#00D2FF]" />
                      <span className="text-white font-black text-xs uppercase tracking-[0.2em]">{city}</span>
                    </div>
                    <p className="text-[#94A3B8] text-sm ml-5 leading-relaxed">{address}<br />{state}</p>
                    <p className="text-[#94A3B8]/60 text-xs ml-5 mt-1 font-mono">{phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}