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
      <section className="max-w-6xl mx-auto px-6 pt-36 pb-16 md:pt-44 md:pb-24 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-end">
        <div>
          <h1 className="font-display font-semibold text-ink tracking-tight leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}>
            Websites, apps and marketing, built in Uyo.
          </h1>
          <p className="text-muted text-xl leading-relaxed mb-8 max-w-xl">
            We help businesses plan and build websites, applications and automations, and get found online.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Get a free consultation</Link>
            <Link to="/portfolio" className="btn-outline">See our work</Link>
          </div>
        </div>
        <address className="not-italic border-l-4 border-primary pl-6 leading-loose">
          <strong className="block">Talk to us</strong>
          10 Brook Street, Uyo, Akwa Ibom State<br />
          <a className="underline" href="tel:+2349038544515">0903 854 4515</a><br />
          <a className="underline" href="mailto:contact@clikconsult.com.ng">contact@clikconsult.com.ng</a>
        </address>
      </section>

      {/* Services */}
      <section className="bg-ink text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-10">What we do</h2>
          <ul className="border-t border-white/20">
            {services.map((s) => (
              <li key={s.path} className="border-b border-white/20">
                <Link to={s.path} className="grid md:grid-cols-[1fr_1.5fr] gap-2 md:gap-8 py-7 group">
                  <h3 className="font-display font-medium text-2xl group-hover:underline underline-offset-4">{s.label}</h3>
                  <p className="text-white/80">{s.desc}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[1fr_1.5fr] gap-10">
        <div>
          <h2 className="section-heading mb-4">How a project runs</h2>
          <p className="text-muted mb-6">Scope, milestones and delivery expectations are agreed before work begins.</p>
          <Link to="/about" className="btn-outline">Meet the team</Link>
        </div>
        <ol className="space-y-6">
          {process.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/15 pt-5">
              <span className="font-display font-semibold text-primary text-xl">{i + 1}</span>
              <div>
                <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                <p className="text-muted">{p.desc}</p>
              </div>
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
    </main>
  );
}
