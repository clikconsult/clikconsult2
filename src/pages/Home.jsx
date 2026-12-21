import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Smartphone, Monitor, Zap, TrendingUp, Users, Award, Clock, CheckCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { posts, categoryColors } from '../data/blogPosts';

const services = [
  { icon: Globe, label: 'Web Development', desc: 'High-performance websites and web apps built to convert visitors into clients.', path: '/services/web-development', color: 'from-cyan-500/20 to-blue-500/20' },
  { icon: Smartphone, label: 'Mobile App Dev', desc: 'iOS and Android apps that users actually enjoy using.', path: '/services/mobile-apps', color: 'from-violet-500/20 to-purple-500/20' },
  { icon: Monitor, label: 'Desktop Apps', desc: 'Powerful offline-capable software for Windows, Mac, and Linux.', path: '/services/desktop-apps', color: 'from-emerald-500/20 to-teal-500/20' },
  { icon: Zap, label: 'Web Automations', desc: 'Eliminate repetitive tasks. Save hours every week with smart automation.', path: '/services/web-automations', color: 'from-amber-500/20 to-orange-500/20' },
  { icon: TrendingUp, label: 'Digital Marketing', desc: 'Data-driven campaigns that put your brand in front of the right audience.', path: '/services/digital-marketing', color: 'from-rose-500/20 to-pink-500/20' },
];

const process = [
  { title: 'Discovery', desc: 'We listen, ask the right questions, and map out exactly what you need.' },
  { title: 'Strategy', desc: 'A clear plan — timeline, stack, budget — before a single line of code is written.' },
  { title: 'Build', desc: 'Design and development against agreed milestones, with progress reviews.' },
  { title: 'Launch', desc: 'Testing, deployment and a handover covering the agreed project scope.' },
  { title: 'Grow', desc: 'Post-launch support and improvement work can be scoped to your needs.' },
];

export default function Home() {
  return (
    <main>
      <SEO
        title="Clikconsult | Nigerian Web Design, Digital Marketing & IT Consulting Agency"
        description="Clikconsult helps Nigerian businesses build websites, apps, automations, and digital marketing systems that turn visitors into clients."
        path="/"
      />
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,#0A0F1A)]" />
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
        <div className="absolute left-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/6 blur-[130px] pointer-events-none" />
        <div className="absolute right-[-60px] top-1/4 w-[360px] h-[360px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-36 pb-24 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left col */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3 mb-9"
            >
              <span className="flex items-center gap-2 bg-primary/8 border border-primary/20 text-primary text-[11px] font-bold tracking-[0.18em] uppercase px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                IT · Marketing · Automation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-white leading-[1.04] mb-7"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.6rem)' }}
            >
              Build<br />
              a digital presence<br />
              <span className="text-gradient">that actually works.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="text-white/45 text-lg leading-relaxed mb-11 max-w-lg"
            >
              We build websites, apps, and automations — then market them — so you stop losing business to competitors with a better digital setup.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-primary text-dark font-bold px-7 py-4 rounded-full text-sm tracking-wide hover:bg-primary-dark transition-all duration-300 shadow-[0_0_36px_rgba(11,206,175,0.22)] hover:shadow-[0_0_52px_rgba(11,206,175,0.38)]"
              >
                Get a Free Consultation
                <span className="w-6 h-6 rounded-full bg-dark/12 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={12} />
                </span>
              </Link>

              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2.5 text-white/45 hover:text-white text-sm font-medium transition-all duration-300"
              >
                <span className="w-7 h-px bg-white/20 group-hover:w-10 group-hover:bg-primary transition-all duration-300" />
                See our work
              </Link>
            </motion.div>

          </div>

          {/* Right col — service approach */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { icon: Globe, title: 'Web experiences', desc: 'Websites and applications shaped around your business goals.' },
              { icon: Zap, title: 'Connected workflows', desc: 'Automation that helps reduce repetitive work and manual handoffs.' },
              { icon: TrendingUp, title: 'Digital visibility', desc: 'Marketing services to help the right audience discover your business.' },
              { icon: CheckCircle, title: 'Thoughtful delivery', desc: 'Defined scope, clear communication and review before handover.' },
            ].map((item) => (
              <div key={item.title} className="card-glass rounded-2xl p-6 bg-gradient-to-br from-primary/8 to-blue-500/5">
                <item.icon size={21} className="text-primary mb-4" />
                <h3 className="text-white font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-28 max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">What we do</p>
          <h2 className="section-heading mb-4 max-w-2xl">
            Everything your business needs<br />
            <span className="text-gradient">to win online</span>
          </h2>
          <p className="text-white/40 max-w-xl mb-16 text-lg">
            Practical digital services shaped around your goals, users and day-to-day operations.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <Link to={s.path} className={`card-glass p-8 block group rounded-2xl bg-gradient-to-br ${s.color} border border-white/5 hover:border-primary/30 transition-all duration-300`}>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                  <s.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{s.label}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-primary text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <Link to="/contact" className="card-glass p-8 block group rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 hover:border-primary/50 transition-all duration-300">
              <h3 className="font-display font-bold text-white text-lg mb-2">Not sure where to start?</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4">Tell us what you're trying to achieve. We'll help you identify a practical next step.</p>
              <span className="text-primary text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Discuss your project <ArrowRight size={12} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">How we work</p>
          <h2 className="section-heading mb-16">Our process, <span className="text-gradient">step by step</span></h2>
        </Reveal>
        <div className="grid md:grid-cols-5 gap-6">
          {process.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="relative">
                <div className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-primary text-sm font-bold mb-4">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display font-bold text-white mb-2">{p.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-10 right-0 h-px bg-gradient-to-r from-primary/20 to-transparent" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="pt-24 pb-16 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="section-label mb-4">Why Clikconsult</p>
          <h2 className="section-heading mb-6">
            Technology built around<br />
            <span className="text-gradient">the work your business needs.</span>
          </h2>
          <p className="text-white/40 mb-10 leading-relaxed">
            We start by understanding the problem, agree on the scope and deliverables, and keep communication clear throughout the engagement.
          </p>
          <Link to="/about" className="btn-outline">Meet the team <ArrowRight size={15} /></Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Users, title: 'Dedicated Team', desc: 'A considered approach to your requirements and priorities' },
            { icon: Clock, title: 'On-Time Delivery', desc: 'Milestones and delivery expectations agreed before work begins' },
            { icon: Award, title: 'Quality First', desc: 'Project work is reviewed against the agreed requirements' },
            { icon: TrendingUp, title: 'Measurable Impact', desc: 'Where measurement applies, we identify relevant performance indicators with you' },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="card-glass p-6">
                <item.icon size={20} className="text-primary mb-3" />
                <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="pt-16 pb-24 max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">Insights</p>
          <h2 className="section-heading mb-4">
            Stay ahead with<br />
            <span className="text-gradient">practical knowledge</span>
          </h2>
          <p className="text-white/40 max-w-xl mb-12 text-lg">
            Guides, tips, and insights on building digital products that actually convert.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link to={`/blog/${post.slug}`} className="block group h-full">
                <div className={`card-glass p-7 h-full flex flex-col bg-gradient-to-br ${post.color} group-hover:border-primary/30 transition-all duration-300`}>
                  <span className={`inline-block text-xs font-medium border rounded-full px-3 py-1 mb-4 self-start ${categoryColors[post.category] || 'text-primary border-primary/30 bg-primary/5'}`}>
                    {post.category}
                  </span>
                  <h3 className="font-display font-bold text-white text-lg mb-3 leading-tight flex-1 group-hover:text-primary/90 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-white/25 text-xs mt-auto">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/blog" className="btn-outline">
            View all articles <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
