import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, DollarSign, MessageCircle, Shield, Globe2, Star } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const services = [
  { label: 'Web Development', desc: 'React, Next.js, full-stack web apps', path: '/services/web-development' },
  { label: 'Mobile App Development', desc: 'iOS, Android, React Native, Flutter', path: '/services/mobile-apps' },
  { label: 'Desktop Applications', desc: 'Windows, Mac, Linux software', path: '/services/desktop-apps' },
  { label: 'Web & Business Automation', desc: 'Workflow automation, integrations', path: '/services/web-automations' },
  { label: 'Digital Marketing', desc: 'SEO, PPC, content, social', path: '/services/digital-marketing' },
];

const pricing = [
  { tier: 'Landing Page / Starter Website', range: '$750 – $1,500', desc: 'A focused landing page or compact 3–5 page website, responsive design, contact or lead form and essential on-page SEO.' },
  { tier: 'Business Website', range: '$1,500 – $3,500', desc: 'Typically 5–12 pages, tailored design, content structure, enquiry forms, analytics setup and technical SEO foundations.' },
  { tier: 'E-commerce Website', range: '$3,000 – $8,000', desc: 'Product catalogue, cart and checkout, payment integration, order workflows and essential store configuration.' },
  { tier: 'Custom Web Application', range: '$5,000 – $15,000+', desc: 'User accounts, dashboards, role-based access, business workflows, APIs and integrations; complex platforms are scoped separately.' },
  { tier: 'Mobile App (iOS + Android)', range: '$6,000 – $18,000+', desc: 'Cross-platform app with defined core features, backend/API integration and release preparation; advanced features increase scope.' },
  { tier: 'Monthly Digital Marketing', range: '$500 – $1,500/mo', desc: 'A defined SEO, content or campaign-management scope. Advertising spend and paid third-party tools are separate.' },
];

const reasons = [
  { icon: DollarSign, title: 'Senior-level work, honest pricing', desc: 'Our remote delivery model allows us to offer competitive project rates. Every proposal defines the deliverables, assumptions and costs before work begins.' },
  { icon: Clock, title: 'Real-time overlap with US hours', desc: 'We agree meeting windows, review checkpoints and response expectations at kickoff, taking the client’s time zone and project schedule into account.' },
  { icon: MessageCircle, title: 'Fluent English, clear communication', desc: 'Project requirements, decisions and progress are documented, with agreed update channels and review points throughout delivery.' },
  { icon: Shield, title: 'Modern stack, no shortcuts', desc: 'We select tools and architecture according to the product requirements, maintainability, integrations and expected scale—not simply because a stack is fashionable.' },
];

export default function Global() {
  return (
    <main className="pt-32">
      <SEO
        includeLocalBusiness={false}
        title="Web & App Development for US & Canada Businesses"
        description="Clikconsult is a Nigeria-based digital agency delivering web development, mobile apps, and digital marketing for US and Canadian businesses — senior-level work at honest pricing."
        path="/global"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="relative max-w-5xl mx-auto px-6 pb-24">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <Globe2 size={14} className="text-primary" />
              <p className="section-label">Serving clients in the US &amp; Canada</p>
            </div>
            <h1 className="section-heading mb-6 max-w-3xl">
              Websites, apps and digital systems.<br />
              <span className="text-gradient">A practical remote development partner.</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl leading-relaxed mb-10">
              We're a Nigeria-based digital agency working remotely with businesses in the US and Canada. We combine structured project planning, English-language communication and competitive pricing for website development, applications and digital marketing.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary px-7 py-3.5">
                Book a Free Call <ArrowRight size={15} />
              </Link>
              <Link to="/portfolio" className="btn-outline px-7 py-3.5">See Our Work</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-dark-2 border-y border-white/5 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <p className="section-label mb-4">Why work with us</p>
            <h2 className="section-heading mb-14 max-w-2xl">
              Built for clients who want quality<br />without the overhead
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <div className="card-glass p-7 h-full">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <r.icon size={20} className="text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">{r.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">What we do</p>
          <h2 className="section-heading mb-14 max-w-2xl">
            One team for your entire digital build
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <Link
                to={s.path}
                className="card-glass p-7 block group h-full hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="font-display font-bold text-white text-lg mb-2">{s.label}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-primary text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-dark-2 border-y border-white/5 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <p className="section-label mb-4">Investment</p>
            <h2 className="section-heading mb-4 max-w-2xl">
              Transparent USD pricing
            </h2>
            <p className="text-white/40 max-w-xl mb-14 text-lg">
              These indicative USD ranges are designed as competitive starting points for defined project scopes. The final quote depends on features, content readiness, integrations, complexity and delivery requirements.
            </p>
          </Reveal>
          <div className="space-y-3">
            {pricing.map((p, i) => (
              <Reveal key={p.tier} delay={i * 0.06}>
                <div className="card-glass p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-white mb-1">{p.tier}</h3>
                    <p className="text-white/40 text-sm">{p.desc}</p>
                  </div>
                  <p className="text-primary font-bold text-lg whitespace-nowrap">{p.range}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <p className="text-white/25 text-xs mt-6">
              Indicative USD project fees, not guaranteed fixed package prices. Final pricing is confirmed in a written proposal. Domain registration, hosting, paid themes or plugins, third-party subscriptions, advertising spend, content production, taxes and other external costs are excluded unless expressly listed.
            </p>
            <Link to="/blog/us-agency-vs-nigeria-development-team-cost-comparison-2026" className="inline-flex items-center gap-1.5 text-primary/80 hover:text-primary text-sm mt-4 transition-colors">
              See a full cost comparison against US agency pricing <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 max-w-5xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">How it works</p>
          <h2 className="section-heading mb-14">From first call to launch</h2>
        </Reveal>
        <div className="space-y-5">
          {[
            { title: 'Free discovery call', desc: 'A discovery discussion at an agreed time to understand your goals, users, requirements and constraints.' },
            { title: 'Fixed-price proposal', desc: 'A written proposal in USD setting out scope, deliverables, timeline, assumptions, responsibilities, payment milestones and any third-party costs.' },
            { title: 'Build with weekly updates', desc: 'Development with agreed progress updates, review checkpoints and access to previews where appropriate.' },
            { title: 'Launch & support', desc: 'Deployment and handover documentation, with the applicable post-launch support period and any ongoing maintenance arrangement stated in the proposal.' },
          ].map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="card-glass p-7 flex flex-col md:flex-row gap-6 items-start">
                <div className="w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center text-primary font-bold font-display shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* International project arrangements */}
      <section className="bg-dark-2 border-y border-white/5 py-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="section-label mb-4">Working internationally</p>
            <h2 className="section-heading mb-5">Clear terms before development starts</h2>
            <p className="text-white/45 leading-relaxed">Before kickoff, we document the agreed scope, milestones, review responsibilities, payment schedule and communication arrangements. This gives both sides a shared reference throughout the project.</p>
          </Reveal>
          <div className="space-y-4">
            {[
              { title: 'USD proposals and milestone payments', desc: 'Quotes are prepared in USD. The payment schedule and accepted payment method are confirmed in the proposal and invoice before work begins.' },
              { title: 'Ownership and third-party services', desc: 'The agreement identifies the deliverables, source files and intellectual-property transfer or licensing terms. Domain, hosting, software subscriptions and other third-party charges are identified separately.' },
              { title: 'Time zones and project updates', desc: 'Meeting times, response expectations and progress updates are agreed at kickoff to accommodate the client’s location and the project schedule.' },
              { title: 'Launch and aftercare', desc: 'The proposal states what is included at launch, the post-launch support period, and any optional maintenance or ongoing service.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="card-glass p-5">
                  <h3 className="font-display font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="section-heading mb-4">Let's talk about your project</h2>
          <p className="text-white/40 mb-8 text-lg">
            Book a free 30-minute call. We'll discuss your goals, give you an honest assessment, and follow up with a fixed-price proposal within 48 hours.
          </p>
          <Link to="/contact" className="btn-primary px-8 py-4 text-base">
            Book Your Free Call <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}