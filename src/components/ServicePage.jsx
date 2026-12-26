import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from './SEO';
import { buildBreadcrumbSchema, buildFaqSchema } from '../data/structuredData';

export default function ServicePage({ hero, overview, features, process, faqs, related, seo, illustration = 'webdev' }) {
  return (
    <main className="pt-32">
      <SEO
        title={seo?.title || hero.label}
        description={seo?.description || hero.subheading}
        path={seo?.path || '/'}
        schema={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: hero.label, path: seo?.path || '/' },
          ]),
          ...(faqs ? [buildFaqSchema(faqs)] : []),
        ]}
      />
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <Reveal>
          <h1 className="section-heading mb-6 max-w-3xl">{hero.heading}</h1>
          <p className="text-ink/75 text-lg max-w-2xl leading-relaxed mb-10">{hero.subheading}</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary px-7 py-3.5">Get a Free Quote <ArrowRight size={15} /></Link>
            <Link to="/portfolio" className="btn-outline px-7 py-3.5">See Our Work</Link>
          </div>
        </Reveal>
      </section>

      {/* Overview */}
      <section className="bg-white border-y border-ink/5 py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink mb-5 leading-tight">{overview.heading}</h2>
            <p className="text-ink/75 leading-relaxed">{overview.body}</p>
          </Reveal>
          <ul className="border-t border-ink/15">
            {overview.bullets.map((b) => (
              <li key={b} className="border-b border-ink/15 py-3">{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="section-heading mb-10">Key benefits</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="border-t-2 border-ink pt-4">
              <h3 className="font-display font-semibold text-ink text-lg mb-2">{f.title}</h3>
              <p className="text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-white border-y border-ink/5 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <h2 className="section-heading mb-10">How we deliver</h2>
          </Reveal>
          <ol className="max-w-3xl">
            {process.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/15 py-6">
                <span className="font-display font-semibold text-ink text-xl">{i + 1}</span>
                <div>
                  <h3 className="font-display font-semibold text-ink text-lg mb-1">{step.title}</h3>
                  <p className="text-muted">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      {faqs && (
        <section className="py-20 max-w-3xl mx-auto px-6">
          <Reveal>
            <h2 className="section-heading mb-10">Common questions</h2>
          </Reveal>
          <div className="border-t border-ink/15">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-ink/15 py-5">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related && (
        <section className="pb-20 max-w-6xl mx-auto px-6">
          <Reveal>
            <p className="section-label mb-6">Explore more</p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link key={r.path} to={r.path} className="btn-outline text-sm px-5 py-2.5">
                {r.label} <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        </section>
      )}

    </main>
  );
}
