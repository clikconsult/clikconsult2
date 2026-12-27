import { useEffect, useState } from 'react';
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

const slides = [
  ['Your business,', 'properly online.', 'Websites planned and built around how your organisation works.', '/services/web-development'],
  ['Less manual work,', 'more done.', 'Automations that connect your tools and handle repeatable tasks.', '/services/web-automations'],
  ['Get found,', 'then get chosen.', 'Digital marketing to improve your visibility and reach.', '/services/digital-marketing'],
];

function Hero() {
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => setN((n + 1) % slides.length), 6000);
    return () => clearTimeout(id);
  }, [n, paused]);
  const [a, b, desc, path] = slides[n];
  return (
    <section className="bg-ink text-white min-h-[92svh] flex flex-col justify-end">
      <div className="w-full max-w-7xl mx-auto px-6 pt-36 pb-10">
        <p className="text-sm mb-4 text-white/70">Digital agency in Uyo, Akwa Ibom</p>
        <h1 className="font-serif leading-[0.95] mb-10 min-h-[3em]" style={{ fontSize: 'clamp(3.4rem, 9vw, 8.5rem)' }}>
          {a}<br /><em className="text-[#EDE77A]">{b}</em>
        </h1>
        <div className="border-t border-white/25 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="max-w-md text-white/85 min-h-[3.5rem]">{desc}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="bg-white text-ink font-semibold px-6 py-3">Request a quote</Link>
            <Link to={path} className="border border-white/40 font-semibold px-6 py-3">Explore</Link>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-8">
          {slides.map((s, i) => (
            <button key={s[0]} type="button" aria-label={`Show slide ${i + 1}`} onClick={() => setN(i)} className="py-3">
              <span className={`block h-0.5 w-10 ${i === n ? 'bg-white' : 'bg-white/30'}`} />
            </button>
          ))}
          <button type="button" onClick={() => setPaused(!paused)} className="text-sm text-white/70 ml-2">{paused ? 'Play' : 'Pause'}</button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <SEO
        title="Clikconsult | Nigerian Web Design, Digital Marketing & IT Consulting Agency"
        description="Clikconsult is a Uyo, Nigeria-based digital services company providing website and application development, business automation, and digital marketing."
        path="/"
      />
      <Hero />

      {/* Approach */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36 grid md:grid-cols-2 gap-10 items-end">
        <h2 className="font-serif text-6xl md:text-8xl leading-[0.95]">More than a website. <em className="text-primary">Built to be used.</em></h2>
        <p className="text-lg text-muted max-w-md">We agree the scope, the milestones and the delivery expectations before work begins, then build around the way your business actually runs.</p>
      </section>

      {/* Work */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <h2 className="font-serif text-5xl md:text-7xl border-t border-ink/20 pt-8 mb-10">Selected work</h2>
        <figure className="md:w-4/5">
          <img src="/work-lesbest.jpg" alt="Home page of the LESBEST cleaning services website" width="1178" height="880" loading="lazy" className="w-full h-auto" />
          <figcaption className="mt-4"><span className="block font-serif text-3xl">LESBEST Cleaning Services</span><span className="text-muted">Website design and build</span></figcaption>
        </figure>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <h2 className="font-serif text-5xl md:text-7xl border-t border-ink/20 pt-8 mb-10">Our services</h2>
        <div className="grid md:grid-cols-12 gap-5">
          {services.map((s, i) => (
            <Link key={s.path} to={s.path} className={`group flex flex-col justify-between min-h-[16rem] p-7 ${['md:col-span-7 bg-ink text-white', 'md:col-span-5 bg-white', 'md:col-span-4 bg-white', 'md:col-span-8 bg-primary text-white', 'md:col-span-12 bg-white'][i]}`}>
              <span className="font-serif text-3xl opacity-60">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-4xl md:text-5xl mb-2 group-hover:italic">{s.label}</h3>
                <p className="max-w-md opacity-80">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="font-serif text-5xl md:text-8xl leading-none mb-12">The difference is in the <em className="text-[#EDE77A]">process.</em></h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/20">
            {process.map((p, i) => (
              <li key={p.title} className="border-r border-b border-white/20 p-5">
                <span className="font-serif text-4xl text-[#EDE77A]">0{i + 1}</span>
                <h3 className="font-semibold mt-6 mb-2">{p.title}</h3>
                <p className="text-white/75">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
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
          <h2 className="font-serif leading-[0.95] mb-10" style={{ fontSize: 'clamp(3.4rem, 9vw, 8.5rem)' }}>Your business deserves <em className="text-[#EDE77A]">a higher standard.</em></h2>
          <Link to="/contact" className="inline-block bg-white text-ink font-semibold px-7 py-4 rounded-md">Get in touch</Link>
          <p className="mt-8"><a className="underline" href="tel:+2349038544515">0903 854 4515</a> · <a className="underline break-all" href="mailto:contact@clikconsult.com.ng">contact@clikconsult.com.ng</a></p>
        </div>
      </section>
    </main>
  );
}
