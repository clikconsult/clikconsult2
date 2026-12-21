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
        includeLocalBusiness={city === "Uyo"}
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

// Regional landing pages use the same detailed structure while addressing distinct local audiences.
const regionalLocationContent = {
  uyo: {
    city: 'Uyo',
    region: 'Akwa Ibom State',
    title: 'Web Design & Digital Solutions Agency in Uyo',
    description: 'Clikconsult is based in Uyo, Akwa Ibom State, providing website development, applications, business automation and digital marketing.',
    path: '/locations/uyo',
    eyebrow: 'Our home base',
    headline: <>Digital solutions built close to <span className="text-gradient">home in Uyo.</span></>,
    intro: 'Clikconsult is based in Uyo and works with local businesses, professionals and organisations to plan and deliver useful digital products. Whether you need a business website, an online store, an application or better digital marketing, we begin by understanding the business problem and defining a practical scope.',
    marketHeading: 'A practical digital partner for Uyo businesses',
    marketIntro: 'Uyo businesses need digital experiences that explain their services clearly, help customers make enquiries and support day-to-day operations. We work with organisations at different stages, from businesses establishing their first professional website to teams improving an existing digital process.',
    marketCards: [
      { icon: BriefcaseBusiness, title: 'Professional & service businesses', body: 'Present services, credentials and contact routes clearly so prospective customers know what you offer and how to engage.' },
      { icon: ShoppingBag, title: 'Retail, hospitality & commerce', body: 'Organise product and service information, support enquiries and plan online ordering or e-commerce where appropriate.' },
      { icon: Workflow, title: 'Growing teams', body: 'Identify repetitive administrative tasks and assess whether a simple integration, internal tool or automation can improve the workflow.' },
    ],
    approachHeading: 'Local conversations, clearly scoped delivery',
    approachBody: 'Being based in Uyo makes local project discussions possible by arrangement. We still use a structured process: understand the users and objectives, agree the deliverables, review progress and test the agreed functionality before handover.',
    approachPoints: [
      'Discuss project requirements locally or remotely by arrangement.',
      'Agree the scope, deliverables, timeline and responsibilities before work begins.',
      'Prioritise mobile usability, clear content and appropriate search foundations.',
      'Review the completed work against the agreed requirements before handover.',
    ],
    audienceHeading: 'Who we support in Uyo',
    audienceIntro: 'We work with local businesses and organisations that need a clearer digital presence, a customer-facing platform or a practical tool for a defined business process.',
    audience: ['Small and growing businesses', 'Professional and consulting firms', 'Retail, hospitality and service businesses', 'Organisations with operational workflows'],
    faq: [
      { q: 'Is Clikconsult based in Uyo?', a: 'Yes. Clikconsult is based in Uyo, Akwa Ibom State, Nigeria. Project discussions can be arranged locally or handled remotely.' },
      { q: 'Can we meet to discuss a project?', a: 'Local discussions can be arranged by appointment. Contact us first so we can confirm a suitable time and meeting arrangement.' },
      { q: 'What services do you provide to Uyo businesses?', a: 'Our services include website design and development, mobile and desktop applications, business automation, and digital marketing and SEO.' },
      { q: 'How much does a website cost?', a: 'Pricing depends on the scope, content, design, functionality and integrations required. We discuss the requirements and provide a project-specific quotation before work begins.' },
      { q: 'Do you work with clients outside Uyo?', a: 'Yes. Clikconsult works with clients in other parts of Nigeria and internationally through remote project delivery.' },
    ],
    ctaHeading: 'Have a digital project in Uyo?',
    ctaBody: 'Tell us what your business needs to improve. We can discuss the requirement, agree the next steps and prepare a clear project scope.',
  },
  akwaIbom: {
    city: 'Akwa Ibom',
    region: 'Akwa Ibom State',
    title: 'Website Development & Digital Services Across Akwa Ibom',
    description: 'Clikconsult serves businesses across Akwa Ibom State with websites, e-commerce, applications, automation and digital marketing.',
    path: '/locations/akwa-ibom',
    eyebrow: 'Statewide service',
    headline: <>Digital services for businesses across <span className="text-gradient">Akwa Ibom.</span></>,
    intro: 'Clikconsult is based in Uyo and serves businesses and organisations across Akwa Ibom State. We help clients plan websites, e-commerce experiences, applications, workflow automation and digital marketing around their customers, operations and business objectives.',
    marketHeading: 'Digital support across the state—not a one-size-fits-all package',
    marketIntro: 'Businesses in Uyo, Eket, Ikot Ekpene, Oron and other communities serve different markets and operate in different ways. A local service provider may need a strong enquiry-focused website, a retailer may need a product catalogue, while a growing organisation may need a custom workflow. We scope each project around its actual requirements.',
    marketCards: [
      { icon: BriefcaseBusiness, title: 'Professional & local services', body: 'Make service information, areas covered, credentials and enquiry options easy for customers to understand.' },
      { icon: ShoppingBag, title: 'Retail & tourism-related businesses', body: 'Present products, locations and customer information clearly, with online ordering or booking features where required.' },
      { icon: Building2, title: 'Organisations & growing companies', body: 'Plan corporate websites, portals and digital systems that support communication and defined operational needs.' },
    ],
    approachHeading: 'A Uyo-based team serving the wider state',
    approachBody: 'Our base is in Uyo, but project delivery is not limited to the city. We coordinate most work remotely and arrange in-person discussions outside Uyo when the project and schedule make that practical.',
    approachPoints: [
      'Start with a remote consultation or arrange a discussion by appointment.',
      'Define the audience, project objectives, functionality and deliverables.',
      'Coordinate content, design reviews and development milestones online.',
      'Arrange in-person engagement outside Uyo when agreed and practical.',
    ],
    audienceHeading: 'Who we work with across Akwa Ibom',
    audienceIntro: 'We support businesses and organisations across the state that need a website, digital product or marketing support aligned with their local audience.',
    audience: ['Businesses in Uyo, Eket and Ikot Ekpene', 'Retail, hospitality and tourism-related services', 'Professional and consulting businesses', 'SMEs and established organisations'],
    faq: [
      { q: 'Where is Clikconsult located?', a: 'Clikconsult is based in Uyo, Akwa Ibom State, and serves clients across the state through remote-first project delivery.' },
      { q: 'Do you serve businesses outside Uyo?', a: 'Yes. We work with businesses across Akwa Ibom. Most project coordination is remote, and in-person discussions outside Uyo can be arranged when practical.' },
      { q: 'Can you build an e-commerce website for my business?', a: 'Yes. We can plan an online store around your products, catalogue structure, payment requirements and order-management needs.' },
      { q: 'Do you provide digital marketing and SEO?', a: 'Yes. Services can include technical and on-page SEO, content planning and digital campaigns, depending on your goals and agreed scope.' },
      { q: 'How do I get a project quotation?', a: 'Share your business goals and the features you need. We will discuss the requirements and provide a scoped quotation before work begins.' },
    ],
    ctaHeading: 'Let’s plan your Akwa Ibom project.',
    ctaBody: 'Whether you are in Uyo, Eket, Ikot Ekpene or another part of the state, tell us what you want to build or improve.',
  },
  portHarcourt: {
    city: 'Port Harcourt',
    region: 'Rivers State',
    title: 'Web Development & Digital Solutions for Port Harcourt Businesses',
    description: 'Clikconsult serves Port Harcourt and Rivers State businesses with web development, e-commerce, applications, automation and digital marketing.',
    path: '/locations/port-harcourt',
    eyebrow: 'Serving Rivers State remotely',
    headline: <>Digital platforms for <span className="text-gradient">Port Harcourt businesses.</span></>,
    intro: 'Clikconsult is a Nigeria-based digital agency headquartered in Uyo, serving Port Harcourt businesses through remote-first delivery. We plan and build business websites, e-commerce experiences, applications and automation workflows around defined customer and operational needs.',
    marketHeading: 'Useful digital systems for a diverse commercial city',
    marketIntro: 'Port Harcourt businesses work across professional services, industrial supply chains, energy-related contracting, retail, hospitality and other sectors. Their digital needs may include a clear corporate capability profile, service and project enquiries, product catalogues, customer portals or better internal workflows. We scope solutions to the business rather than assume one template fits every sector.',
    marketCards: [
      { icon: Building2, title: 'Corporate & industrial services', body: 'Present capabilities, service lines, project information and enquiry routes in a professional corporate website.' },
      { icon: BriefcaseBusiness, title: 'Consultants & business services', body: 'Explain specialist services, establish credibility and make it straightforward for prospective clients to request information.' },
      { icon: Workflow, title: 'Suppliers, retailers & operators', body: 'Explore product catalogues, online enquiries, customer-facing tools and automation for repetitive business processes.' },
    ],
    approachHeading: 'Remote collaboration with clear project controls',
    approachBody: 'Our team is based in Uyo, so Port Harcourt projects are coordinated remotely unless an in-person engagement is agreed. We use defined deliverables, scheduled reviews and documented decisions to keep the work clear from discovery through handover.',
    approachPoints: [
      'Hold discovery and project reviews through agreed online channels.',
      'Document scope, milestones, responsibilities and acceptance criteria.',
      'Share design or development previews for review at agreed checkpoints.',
      'Test the agreed functionality and provide handover information at launch.',
    ],
    audienceHeading: 'Who we support in Port Harcourt',
    audienceIntro: 'We can work with organisations that need a stronger digital presence or a purpose-built solution for a customer or operational process.',
    audience: ['Energy and industrial service contractors', 'Corporate and professional service firms', 'Retailers, suppliers and distributors', 'Hospitality and customer-facing businesses'],
    faq: [
      { q: 'Does Clikconsult have an office in Port Harcourt?', a: 'No. Clikconsult is based in Uyo, Akwa Ibom State, and serves Port Harcourt businesses remotely. Any in-person engagement would be agreed in advance.' },
      { q: 'Can you build a corporate website for an industrial or service company?', a: 'Yes. We can develop a corporate website that organises your capabilities, services, sectors served, project information and enquiry process.' },
      { q: 'Do you develop customer portals or custom applications?', a: 'We can scope portals and custom applications around defined users, permissions, workflows and integrations.' },
      { q: 'Can you help improve our visibility in Port Harcourt search results?', a: 'We can assess your website and search objectives, then scope relevant technical SEO, on-page improvements and location-relevant content.' },
      { q: 'How are projects managed remotely?', a: 'Discovery, planning, reviews, progress updates and handover are coordinated through agreed digital channels, with deliverables and milestones documented.' },
    ],
    ctaHeading: 'Planning a digital project in Port Harcourt?',
    ctaBody: 'Tell us about your business, customers and requirements. We will assess the scope and explain a practical delivery approach.',
  },
};

export function UyoPage() {
  return <LocationPage data={regionalLocationContent.uyo} />;
}

export function AkwaIbomPage() {
  return <LocationPage data={regionalLocationContent.akwaIbom} />;
}

export function PortHarcourtPage() {
  return <LocationPage data={regionalLocationContent.portHarcourt} />;
}
