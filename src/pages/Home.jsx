import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Smartphone, Monitor, Zap, TrendingUp, Clock } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { posts, categoryColors } from '../data/blogPosts';

const services = [
  { icon: Globe, label: 'Web Development', desc: 'Business websites and web applications planned around your organisation\'s needs.', path: '/services/web-development', color: 'from-cyan-500/20 to-blue-500/20' },
  { icon: Smartphone, label: 'Mobile App Dev', desc: 'Mobile applications for iOS and Android, designed around your users and use cases.', path: '/services/mobile-apps', color: 'from-violet-500/20 to-purple-500/20' },
  { icon: Monitor, label: 'Desktop Apps', desc: 'Desktop software for business workflows and operational requirements.', path: '/services/desktop-apps', color: 'from-emerald-500/20 to-teal-500/20' },
  { icon: Zap, label: 'Web Automations', desc: 'Connect tools and automate repeatable tasks across your business workflows.', path: '/services/web-automations', color: 'from-amber-500/20 to-orange-500/20' },
  { icon: TrendingUp, label: 'Digital Marketing', desc: 'Digital marketing services to improve your brand\'s online visibility and reach relevant audiences.', path: '/services/digital-marketing', color: 'from-rose-500/20 to-pink-500/20' },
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
        description="Clikconsult is a Uyo, Nigeria-based digital services company providing website and application development, business automation, and digital marketing."
        path="/"
      />
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 min-h-[88svh] flex flex-col justify-end pt-32 pb-12">
        <h1 className="font-display font-semibold text-ink leading-[0.98] tracking-tight mb-10" style={{ fontSize: 'clamp(3.2rem, 12vw, 10rem)' }}>
          Websites &amp; apps that work.
        </h1>
        <div className="grid md:grid-cols-2 gap-6 border-t border-ink pt-6">
          <p className="text-xl md:text-2xl leading-snug max-w-lg">We are a digital agency in Uyo. We design, build and market digital products for businesses.</p>
          <div className="flex flex-wrap gap-3 md:justify-end items-start">
            <Link to="/contact" className="btn-primary">Start a project</Link>
            <Link to="/portfolio" className="btn-outline">Work</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <h2 className="text-lg text-white/70 mb-8">What we do</h2>
          <ul>
            {services.map((s) => (
              <li key={s.path} className="border-t border-white/20">
                <Link to={s.path} className="flex items-center justify-between gap-4 py-6 md:py-8 group">
                  <h3 className="font-display font-semibold text-3xl md:text-6xl tracking-tight group-hover:translate-x-2 transition-transform motion-reduce:transform-none">{s.label}</h3>
                  <ArrowRight className="shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Statement */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <p className="font-display font-semibold text-3xl md:text-6xl leading-tight tracking-tight max-w-5xl mb-16">
          We agree the scope, the milestones and the delivery expectations before work begins.
        </p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {process.map((p, i) => (
            <li key={p.title} className="border-t border-ink/20 pt-4">
              <h3 className="font-display font-semibold text-xl mb-2">{i + 1}. {p.title}</h3>
              <p className="text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Blog */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-24 max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="section-label mb-4">Insights</p>
          <h2 className="section-heading mb-4">
            Stay ahead with<br />
            <span className="text-primary-dark">practical knowledge</span>
          </h2>
          <p className="text-ink/75 max-w-xl mb-12 text-lg">
            Guides, tips, and insights on building digital products that actually convert.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link to={`/blog/${post.slug}`} className="block group h-full">
                <div className={`card-glass p-7 h-full flex flex-col  group-hover:border-primary/30 transition-all duration-300`}>
                  <span className={`inline-block text-xs font-medium border rounded-full px-3 py-1 mb-4 self-start ${categoryColors[post.category] || 'text-primary border-primary/30 bg-primary/5'}`}>
                    {post.category}
                  </span>
                  <h3 className="font-display font-bold text-ink text-lg mb-3 leading-tight flex-1 group-hover:text-primary/90 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-ink/75 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-ink/65 text-xs mt-auto">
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
      {/* CTA */}
      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36">
          <h2 className="font-display font-semibold leading-none tracking-tight mb-10" style={{ fontSize: 'clamp(3rem, 10vw, 8rem)' }}>Let’s build something.</h2>
          <Link to="/contact" className="inline-block bg-white text-ink font-semibold px-7 py-4 rounded-md">Get in touch</Link>
          <p className="mt-8"><a className="underline" href="tel:+2349038544515">0903 854 4515</a> · <a className="underline break-all" href="mailto:contact@clikconsult.com.ng">contact@clikconsult.com.ng</a></p>
        </div>
      </section>
    </main>
  );
}
