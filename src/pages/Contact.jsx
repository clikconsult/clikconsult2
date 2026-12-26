import { useState } from 'react';
import { Send, CheckCircle, MessageSquare, CalendarDays } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import CalendlyEmbed from '../components/CalendlyEmbed';

const services = [
  'Web Development',
  'Mobile App Development',
  'Desktop Application',
  'Web Automation',
  'Digital Marketing / SEO',
  'Google Ads / PPC',
  'Social Media Marketing',
  'Other / Not sure yet',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', budget: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('form'); // 'form' | 'calendar'

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
      } else {
        setError('Something went wrong. Please try again or email us directly.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-32">
      <SEO
        title="Contact Clikconsult | Get a Free Consultation"
        description="Get in touch with Clikconsult. We reply within 24 hours. Book a free consultation for web design, mobile apps, digital marketing, or automation services in Nigeria."
        path="/contact"
      />
      <section className="max-w-6xl mx-auto px-6 pb-12">
        <h1 className="section-heading mb-4">Tell us about your project</h1>
        <p className="text-muted text-lg max-w-xl">We’ll come back within 24 hours on business days with an honest assessment and next steps.</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 grid lg:grid-cols-3 gap-10">
        {/* Contact info, after the form on phones */}
        <dl className="order-2 lg:order-1 border-t border-ink/15 self-start">
          <div className="border-b border-ink/15 py-4">
            <dt className="font-semibold">Email</dt>
            <dd className="text-muted break-words"><a className="underline" href="mailto:contact@clikconsult.com.ng">contact@clikconsult.com.ng</a></dd>
          </div>
          <div className="border-b border-ink/15 py-4">
            <dt className="font-semibold">Call or WhatsApp</dt>
            <dd className="text-muted break-words"><a className="underline" href="tel:+2349038544515">+234 903 854 4515</a></dd>
          </div>
          <div className="border-b border-ink/15 py-4">
            <dt className="font-semibold">Office</dt>
            <dd className="text-muted break-words">10 Brook Street, Uyo, Akwa Ibom State. We also work remotely.</dd>
          </div>
          <div className="border-b border-ink/15 py-4">
            <dt className="font-semibold">Response time</dt>
            <dd className="text-muted break-words">Within 24 hours on business days.</dd>
          </div>
          <div className="border-b border-ink/15 py-4">
            <dt className="font-semibold">Free consultation</dt>
            <dd className="text-muted break-words">Not sure where to start? Book a free 30-minute discovery call.</dd>
          </div>
        </dl>

        {/* Form */}
        <div className="order-1 lg:order-2 lg:col-span-2">
          <Reveal delay={0.1}>
            <div className="bg-white border border-ink/15 rounded-lg p-5 md:p-10">
              {/* Tab switcher */}
              <div className="flex gap-2 mb-8 p-1 bg-ink/5 rounded-xl border border-ink/10 w-fit">
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'form' ? 'bg-primary text-white' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  <MessageSquare size={15} />
                  Send a message
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('calendar')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'calendar' ? 'bg-primary text-white' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  <CalendarDays size={15} />
                  Book a call
                </button>
              </div>

              {activeTab === 'calendar' ? (
                <CalendlyEmbed />
              ) : sent ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={32} className="text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-ink text-2xl mb-3">Message received!</h3>
                  <p className="text-ink/75 max-w-sm mx-auto">
                    Thank you for reaching out. We'll review your details and come back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-ink/75 text-xs mb-2 tracking-wide">Full name *</label>
                      <input
                        name="name"
                        required
                        value={form.name}
                        onChange={handle}
                        placeholder="Your full name"
                        className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink placeholder-ink/40 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-ink/75 text-xs mb-2 tracking-wide">Email address *</label>
                      <input
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handle}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink placeholder-ink/40 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-ink/75 text-xs mb-2 tracking-wide">Phone / WhatsApp</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handle}
                        placeholder="+234 800 000 000"
                        className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink placeholder-ink/40 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-ink/75 text-xs mb-2 tracking-wide">Service of interest *</label>
                      <select
                        name="service"
                        required
                        value={form.service}
                        onChange={handle}
                        className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink focus:outline-none focus:border-primary/50 transition-colors"
                      >
                        <option value="" className="bg-paper">Select a service...</option>
                        {services.map(s => (
                          <option key={s} value={s} className="bg-paper">{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-ink/75 text-xs mb-2 tracking-wide">Approximate budget</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handle}
                      className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink focus:outline-none focus:border-primary/50 transition-colors"
                    >
                      <option value="" className="bg-paper">Select a range...</option>
                      {['Under ₦200,000', '₦200,000 – ₦500,000', '₦500,000 – ₦1,000,000', '₦1,000,000 – ₦5,000,000', '₦5,000,000+', 'Not sure yet'].map(b => (
                        <option key={b} value={b} className="bg-paper">{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-ink/75 text-xs mb-2 tracking-wide">Tell us about your project *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handle}
                      placeholder="What are you trying to build or achieve? The more detail, the better."
                      className="w-full bg-white border border-ink/30 rounded-md px-4 py-3 text-sm text-ink placeholder-ink/40 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-red-700 text-sm text-center">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send message <Send size={16} />
                      </span>
                    )}
                  </button>

                  <p className="text-ink/65 text-xs text-center">
                    By submitting this form you agree to our privacy policy. We never share your information.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
