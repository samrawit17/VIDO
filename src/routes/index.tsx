import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import logoImg from "@/assets/VIDO-logo.png";
import heroImg from "@/assets/hero-community.jpg";
import gambilaImg from "@/assets/VUDO-members-at-gambila.jpeg";
import { GraphicPanel } from "@/components/graphic-panel";
import yifruImg from "@/assets/Board&Chief-Executive-profile/Professor Yifru Berhan Mitke.jpg";
import abatiyeImg from "@/assets/Board&Chief-Executive-profile/Mr. Abatiye Hailemariyam.jpeg";
import tadesseImg from "@/assets/Board&Chief-Executive-profile/Mr. Tadesse Atlabachew Abegaz.jpeg";
import danielImg from "@/assets/Board&Chief-Executive-profile/Dr. Daniel Hailemichael Burssa.jpg";
import zelalemImg from "@/assets/Board&Chief-Executive-profile/Dr. Zelalem Mulatu Demme.jpg";
import yohannesImg from "@/assets/Board&Chief-Executive-profile/Mr. Yohannes Mitiku Diro.jpg";
import hakimImg from "@/assets/Board&Chief-Executive-profile/Hakim Abebech Shiferaw.jpg";
import abasImg from "@/assets/Board&Chief-Executive-profile/Dr. Abas Hassen Yesuf.jpg";
import merawiImg from "@/assets/Board&Chief-Executive-profile/Dr Merawi Goshu.jpg";
import {
  Search, Globe, Menu, Play, ChevronRight, ChevronLeft, MapPin,
  Facebook, Twitter, Instagram, Youtube, Linkedin, ArrowRight, Phone, Mail,
  Heart, X, Droplets, HeartPulse, BookOpen, Sprout, Users, Shield, Building2,
  CalendarDays, Check, Activity, ShieldAlert, CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const board = [
  {
    name: "Prof. Yifru Berhan Mitke",
    role: "Board Chairperson",
    bio: "Professor of Obstetrics and Gynecology, consultant and researcher at St. Paul’s Hospital Millennium Medical College, Addis Ababa, and Scientific Advisor to the HaSET maternal and child health research program. Minister of Health of Ethiopia (2016–2018) and College Head, with Vice President rank, at Addis Ababa University and Hawassa University. Over 29 years of clinical, teaching and executive experience; co-author of more than 86 peer-reviewed publications on maternal and neonatal health.",
  },
  {
    name: "Mr. Abatye Hailemariam Gebresilase",
    role: "Deputy Chairperson",
    bio: "Public health and development executive with over 21 years of leadership in health systems strengthening, governance, public-private partnerships and sustainable health financing in Ethiopia. Former senior roles in international and national organizations, including Marie Stopes International. On the Board he leads strategic direction, institutional governance, partnerships and resource mobilization.",
  },
  {
    name: "Tadesse Atlabachew Abegaz (PhD Candidate)",
    role: "Executive Director & Board Secretary",
    bio: "Over two decades in health systems, policy and governance. Former Senior Special Advisor to the Minister of Health; Director General, Addis Ababa Food and Medicine Authority; Deputy Head, Addis Ababa City Health Bureau; General Director, Addis Ababa HIV/AIDS Prevention and Control Office; and Mayor of Gundo Meskel Town. Has served on more than 12 boards, led national digital health reforms and managed partnerships with WHO, USAID and the Global Fund. M.Sc. in Healthcare Management; PhD research fellow, UNISA.",
  },
  {
    name: "Dr. Zelalem Mulatu Demme",
    role: "Board Member",
    bio: "Head of the Addis Ababa City Administration Education Bureau and member of the City Council, overseeing the city’s public, private and international schools. Led the city’s School Feeding Program, winner of the Milan Urban Food Policy Pact Award, along with curriculum modernization and early childhood development reforms. PhD in Political Science and International Relations, Addis Ababa University.",
  },
  {
    name: "Dr. Abas Hassen Yesuf",
    role: "Board Member · Member of Federal Parliament",
    bio: "Lead Executive Officer for Health System Innovation and Quality at the Ministry of Health. Leads national initiatives on health care quality, the Patient Safety Friendly Hospital Framework and facility accreditation, and drives digital health transformation including telehealth and artificial intelligence.",
  },
  {
    name: "Dr. Daniel Hailemichael Burssa",
    role: "Board Member",
    bio: "Public health executive and clinical policy advisor. Former Director General of the Medical Services Directorate at the Federal Ministry of Health and Senior Advisor to the Minister of Health. Has led national medical quality standards, pediatric care initiatives and emergency health care response.",
  },
  {
    name: "Mr. Yohannes Mitiku Diro",
    role: "Board Member",
    bio: "Public administrator and governance expert. Former executive in the Oromia Regional State and Head of the Mayor’s Office (Cabinet Secretariat) of the Addis Ababa City Administration, with extensive experience in public policy execution, urban governance and intergovernmental coordination.",
  },
  {
    name: "Hakim Abebech Shiferaw",
    role: "Board Member",
    bio: "Traditional medicine practitioner, conservationist and community leader; a 52nd-generation healer. Founder of the Deshet Traditional Medicine and Medicinal Plants Research Centre, whose field gene bank preserves over 600 native medicinal plant species. Has collaborated with the Federal Ministry of Health on botanical research.",
  },
  {
    name: "Dr. Merawi Goshu",
    role: "Board Member",
    bio: "Education expert and founder of EREGEB Educational Services. Promotes modern learning systems, student psychological well-being, constructive parenting and inclusive learning environments that help young people reach their potential.",
  },
];

const boardPhotos: Record<string, string> = {
  "Prof. Yifru Berhan Mitke": yifruImg,
  "Mr. Abatye Hailemariam Gebresilase": abatiyeImg,
  "Tadesse Atlabachew Abegaz (PhD Candidate)": tadesseImg,
  "Dr. Zelalem Mulatu Demme": zelalemImg,
  "Dr. Abas Hassen Yesuf": abasImg,
  "Dr. Daniel Hailemichael Burssa": danielImg,
  "Mr. Yohannes Mitiku Diro": yohannesImg,
  "Hakim Abebech Shiferaw": hakimImg,
  "Dr. Merawi Goshu": merawiImg,
};

const audienceTabs = {
  Beneficiary: {
    heading: "Building Community Resilience Together",
    body: "VIDO partners with pastoralist families, smallholder farmers, women, children, youth, and persons with disabilities across 11 regional administrations in Ethiopia. Programs are community-designed and community-owned — from WASH and primary healthcare to indigenous seed banks and elder-led reconciliation.",
    bullets: ["Clean drinking water & sanitation", "Primary healthcare & maternal nutrition", "Quality education & ECD centers", "Food security & cooperative livelihoods", "Women & youth entrepreneurship", "Climate-resilient infrastructure"],
    cta: "Explore Our Work",
  },
  Partner: {
    heading: "Aligning With National & Global Goals",
    body: "We co-design programs with government, UN agencies (WHO, UNICEF, WFP, FAO, UNDP, UNHCR), and bilateral donors under ACSO Proclamation No. 1113/2019 (Reg. No. 8042). Every intervention is board-reviewed, compliant with HACT and UN Partner standards, and delivered through the One Problem – One Project – One Solution approach.",
    bullets: ["Board-reviewed quarterly governance", "MEAL-driven indicator reporting", "Multi-sectoral program design", "Local institutional capacity building", "MoU & consortium-ready frameworks", "Strict PSEA & safeguarding policies"],
    cta: "Become a Partner",
  },
  Donor: {
    heading: "Lasting Resilience, Not Dependency",
    body: "Your capital funds self-reliant, climate-adaptive community systems with a clear exit strategy within 3 to 5 years. VIDO unifies water, health, nutrition, education, livelihoods, and rights to address systemic poverty holistically with zero-leakage fiduciary discipline.",
    bullets: ["Zero-leakage fiduciary mandate", "Quarterly statutory board reports", "Transparent dedicated project accounts", "Diaspora co-investment window", "Annual independent certified audits", "Sustainable community handover"],
    cta: "Partner With Us",
  },
} as const;

const axes = [
  { icon: Droplets, title: "WASH", body: "Boreholes, water points, household water treatment, and school/health latrines.", sdg: "SDG 6", partners: "UNICEF, WHO, IOM, ECHO" },
  { icon: HeartPulse, title: "Health & Nutrition", body: "Primary health care, maternal & child health, and health extension worker training.", sdg: "SDGs 2, 3", partners: "WHO, UNICEF, WFP, UNFPA" },
  { icon: Activity, title: "HIV/AIDS & Communicable Diseases", body: "HIV prevention, testing, retention on ART, and tuberculosis surveillance.", sdg: "SDG 3", partners: "CDC, PEPFAR, Global Fund, UNAIDS" },
  { icon: Sprout, title: "Food Security & Livelihoods", body: "Conservation agriculture, indigenous seed banks, and village savings & loans.", sdg: "SDGs 1, 2", partners: "FAO, WFP, IFAD" },
  { icon: BookOpen, title: "Education", body: "Early childhood development centers, school infrastructure, and alternative basic education.", sdg: "SDG 4", partners: "UNICEF, WFP, UNESCO" },
  { icon: ShieldAlert, title: "Emergency Response", body: "Rapid humanitarian assessments, shelter, emergency WASH, and therapeutic nutrition.", sdg: "SDGs 1, 11, 13", partners: "OCHA, UNHCR, IOM, WFP" },
  { icon: Users, title: "Women, Girls & Youth", body: "Vocational skills, women’s economic cooperatives, GBV prevention, and digital literacy.", sdg: "SDGs 5, 8", partners: "UN Women, UNFPA, UNDP" },
  { icon: Sprout, title: "Environment & Climate", body: "Watershed restoration, reforestation, alternative energy, and climate resilience.", sdg: "SDGs 13, 15", partners: "FAO, UNDP, UNEP" },
  { icon: Shield, title: "Peace & Good Governance", body: "Elder-led reconciliation councils, citizen participation, and legal literacy.", sdg: "SDG 16", partners: "UNDP, UNHCR, EU" },
];

const tiles = [
  { title: "Thematic Focus", subtitle: "9 Integrated program areas", icon: Sprout, href: "/programs" },
  { title: "Board & Leadership", subtitle: "9 professionals steering VIDO", icon: Users, href: "/board" },
  { title: "Diaspora Window", subtitle: "Co-invest with us", icon: Globe, href: "/diaspora" },
];

const partnerCommitments = [
  { title: "Financial Management", desc: "Finance manual, segregation of duties, dedicated project accounts, monthly reconciliations." },
  { title: "Independent Annual Audit", desc: "Statutory audit conducted annually by a licensed independent certified audit firm." },
  { title: "PSEA & Safeguarding", desc: "Zero tolerance for sexual exploitation and abuse; dedicated focal point, policies, and staff training." },
  { title: "Anti-Fraud & Sanctions", desc: "Zero tolerance for corruption; screening against UN Security Council sanctions lists." },
  { title: "Accountability to People (AAP)", desc: "Community-based feedback and complaints mechanisms provided in regional languages." },
  { title: "MEAL Discipline", desc: "Results frameworks, baselines, endlines, disaggregated data, and quarterly board reviews." },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.floor(p * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}

function Index() {
  const [tab, setTab] = useState<keyof typeof audienceTabs>("Beneficiary");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroInView, setHeroInView] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setHeroInView(true), { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const testimonials = useMemo(() => [
    { quote: "VIDO's integrated approach — water, health and education together — has changed what is possible for our village in a single season.", name: "Amina H.", role: "Community Member, Afar Region" },
    { quote: "Every birr was reconciled to a life changed. That level of transparency is why we returned for a second cycle.", name: "Dr. Bekele T.", role: "Institutional Partner" },
    { quote: "As a diaspora professional, I finally have a home for my technical time. VIDO turned a weekend into a real classroom in the highlands.", name: "Selam A.", role: "Diaspora Contributor" },
  ], []);

  const active = audienceTabs[tab];

  const statWater = useCountUp(12000, heroInView, 1600);
  const statMothers = useCountUp(8500, heroInView, 1600);
  const statRegions = useCountUp(9, heroInView, 1200);
  const statYears = useCountUp(5, heroInView, 1200);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* TOP BAR */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-editorial flex items-center justify-between py-2">
          <div className="flex items-center gap-4 opacity-90">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Africa Building, Jemmo Michael, Addis Ababa</span>
            <span className="opacity-40 hidden sm:inline">|</span>
            <span className="hidden sm:inline">ACSO Reg. No. 8042</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +251 937 594 444</span>
            <span className="opacity-40">|</span>
            <Link to="/contact" className="hover:opacity-100">Contact</Link>
          </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <header className="bg-primary text-primary-foreground border-t border-white/10 sticky top-0 z-50 backdrop-blur bg-primary/95">
        <div className="container-editorial flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="VIDO" className="h-10 w-auto" />
            <div className="leading-tight">
              <div className="font-display text-lg">VIDO</div>
              <div className="text-[10px] uppercase tracking-widest opacity-80">Vital Vision Integrated Development</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-7 text-sm">
            <Link to="/" className="text-gold font-semibold">Home</Link>
            <Link to="/about" className="hover:text-gold">About Us</Link>
            <Link to="/programs" className="hover:text-gold">Thematic Focus</Link>
            <Link to="/governance" className="hover:text-gold">Governance</Link>
            <Link to="/board" className="hover:text-gold">Board & CEO</Link>
            <Link to="/news" className="hover:text-gold">News & Events</Link>
            <Link to="/diaspora" className="hover:text-gold">Diaspora</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden md:inline-flex items-center gap-2 bg-gold text-gold-foreground px-4 py-2 rounded-sm text-sm font-semibold hover:brightness-110 transition">
              Partner With Us <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-primary-foreground p-1 hover:text-gold transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-primary border-t border-white/10 px-4 py-4 space-y-3 text-sm">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gold font-semibold">Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">About Us</Link>
            <Link to="/programs" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">Thematic Focus</Link>
            <Link to="/governance" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">Governance</Link>
            <Link to="/board" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">Board & CEO</Link>
            <Link to="/news" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">News & Events</Link>
            <Link to="/diaspora" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">Diaspora</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-gold">Contact</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block mt-2 bg-gold text-gold-foreground text-center py-2 font-semibold rounded-sm">
              Partner With Us
            </Link>
          </div>
        )}
      </header>

      {/* HERO */}
      <section ref={heroRef} className="relative">
        <div className="relative h-[560px] md:h-[620px] overflow-hidden">
          <img src={heroImg} alt="VIDO community" className="w-full h-full object-cover" width={1280} height={720} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-editorial">
              <div className="max-w-3xl text-primary-foreground">
                <div className="inline-block text-[11px] uppercase tracking-[0.3em] bg-gold text-gold-foreground px-3 py-1 mb-4">
                  Indigenous NGO · ACSO Reg. No. 8042 · Proclamation 1113/2019
                </div>
                <h1 className="font-display text-4xl md:text-6xl leading-[1.08] text-balance">
                  Driven by local wisdom, guided by evidence — <span className="italic text-gold">dedicated to lasting community resilience</span>.
                </h1>
                <p className="mt-5 text-base md:text-lg opacity-90 max-w-2xl leading-relaxed">
                  Vital Vision Integrated Development Organization (VIDO) delivers integrated health, WASH, food security, education, livelihoods and rights programs across Ethiopia along the humanitarian–development–peace nexus.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/programs" className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-6 py-3.5 rounded-sm font-semibold hover:brightness-110 transition shadow-md">
                    Explore Thematic Focus <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/contact" className="inline-flex items-center gap-2 border border-white/50 px-6 py-3.5 rounded-sm font-semibold hover:bg-white/10 transition">
                    Partner With Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="bg-ink text-primary-foreground border-t border-white/10">
          <div className="container-editorial grid grid-cols-2 md:grid-cols-4 gap-6 py-7 text-center">
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold">{statWater.toLocaleString()}+</div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 mt-1">Clean Water Households</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold">{statMothers.toLocaleString()}+</div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 mt-1">Mothers &amp; Children / Year</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold">{statRegions}</div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 mt-1">Operational Regions</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold">{statYears} Years</div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 mt-1">Experience (Since 2021)</div>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE TABS */}
      <section id="about" className="relative py-20 bg-muted">
        <div className="container-editorial relative">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {(Object.keys(audienceTabs) as Array<keyof typeof audienceTabs>).map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`px-8 py-3 text-sm font-semibold rounded-sm transition ${
                  tab === k ? "bg-primary text-primary-foreground" : "bg-white text-foreground hover:bg-primary/10"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="bg-background rounded-sm shadow-[var(--shadow-soft)] p-8 md:p-12 grid md:grid-cols-2 gap-10 items-start border border-border">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight text-balance">{active.heading}</h2>
              <div className="w-24 h-[3px] bg-gold my-5" />
              <p className="text-muted-foreground text-[15px] leading-relaxed">{active.body}</p>
              <Link to="/programs" className="mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-sm text-sm font-semibold hover:bg-secondary transition">
                {active.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ul className="space-y-3">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm bg-muted/30 p-3 rounded-sm border border-border/50">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* VISION / MISSION / GOAL / PHILOSOPHY */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Our Foundation</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Vision, Mission &amp; Goal</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: "Vision", body: "A resilient, empowered community in which every individual enjoys the fundamental right to health, education and economic security." },
              { label: "Mission", body: "To empower vulnerable and marginalized communities to achieve self-reliance through integrated programs in livelihoods, education, health care and economic opportunity." },
              { label: "Goal", body: "To build community resilience and self-reliance through holistic, multi-sectoral solutions combining water, health, nutrition, education, food and livelihoods." },
            ].map((b) => (
              <div key={b.label} className="border border-border p-8 bg-muted/30 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{b.label}</div>
                  <div className="mt-4 font-display text-xl text-primary leading-snug">{b.body}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Philosophy Banner */}
          <div className="mt-8 bg-primary text-primary-foreground p-8 rounded-sm text-center">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">Our Guiding Philosophy</div>
            <p className="font-display text-2xl md:text-3xl max-w-3xl mx-auto leading-relaxed italic">
              “Driven by local wisdom, guided by evidence, and dedicated to lasting community resilience.”
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL BAND */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-editorial grid md:grid-cols-[auto_1fr] gap-8 items-center">
          <div className="w-24 h-24 rounded-full bg-white/10 border-4 border-gold/40 flex items-center justify-center shrink-0 mx-auto md:mx-0">
            <span className="font-display text-3xl text-gold">"</span>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Voices from the field</div>
            <p className="text-lg md:text-xl leading-relaxed font-display italic max-w-3xl">
              {testimonials[testimonialIdx].quote}
            </p>
            <div className="mt-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="font-semibold">{testimonials[testimonialIdx].name}</div>
                <div className="text-sm opacity-70">{testimonials[testimonialIdx].role}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)} className="w-9 h-9 rounded-full border border-white/30 hover:bg-white/10 flex items-center justify-center"><ChevronLeft className="w-4 h-4" /></button>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <span key={i} className={`w-2 h-2 rounded-full ${i === testimonialIdx ? "bg-gold" : "bg-white/30"}`} />
                  ))}
                </div>
                <button onClick={() => setTestimonialIdx((i) => (i + 1) % testimonials.length)} className="w-9 h-9 rounded-full border border-white/30 hover:bg-white/10 flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE TILES */}
      <section className="grid md:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.title} to={t.href} className="group relative h-64 md:h-80 overflow-hidden">
            <GraphicPanel className="w-full h-full group-hover:scale-105 transition duration-700" tone={t.title === "Diaspora Window" ? "ink" : "primary"} icon={t.icon} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-primary-foreground">
              <div className="text-[11px] uppercase tracking-widest text-gold opacity-90">{t.subtitle}</div>
              <div className="font-display text-3xl mt-1 group-hover:translate-x-1 transition">{t.title}</div>
              <div className="mt-3 h-[2px] w-12 bg-gold group-hover:w-20 transition-all" />
            </div>
          </Link>
        ))}
      </section>

      {/* THEMATIC FOCUS (SECTION 06) */}
      <section id="programs" className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 06 · Partner Alignment</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Nine Program Areas. One Integrated Model.</h2>
            <p className="mt-3 text-muted-foreground text-sm">
              Mapped directly onto UN agencies, bilateral donors, and the SDGs along the humanitarian-development-peace nexus.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {axes.map(({ icon: Icon, title, body, sdg, partners }) => (
              <div key={title} className="border border-border bg-muted/20 p-6 hover:border-gold hover:bg-background transition flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 bg-primary/10 text-primary flex items-center justify-center rounded-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest bg-gold/20 text-gold-foreground px-2 py-0.5 rounded font-semibold">
                      {sdg}
                    </span>
                  </div>
                  <div className="font-display text-xl text-primary leading-snug">{title}</div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{body}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 text-[11px] text-muted-foreground">
                  <span className="font-semibold text-primary">Partners:</span> {partners}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNANCE / ORGANOGRAM */}
      <section id="governance" className="bg-muted py-20">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 09 · Governance</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">General Assembly → Board of Directors → Executive Director</h2>
            <p className="mt-3 text-muted-foreground text-sm">
              The supreme General Assembly elects the Board of Directors (9 members), which directs VIDO towards its vision and oversees daily operations led by the Executive Director.
            </p>
          </div>
          <div className="grid gap-3 max-w-3xl mx-auto">
            {[
              { l: "General Assembly", d: "The Supreme Body · Member Professionals" },
              { l: "Board of Directors", d: "Strategic Oversight · 9 Leaders Chaired by Prof. Yifru Berhan Mitke" },
              { l: "Executive Director", d: "Daily Operations · Tadesse Atlabachew Abegaz (PhD Candidate)" },
            ].map((n, i) => (
              <div key={n.l} className="bg-background border-l-4 border-gold p-5 flex items-center justify-between" style={{ marginLeft: `${i * 20}px` }}>
                <div>
                  <div className="font-display text-lg text-primary">{n.l}</div>
                  <div className="text-xs text-muted-foreground mt-1">{n.d}</div>
                </div>
                <Building2 className="w-5 h-5 text-primary/60" />
              </div>
            ))}
          </div>

          {/* Directorates Breakdown */}
          <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div className="bg-background border border-border p-5">
              <div className="text-[10px] uppercase tracking-widest text-gold font-semibold">Program Directorates (3)</div>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>• Health &amp; Education Directorate</li>
                <li>• Environment &amp; Agriculture Directorate</li>
                <li>• Peace, Youth &amp; Digital Directorate</li>
              </ul>
            </div>
            <div className="bg-background border border-border p-5">
              <div className="text-[10px] uppercase tracking-widest text-gold font-semibold">Support Directorates (4)</div>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>• Finance &amp; HR Administration Directorate</li>
                <li>• Partnership &amp; Resource Mobilization Directorate</li>
                <li>• Monitoring &amp; Evaluation Directorate</li>
                <li>• Information Technology Directorate</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMMITMENTS TO PARTNERS (SECTION 11) */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 11 · Institutional Standards</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Our Commitments to Partners</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Compliant with the financial, safeguarding, and accountability standards required by UN agencies (HACT, UN Partner Portal) and bilateral partners.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {partnerCommitments.map((pc) => (
              <div key={pc.title} className="border border-border bg-muted/20 p-5 hover:border-gold transition">
                <div className="font-semibold text-primary text-sm">{pc.title}</div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{pc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOARD LEADERSHIP */}
      <section id="board" className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center mb-12">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Board &amp; Chief Executive</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary">Nine Leaders Steering the Vision</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-sm text-muted-foreground mt-3 max-w-xl mx-auto">
              Senior leaders in health, education, municipal administration, and traditional medicine governing VIDO.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {board.map((p) => {
              const initials = p.name.replace(/^(Mr\.|Dr\.|Prof\.|Hakim)\s+/i, "").split(/\s+/).map(w => w[0]).slice(0, 2).join("");
              return (
                <div key={p.name} className="border border-border bg-background hover:border-gold transition overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[4/5] bg-gradient-to-br from-primary/10 to-gold/10 relative overflow-hidden border-b border-border">
                    {boardPhotos[p.name] ? (
                      <img src={boardPhotos[p.name]} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-primary/40">
                        <div className="font-display text-6xl">{initials}</div>
                        <div className="text-[10px] uppercase tracking-widest mt-3 opacity-70">Photo coming soon</div>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gold font-semibold">{p.role}</div>
                      <div className="font-display text-primary text-lg mt-1 leading-snug">{p.name}</div>
                      <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{p.bio}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIASPORA CTA */}
      <section id="diaspora" className="bg-ink text-primary-foreground py-16">
        <div className="container-editorial grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Diaspora Engagement Window</div>
            <h2 className="font-display text-3xl md:text-4xl text-balance">Bring your skills home — from anywhere in the world.</h2>
            <p className="mt-3 opacity-80 max-w-2xl text-sm leading-relaxed">
              Ethiopian professionals abroad can co-invest technical skills, virtual mentorship, or project capital into live thematic programs in Ethiopia.
            </p>
          </div>
          <Link to="/diaspora" className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-6 py-3 rounded-sm font-semibold hover:brightness-110 transition whitespace-nowrap">
            Open Diaspora Portal <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-primary text-primary-foreground">
        <div className="container-editorial py-14 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="VIDO" className="h-10 w-auto" />
              <div>
                <div className="font-display text-lg">VIDO</div>
                <div className="text-[10px] uppercase tracking-widest opacity-70">Vital Vision Integrated Development</div>
              </div>
            </div>
            <p className="text-xs opacity-80 mt-4 leading-relaxed">
              Vital Vision Integrated Development Organization — an indigenous, non-governmental, not-for-profit, non-religious, and non-political organization officially registered with FDRE ACSO under Proclamation No. 1113/2019 with Registration No. 8042.
            </p>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest text-gold mb-3">Explore</div>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
              <li><Link to="/programs" className="hover:text-gold">Thematic Focus</Link></li>
              <li><Link to="/governance" className="hover:text-gold">Governance</Link></li>
              <li><Link to="/board" className="hover:text-gold">Board & CEO</Link></li>
              <li><Link to="/news" className="hover:text-gold">News & Events</Link></li>
              <li><Link to="/diaspora" className="hover:text-gold">Diaspora Window</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest text-gold mb-3">Contact Us</div>
            <ul className="space-y-2 text-sm opacity-90">
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /> +251 937 594 444 (Mobile)</li>
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /> +251 978 787 601 (Office)</li>
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0" /> tadeat@vitalvisiondevelopment.org</li>
              <li className="flex items-start gap-2"><Globe className="w-4 h-4 mt-0.5 shrink-0" /> www.vitalvisiondevelopment.org</li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest text-gold mb-3">Headquarters</div>
            <ul className="space-y-2 text-sm opacity-90">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Africa Building, 2nd Floor, Office No. 209, Jemmo Michael, Nifas Silk-Lafto Sub-City, Addis Ababa, Ethiopia · P.O. Box 8058</span>
              </li>
              <li className="opacity-80 text-xs mt-3">
                Executive Director<br />
                <span className="opacity-100 font-semibold">Tadesse Atlabachew Abegaz (PhD Candidate)</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-editorial py-5 flex items-center justify-between flex-wrap gap-4 text-xs opacity-70">
            <div>© {new Date().getFullYear()} Vital Vision Integrated Development Organization. All rights reserved.</div>
            <div className="flex gap-4">
              <Link to="/governance" className="hover:text-gold">Governance</Link>
              <Link to="/about" className="hover:text-gold">Commitments</Link>
              <Link to="/contact" className="hover:text-gold">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
