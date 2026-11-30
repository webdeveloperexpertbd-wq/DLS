import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  LayoutGrid,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import { services } from "@/lib/content";

const quickActions = [
  {
    eyebrow: "START WITH A TASK",
    title: "Post for free",
    description: "Describe what you need. Let the right people find you.",
    href: "/signup",
    action: "Post a task",
    icon: ClipboardList,
    tone: "mint",
  },
  {
    eyebrow: "READY WHEN YOU ARE",
    title: "Book a service",
    description: "Explore everyday services and choose what suits you.",
    href: "/services",
    action: "Browse services",
    icon: CalendarCheck,
    tone: "gold",
  },
  {
    eyebrow: "EXPLORE YOUR OPTIONS",
    title: "Browse categories",
    description: "Find the right kind of help for home, work and family.",
    href: "/services",
    action: "View categories",
    icon: LayoutGrid,
    tone: "lavender",
  },
];

const popular = [
  { title: "Personal Assistant", icon: "✦", href: "/services?category=personal-assistant" },
  { title: "Companion Support", icon: "♡", href: "/services?category=companion-support" },
  { title: "Shopping & Errands", icon: "⌖", href: "/services?category=shopping-errands" },
  { title: "Home & Repairs", icon: "⌂", href: "/services?category=home-repairs" },
  { title: "Daily Life Help", icon: "☼", href: "/services?category=daily-life" },
  { title: "Family Support", icon: "♧", href: "/services?category=family-support" },
];

const steps = [
  { n: "01", title: "Tell us what you need", text: "Choose a category or describe the help you are looking for." },
  { n: "02", title: "Explore the right people", text: "Compare available support options and choose who feels right." },
  { n: "03", title: "Connect and get it done", text: "Discuss the details and arrange help that fits your day." },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="dla-hero">
        <div className="dla-hero-glow dla-hero-glow-one" aria-hidden="true" />
        <div className="dla-hero-glow dla-hero-glow-two" aria-hidden="true" />
        <div className="container dla-hero-layout">
          <aside className="quick-action-stack" aria-label="Quick ways to get help">
            {quickActions.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link href={item.href} className={`quick-action-card quick-action-${item.tone}`} key={item.title}>
                  <div className="quick-action-top">
                    <span className="quick-action-icon"><Icon size={20} /></span>
                    <span className="quick-action-number">0{index + 1}</span>
                  </div>
                  <span className="quick-action-eyebrow">{item.eyebrow}</span>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <span className="quick-action-link">{item.action}<ArrowUpRight size={15} /></span>
                </Link>
              );
            })}
          </aside>

          <section className="hero-search-card" aria-labelledby="hero-heading">
            <div className="hero-search-topline">
              <span className="hero-live-pill"><span /> EVERYDAY HELP, MADE SIMPLE</span>
              <span className="hero-sparkle"><Sparkles size={18} /></span>
            </div>
            <h1 id="hero-heading">Make everyday life <span>easier.</span></h1>
            <p className="hero-search-intro">From a helping hand at home to support for the people you love, find the help that fits your day.</p>
            <form action="/services" className="hero-search-form">
              <label className="hero-search-input">
                <Search size={20} />
                <span className="sr-only">What are you searching for?</span>
                <input name="q" placeholder="What are you searching for?" />
              </label>
              <label className="hero-search-input hero-location-input">
                <MapPin size={19} />
                <span className="sr-only">Your location</span>
                <input name="location" placeholder="Enter city or area" />
              </label>
              <button className="hero-search-button" type="submit">Find help <ArrowRight size={18} /></button>
            </form>
            <div className="hero-popular">
              <span>Popular:</span>
              {popular.slice(0, 4).map((item) => <Link href={item.href} key={item.title}>{item.title}</Link>)}
            </div>
            <div className="hero-trust-row">
              <span><ShieldCheck size={16} /> People-first support</span>
              <span><CheckCircle2 size={16} /> Flexible everyday help</span>
            </div>
          </section>

          <aside className="people-search-card" aria-label="Find the right person">
            <div className="people-card-heading">
              <span className="people-card-icon"><Users size={21} /></span>
              <span className="people-card-label">FIND YOUR PEOPLE</span>
            </div>
            <h2>Looking for a helping hand?</h2>
            <p>Explore the people and support roles that can make your day a little easier.</p>
            <Link href="/services?type=assistant" className="people-option people-option-primary">
              <span className="people-option-icon"><UserRound size={19} /></span>
              <span><strong>Find an assistant</strong><small>Personal and everyday support</small></span>
              <ArrowUpRight size={17} />
            </Link>
            <Link href="/services?type=worker" className="people-option">
              <span className="people-option-icon people-option-icon-gold"><BriefcaseBusiness size={19} /></span>
              <span><strong>Find a worker</strong><small>Practical help for tasks and services</small></span>
              <ArrowUpRight size={17} />
            </Link>
            <div className="people-card-foot"><ShieldCheck size={15} /> Choose support that feels right for you</div>
          </aside>
        </div>
      </section>

      <section className="section pt-20 md:pt-24">
        <div className="container">
          <div className="section-heading-row"><div><p className="section-kicker">BROWSE BY CATEGORY</p><h2 className="section-title">Explore the help you need.</h2><p className="section-intro">Start with a category. Find the right kind of everyday support for your plans, home and family.</p></div><Link href="/services" className="text-link hidden sm:inline-flex">All categories <ArrowUpRight size={17}/></Link></div>
          <div className="category-browse-grid mt-9">{popular.map((item, index) => <Link href={item.href} key={item.title} className="category-browse-card"><span className={`category-browse-icon category-browse-icon-${index % 3}`}>{item.icon}</span><span className="category-browse-title">{item.title}</span><ArrowUpRight size={17} className="category-browse-arrow"/></Link>)}</div>
        </div>
      </section>

      <section className="section bg-[#f6f9f7]">
        <div className="container">
          <div className="section-heading-row"><div><p className="section-kicker">WAYS WE CAN HELP</p><h2 className="section-title">Support for real life.</h2><p className="section-intro">Different days call for different kinds of help. Discover the support that fits your life.</p></div><Link href="/services" className="text-link hidden sm:inline-flex">Explore all services <ArrowUpRight size={17}/></Link></div>
          <div className="service-grid mt-9">{services.map((service, index) => <Link href={`/services?category=${service.slug}`} key={service.title} className="service-tile group"><div className="flex items-start justify-between"><span className={`service-icon service-icon-${index % 3}`}>{service.icon}</span><ArrowUpRight size={19} className="mt-1 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-700"/></div><h3 className="mt-6 text-lg font-bold text-slate-900">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{service.description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-800">Explore category <span aria-hidden="true">→</span></span></Link>)}</div>
        </div>
      </section>

      <section className="section"><div className="container grid gap-12 md:grid-cols-[.8fr_1.2fr] md:items-center"><div><p className="section-kicker">HOW DLA WORKS</p><h2 className="section-title">Getting a helping hand should feel easy.</h2><p className="section-intro mt-4">A clear path from the first search to the support you need.</p><Link href="/how-it-works" className="btn btn-primary mt-7">How it works <ArrowRight size={17}/></Link></div><div className="steps-list">{steps.map((step) => <div className="step-row" key={step.n}><span className="step-number">{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><CheckCircle2 className="step-check" size={20}/></div>)}</div></div></section>

      <section className="section bg-[#f6f9f7]"><div className="container"><div className="family-panel"><div className="family-copy"><p className="section-kicker !text-amber-200">A LITTLE CLOSER, EVEN FROM FAR AWAY</p><h2>Care for your family.<br/><span>Peace of mind for you.</span></h2><p>Live in another city or country? Explore ways to arrange everyday assistance for the people who matter to you.</p><Link href="/family-booking" className="btn btn-light mt-7">Discover family booking <ArrowRight size={17}/></Link></div><div className="family-art" aria-hidden="true"><div className="family-ring ring-one"/><div className="family-ring ring-two"/><div className="family-heart">♡</div><span className="family-caption caption-one">A thoughtful gesture</span><span className="family-caption caption-two">Across any distance</span></div></div></div></section>

      <section className="section pt-0"><div className="container"><div className="provider-panel"><div><p className="section-kicker">FOR PEOPLE WHO MAKE A DIFFERENCE</p><h2 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">Your skills can make someone’s day easier.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Offer your time, experience and practical skills to people looking for everyday support.</p></div><Link href="/become-a-provider" className="btn btn-primary shrink-0">Become a provider <ArrowUpRight size={17}/></Link></div></div></section>
    </main>
  );
}
