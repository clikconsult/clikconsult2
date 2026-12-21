import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  BriefcaseBusiness,
  ShoppingBag,
  Building2,
  Workflow,
  Smartphone,
  Monitor,
  Search,
  Code2,
  Globe2,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { buildBreadcrumbSchema, buildFaqSchema } from '../data/structuredData';

const sharedServices = [
  {
    title: 'Website design & development',
    description: 'Responsive business websites, corporate sites, landing pages and e-commerce experiences planned around your audience and goals.',
    path: '/services/web-development',
    icon: Monitor,
  },
  {
    title: 'Mobile application development',
    description: 'Mobile products designed around the tasks your customers or team need to complete.',
    path: '/services/mobile-apps',
    icon: Smartphone,
  },
  {
    title: 'Web & business automation',
    description: 'Practical integrations and workflows that reduce repetitive administration and help information move between systems.',
    path: '/services/web-automations',
    icon: Workflow,
  },
  {
    title: 'Digital marketing & SEO',
    description: 'Technical and on-page SEO, content strategy and digital campaigns aligned with your business objectives.',
    path: '/services/digital-marketing',
    icon: Search,
  },
  {
    title: 'Desktop application development',
    description: 'Purpose-built desktop software for defined operational needs and specialist workflows.',
    path: '/services/desktop-apps',
    icon: Code2,
  },
];

const locationContent = {
  lagos: {
    city: 'Lagos',
    region: 'Lagos State',
    title: 'Web Design & Digital Marketing Agency Serving Lagos',
    description: 'Clikconsult serves Lagos businesses with website development, e-commerce, mobile apps, SEO and business automation through remote-first delivery.',
    path: '/locations/lagos',
    eyebrow: 'Digital services for Lagos businesses',
    headline: <>Build a stronger digital presence for your <span className="text-gradient">Lagos business.</span></>,
    intro: 'In a busy commercial market, your website and digital channels need to make it easy for people to understand what you offer, trust your business and take the next step. Clikconsult helps businesses serving Lagos plan and build practical digital solutions—from customer-facing websites to marketing systems and workflow automation.',
    marketHeading: 'Digital tools for a market where customers have choices',
    marketIntro: 'Lagos businesses operate across a wide range of sectors and customer journeys. A retailer may need a clear online catalogue and checkout. A professional firm may need a credible service website and a reliable enquiry process. A growing company may need systems that reduce manual follow-up. The right solution depends on how your business attracts, serves and retains customers.',
    marketCards: [
      { icon: ShoppingBag, title: 'Retail & e-commerce', body: 'Present products clearly, organise categories and create a smoother path from product discovery to enquiry or purchase.' },
      { icon: BriefcaseBusiness, title: 'Professional services', body: 'Explain your expertise, establish credibility and help prospective clients understand how to engage your team.' },
      { icon: Building2, title: 'Startups & growing companies', body: 'Build a digital foundation that can evolve as your services, customer base and operational needs change.' },
    ],
    approachHeading: 'Start with the business objective—not just the website',
    approachBody: 'Before recommending a platform or feature, we clarify what the project needs to achieve. That may mean generating qualified enquiries, supporting online sales, improving search visibility or reducing repetitive work. We then define the scope and recommend a solution that fits the requirement.',
    approachPoints: [
      'Clarify the audience, offer and action the digital experience should support.',
      'Prioritise mobile usability, clear information and straightforward navigation.',
      'Plan search visibility into the site structure and page content.',
      'Consider integrations and automation where they solve a real workflow problem.',
    ],
    audienceHeading: 'Who we work with in Lagos',
    audienceIntro: 'Our services can support businesses at different stages, from a new venture establishing its first website to an established organisation improving an existing digital platform.',
    audience: [
      'Retailers and e-commerce businesses',
      'Startups and small businesses',
      'Consultants and professional service firms',
      'Hospitality, lifestyle and service businesses',
    ],
    faq: [
      { q: 'Does Clikconsult have a physical office in Lagos?', a: 'No. Clikconsult is based in Uyo, Akwa Ibom State, and serves Lagos businesses through remote-first consultations, project coordination and digital delivery.' },
      { q: 'Can you build an e-commerce website for a Lagos business?', a: 'Yes. We can scope and develop an e-commerce website around your product catalogue, customer journey, payment requirements and operational needs.' },
      { q: 'Do you provide SEO for businesses targeting customers in Lagos?', a: 'Yes. Our SEO work can include technical improvements, on-page optimisation, content planning and local or location-relevant search targeting where appropriate.' },
      { q: 'How much does a website cost?', a: 'Pricing depends on the number of pages, design requirements, functionality, integrations and content needs. Share your requirements and we will prepare a project-specific scope and quotation.' },
      { q: 'How does remote project delivery work?', a: 'We manage discovery, planning, design reviews, development updates and handover through agreed digital communication and collaboration channels.' },
    ],
    ctaHeading: 'Ready to move your Lagos business forward?',
    ctaBody: 'Tell us what you are trying to improve—your website, online sales, search visibility or internal workflows. We will discuss the requirement and the most practical next step.',
  },
  abuja: {
    city: 'Abuja',
    region: 'Federal Capital Territory',
    title: 'Website Development & Digital Solutions for Abuja Businesses',
    description: 'Clikconsult serves Abuja organisations with corporate websites, custom web applications, mobile apps, workflow automation and SEO.',
    path: '/locations/abuja',
    eyebrow: 'Digital solutions for Abuja organisations',
    headline: <>Digital platforms that reflect your <span className="text-gradient">Abuja organisation.</span></>,
    intro: 'A professional digital presence helps an organisation explain its work, communicate with stakeholders and make services easier to access. Clikconsult works with businesses and organisations serving Abuja to plan and develop corporate websites, custom applications, mobile products and practical automation workflows.',
    marketHeading: 'Clear communication and useful systems for professional organisations',
    marketIntro: 'Organisations have different digital responsibilities. A consultancy may need to explain its services and capture enquiries. An NGO may need to present programmes, publications and impact information. A contractor or service provider may need a clear capability profile. An organisation with internal processes may need a dedicated application or workflow integration.',
    marketCards: [
      { icon: BriefcaseBusiness, title: 'Consulting & professional firms', body: 'Organise service information, communicate expertise and provide clear routes for prospective clients to make contact.' },
      { icon: Building2, title: 'NGOs & institutions', body: 'Present organisational information, programmes, publications and stakeholder resources in a structured way.' },
      { icon: Workflow, title: 'Corporate teams & service providers', body: 'Explore custom portals, applications and automation for defined information and operational workflows.' },
    ],
    approachHeading: 'A structured process for clearly defined requirements',
    approachBody: 'For corporate and institutional projects, clarity matters. We begin by understanding the users, information and tasks the solution must support. We then agree the scope, expected deliverables and technical approach before development begins.',
    approachPoints: [
      'Map the organisation’s audiences, information needs and primary user journeys.',
      'Structure pages and content so services and organisational information are easy to find.',
      'Define application roles, workflows and integrations before implementation.',
      'Review usability, functionality and agreed requirements before handover.',
    ],
    audienceHeading: 'Who we work with in Abuja',
    audienceIntro: 'We can work with organisations that need a professional digital presence or a purpose-built solution for a specific business process.',
    audience: [
      'Consulting and professional service firms',
      'Non-governmental and development organisations',
      'Corporate organisations and growing businesses',
      'Contractors and business service providers',
    ],
    faq: [
      { q: 'Does Clikconsult have a physical office in Abuja?', a: 'No. Clikconsult is based in Uyo, Akwa Ibom State, and serves Abuja organisations through remote-first consultations, project coordination and digital delivery.' },
      { q: 'Can you develop a corporate or institutional website?', a: 'Yes. We develop corporate, professional service and institutional websites based on the organisation’s audience, content and functional requirements.' },
      { q: 'Do you build custom web applications and portals?', a: 'Yes. We can scope custom web applications, portals and workflow tools around defined users, permissions, processes and integrations.' },
      { q: 'Can you automate administrative workflows?', a: 'We can assess repetitive processes such as enquiry handling, notifications, information transfer and document-related workflows to determine whether automation is appropriate.' },
      { q: 'How do you price a corporate website or application?', a: 'Pricing depends on scope, complexity, design, functionality, integrations and content requirements. We provide a project-specific proposal after discussing the requirements.' },
    ],
    ctaHeading: 'Let’s discuss your organisation’s digital requirements.',
    ctaBody: 'Whether you need a corporate website, a custom application or a more efficient workflow, tell us what the solution needs to accomplish.',
  },
};

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return (
    <Reveal delay={index * 0.05}>
      <Link to={service.path} className="card-glass group flex h-full flex-col p-6">
        <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={20} />
        </span>
        <h3 className="mb-3 text-lg font-semibold text-white">{service.title}</h3>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-white/50">{service.description}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Explore service <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </Reveal>
  );
}

function LocationPage({ data }) {
  const {
    city, region, title, description, path, eyebrow, headline, intro,
    marketHeading, marketIntro, marketCards, approachHeading, approachBody,
    approachPoints, audienceHeading, audienceIntro, audience, faq,
    ctaHeading, ctaBody,
  } = data;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
    { name: city, path },
  ]);

  return (
    <main className="pt-32 pb-24">
      <SEO
        title={title}
        description={description}
        path={path}
        schema={[breadcrumbSchema, buildFaqSchema(faq)]}
      />

      <section className="relative overflow-hidden bg-mesh pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-6 flex items-center gap-2">
              <MapPin size={15} className="text-primary" />
              <p className="section-label">{eyebrow} · {region}</p>
            </div>
            <h1 className="mb-7 max-w-4xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
              {headline}
            </h1>
            <p className="mb-9 max-w-3xl text-lg leading-relaxed text-white/55">{intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary px-7 py-3.5">
                Discuss your project <ArrowRight size={15} />
              </Link>
              <Link to="/portfolio" className="btn-outline px-7 py-3.5">
                View our work
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/45">
            <span className="inline-flex items-center gap-2"><Globe2 size={15} className="text-primary" /> Remote-first project delivery</span>
            <span>Based in Uyo, Akwa Ibom State</span>
            <span>Serving businesses in {city}</span>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-2 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="section-label mb-4">Understanding the market</p>
            <h2 className="mb-5 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-4xl">{marketHeading}</h2>
            <p className="mb-10 max-w-3xl leading-relaxed text-white/50">{marketIntro}</p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {marketCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 0.07}>
                  <article className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                    <Icon size={22} className="mb-5 text-primary" />
                    <h3 className="mb-3 text-lg font-semibold text-white">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{card.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
        <Reveal>
          <p className="section-label mb-4">Our approach</p>
          <h2 className="mb-5 font-display text-3xl font-bold leading-tight text-white md:text-4xl">{approachHeading}</h2>
          <p className="leading-relaxed text-white/50">{approachBody}</p>
        </Reveal>
        <div className="space-y-4">
          {approachPoints.map((point, index) => (
            <Reveal key={point} delay={index * 0.06}>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-white/65">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-2 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="section-label mb-4">What we do</p>
            <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl">Digital services for {city} businesses</h2>
            <p className="mb-10 max-w-2xl leading-relaxed text-white/50">Choose the service that matches your current requirement. If your project spans several areas, we can discuss how they fit together.</p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sharedServices.map((service, index) => <ServiceCard key={service.path} service={service} index={index} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
        <Reveal>
          <p className="section-label mb-4">Who we support</p>
          <h2 className="mb-5 font-display text-3xl font-bold text-white md:text-4xl">{audienceHeading}</h2>
          <p className="leading-relaxed text-white/50">{audienceIntro}</p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {audience.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed text-white/65">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-2 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <p className="section-label mb-4">Frequently asked questions</p>
            <h2 className="mb-9 font-display text-3xl font-bold text-white md:text-4xl">Questions about working with Clikconsult in {city}</h2>
          </Reveal>
          <div className="space-y-3">
            {faq.map((item, index) => (
              <Reveal key={item.q} delay={index * 0.04}>
                <details className="group rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:hidden">
                    {item.q}
                    <span className="text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pt-4 text-sm leading-relaxed text-white/55">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <Reveal>
          <p className="section-label mb-4">Start a conversation</p>
          <h2 className="mb-5 font-display text-3xl font-bold leading-tight text-white md:text-5xl">{ctaHeading}</h2>
          <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-white/50">{ctaBody}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary px-8 py-4">Request a consultation <ArrowRight size={15} /></Link>
            <Link to="/portfolio" className="btn-outline px-8 py-4">Explore our portfolio</Link>
          </div>
          <p className="mt-7 text-sm text-white/35">Clikconsult is based in Uyo, Akwa Ibom State and works with clients remotely.</p>
        </Reveal>
      </section>
    </main>
  );
}

export function LagosPage() {
  return <LocationPage data={locationContent.lagos} />;
}

export function AbujaPage() {
  return <LocationPage data={locationContent.abuja} />;
}

// The remaining location pages retain their existing implementation and shared layout.
const legacyServices = [
  { label: 'Web Design & Development', path: '/services/web-development' },
  { label: 'Mobile App Development', path: '/services/mobile-apps' },
  { label: 'Desktop Applications', path: '/services/desktop-apps' },
  { label: 'Web & Business Automation', path: '/services/web-automations' },
  { label: 'Digital Marketing & SEO', path: '/services/digital-marketing' },
];

function LegacyLocationPage({ seo, city, state, headline, subheading, intro, whyPoints, ctaText }) {
  return (
    <main className="pt-32 pb-28">
      <SEO title={seo.title} description={seo.description} path={seo.path} schema={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: city, path: seo.path }])} />
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <Reveal>
          <div className="mb-5 flex items-center gap-2"><MapPin size={14} className="text-primary" /><p className="section-label">{state}, Nigeria</p></div>
          <h1 className="section-heading mb-6 max-w-3xl">{headline}</h1>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/40">{subheading}</p>
          <div className="flex flex-wrap gap-4"><Link to="/contact" className="btn-primary px-7 py-3.5">Get a Free Consultation <ArrowRight size={15} /></Link><Link to="/portfolio" className="btn-outline px-7 py-3.5">See Our Work</Link></div>
        </Reveal>
      </section>
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <Reveal><p className="section-label mb-4">Why Clikconsult in {city}</p><h2 className="mb-5 font-display text-3xl font-bold leading-tight text-white">{intro.heading}</h2><p className="mb-5 leading-relaxed text-white/45">{intro.body1}</p><p className="leading-relaxed text-white/45">{intro.body2}</p></Reveal>
        <div className="space-y-3">{whyPoints.map((point, index) => <Reveal key={point} delay={index * 0.05}><div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" /><span className="text-sm text-white/60">{point}</span></div></Reveal>)}</div>
      </section>
      <section className="border-y border-white/5 bg-dark-2 py-20"><div className="mx-auto max-w-5xl px-6"><Reveal><p className="section-label mb-4">What we offer</p><h2 className="section-heading mb-10">Services for {city} businesses</h2></Reveal><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{legacyServices.map((service, index) => <Reveal key={service.path} delay={index * 0.05}><Link to={service.path} className="card-glass flex items-center justify-between p-6"><span className="text-sm font-medium text-white/70">{service.label}</span><ArrowRight size={15} className="text-primary" /></Link></Reveal>)}</div></div></section>
      <section className="mx-auto max-w-3xl px-6 py-24 text-center"><Reveal><h2 className="section-heading mb-5">{ctaText}</h2><p className="mb-8 text-lg text-white/45">Tell us about your project and we will discuss the requirements, scope and next steps.</p><Link to="/contact" className="btn-primary px-8 py-4">Start a project <ArrowRight size={15} /></Link><p className="mt-7 text-sm text-white/35">Clikconsult is based in Uyo, Akwa Ibom State.</p></Reveal></section>
    </main>
  );
}

export function UyoPage() {
  return <LegacyLocationPage seo={{ title: 'Web Design & Digital Marketing Agency in Uyo', description: 'Clikconsult is a web design, mobile app, and digital marketing agency based in Uyo, Nigeria. We help Uyo businesses build a powerful online presence.', path: '/locations/uyo' }} city="Uyo" state="Akwa Ibom" headline={<>The digital agency<br /><span className="text-gradient">Uyo businesses trust.</span></>} subheading="We are based in Uyo and help businesses across Akwa Ibom with web design, applications, automation and digital marketing." intro={{ heading: "Digital services for businesses in Uyo.", body1: "Businesses need clear websites and useful digital tools to explain their services, reach customers and manage work.", body2: "Clikconsult is based in Uyo and works with organisations locally as well as clients in other parts of Nigeria through remote collaboration." }} whyPoints={['Based in Uyo, Akwa Ibom State', 'Remote and in-person project discussions by arrangement', 'Website, application, automation and marketing services', 'Project scopes based on business requirements']} ctaText="Ready to improve your Uyo business online?" />;
}

export function AkwaIbomPage() {
  return <LegacyLocationPage seo={{ title: 'Web Design & Digital Marketing Agency in Akwa Ibom', description: 'Clikconsult provides web design, mobile app development, and digital marketing services for businesses across Akwa Ibom State, Nigeria.', path: '/locations/akwa-ibom' }} city="Akwa Ibom" state="Akwa Ibom" headline={<>Digital solutions for<br /><span className="text-gradient">Akwa Ibom businesses.</span></>} subheading="Clikconsult is based in Uyo and serves businesses across Akwa Ibom State with websites, applications, automation and digital marketing." intro={{ heading: 'Practical digital services across Akwa Ibom.', body1: 'Businesses across the state have different needs, from a clear service website to an online store or a custom digital workflow.', body2: 'We discuss each organisation’s requirements and define a project scope that fits its audience, operations and objectives.' }} whyPoints={['Based in Uyo and serving Akwa Ibom State', 'Remote collaboration and consultations by arrangement', 'Websites, applications, automation and digital marketing', 'Solutions scoped around each organisation’s needs']} ctaText="Let’s discuss your Akwa Ibom project." />;
}

export function PortHarcourtPage() {
  return <LegacyLocationPage seo={{ title: 'Web Design & Digital Marketing Agency Serving Port Harcourt', description: 'Clikconsult delivers web design, mobile apps, and digital marketing for businesses in Port Harcourt and Rivers State, Nigeria.', path: '/locations/port-harcourt' }} city="Port Harcourt" state="Rivers" headline={<>Digital services for<br /><span className="text-gradient">Port Harcourt businesses.</span></>} subheading="Clikconsult serves Port Harcourt businesses remotely with website development, mobile apps, automation and digital marketing." intro={{ heading: 'Digital tools for Port Harcourt businesses.', body1: 'Businesses in Port Harcourt operate across professional services, energy-related services, retail, hospitality and other sectors. Each has different website and technology requirements.', body2: 'We begin with the business objective, define the required functionality and agree a practical project scope before development.' }} whyPoints={['Remote-first project delivery from Uyo', 'Website and application development', 'Business automation and digital marketing', 'Project scopes based on defined requirements']} ctaText="Tell us what your Port Harcourt business needs." />;
}
