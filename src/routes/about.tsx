import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MapPin, Phone, Mail, Heart, Droplets, HeartPulse, BookOpen,
  Sprout, Users, Shield, Target, Check, Clock, Scale, FileText, CheckCircle2,
  Award, Globe, Sparkles, Building2,
} from "lucide-react";
import logoImg from "@/assets/VIDO-logo.png";
import { GraphicPanel } from "@/components/graphic-panel";

export const Route = createFileRoute("/about")({
  component: About,
});

const glanceData = [
  { item: "Legal Name", value: "Vital Vision Integrated Development Organization (VIDO)" },
  { item: "Organization Type", value: "National (indigenous) non-governmental, not-for-profit, non-religious, non-political civil society organization" },
  { item: "Legal Status", value: "Officially registered at the federal government level as a Local Organization with ACSO, FDRE, under Proclamation No. 1113/2019" },
  { item: "Registration Number", value: "8042" },
  { item: "Established", value: "2021 as a volunteer club; re-registered as an NGO by 2026" },
  { item: "Recognized Experience", value: "Five years (since 2021): volunteer club 2021–2026; officially registered NGO at federal level in 2026" },
  { item: "Headquarters", value: "Africa Building, 2nd Floor, Office No. 209, Jemmo Michael, Nifas Silk-Lafto Sub-City, Addis Ababa · P.O. Box 8058" },
  { item: "Operational Coverage", value: "11 regional administrations/states across Ethiopia (organized into 9 operational zones)" },
  { item: "Target Groups", value: "Women, children, youth, people living with HIV, IDPs, refugees & host communities, pastoralists, smallholders, persons with disabilities" },
  { item: "Governance", value: "General Assembly · Board of Directors (9 members) · Executive Director · 7 Directorates" },
  { item: "Executive Director", value: "Tadesse Atlabachew Abegaz (PhD Candidate)" },
  { item: "Official Contact", value: "tadeat@vitalvisiondevelopment.org · +251 937 594 444 · +251 978 787 601" },
];

const impactStats = [
  { count: "12,000+", label: "Households with clean water access" },
  { count: "8,500+", label: "Mothers & children reached annually with maternal health & nutrition" },
  { count: "3,200+", label: "Out-of-school youth enrolled in alternative basic education" },
  { count: "2,500+", label: "Women & youth trained in market-relevant skills & enterprise" },
  { count: "1,200+", label: "Farmers trained in conservation agriculture" },
  { count: "60+ ha", label: "Degraded land under active ecological restoration" },
  { count: "40+", label: "Community peace councils established (15 conflicts resolved)" },
  { count: "88", label: "Public schools in education partnership (~150,000 students reached)" },
];

const strategicObjectives = [
  {
    code: "SO1",
    title: "Empowerment",
    body: "Strengthen the capacity, confidence and agency of vulnerable groups, especially women, youth and children.",
  },
  {
    code: "SO2",
    title: "Basic Services",
    body: "Improve access to safe water, sanitation, primary health care, nutrition and quality education.",
  },
  {
    code: "SO3",
    title: "Economic Resilience",
    body: "Promote skills, food production and sustainable income that move households out of poverty.",
  },
  {
    code: "SO4",
    title: "Environmental Sustainability",
    body: "Build climate-resilient, environmentally sound practices into infrastructure and livelihoods.",
  },
];

const coreValues = [
  { num: "01", title: "Integrity & Honesty", desc: "Highest ethical standards in everything we do." },
  { num: "02", title: "Transparency", desc: "Openness and clarity in all transactions and operations." },
  { num: "03", title: "Accountability", desc: "Responsible stewardship to communities, donors, and government." },
  { num: "04", title: "Equity & Justice", desc: "Non-discrimination, gender equity, and fairness for all individuals." },
];

const guidingPrinciples = [
  "Meaningful community participation at every stage of the project lifecycle.",
  "Building on existing local capacity and engineering for long-term sustainability.",
  "Gender equality and proactive disability inclusion across all programs.",
  "Needs-based, evidence-informed multi-sectoral programming.",
  "Do No Harm and proactive conflict sensitivity in fragile contexts.",
  "Rigorous coordination and synergy with government plans and multilateral partners.",
];

const programCycle = [
  { step: "01", name: "Community-Led Assessment", desc: "Grassroots dialogue engaging women, men, youth, elders & local leaders." },
  { step: "02", name: "Alignment with Public Plans", desc: "Harmonizing with woreda, regional, and national growth frameworks." },
  { step: "03", name: "Multi-Sectoral Design", desc: "Integrating WASH, health, education, and food security in one project." },
  { step: "04", name: "Local Implementation", desc: "Delivering side by side with community groups and local institutions." },
  { step: "05", name: "MEAL & Board Review", desc: "Quarterly reviews, disaggregated data, baselines, and transparent audits." },
  { step: "06", name: "Handover & Sustainability", desc: "Full community ownership and structured exit strategy within 3 to 5 years." },
];

const partnerCommitments = [
  { title: "Financial Management", desc: "Comprehensive finance manual, segregation of duties, dedicated project accounts, and monthly reconciliations." },
  { title: "Independent Annual Audit", desc: "Statutory audit conducted annually by a licensed independent certified audit firm." },
  { title: "Competitive Procurement", desc: "Transparent procurement thresholds, documented quotation procedures, and oversight committee." },
  { title: "PSEA & Safeguarding", desc: "Zero tolerance for sexual exploitation and abuse; child and adult safeguarding policies, training, and focal point." },
  { title: "Anti-Fraud & Sanctions", desc: "Zero tolerance for fraud/corruption; thorough screening against UN Security Council sanctions lists." },
  { title: "Accountability to Affected People", desc: "Community-based feedback and complaints mechanisms provided in local regional languages." },
  { title: "Fiduciary Independence", desc: "Annual conflict-of-interest declarations; board members recuse themselves from decisions involving entities they serve." },
  { title: "UN & International Alignment", desc: "Compliant with UN Partner Portal, HACT capacity assessments, and US Government pre-award criteria." },
];

const regions = [
  { name: "Oromia", desc: "WASH, Health & Nutrition, Education, Environment, Women & Youth, Peace & Governance" },
  { name: "South, Central & SW Ethiopia", desc: "WASH, Education, Environment & Livelihoods, Women & Youth, Peace & Governance" },
  { name: "Addis Ababa (HQ)", desc: "Health & Nutrition, Education, Women & Youth, Urban Innovation" },
  { name: "Afar", desc: "Pastoralist WASH, Women & Youth, Community Peacebuilding" },
  { name: "Benishangul-Gumuz", desc: "WASH, Environment & Climate Action, Peace & Governance" },
  { name: "Amhara", desc: "Primary Health Care, Nutrition, Youth & Women Empowerment" },
  { name: "Tigray", desc: "Health Systems Restoration, Nutrition & Peacebuilding" },
  { name: "Sidama", desc: "WASH, Sustainable Agriculture & Environmental Livelihoods" },
  { name: "Gambella", desc: "Alternative Education Pathways & Youth Support" },
];

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* TOP BAR */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-editorial flex items-center justify-between py-2">
          <div className="flex items-center gap-4 opacity-90">
            <Link to="/" className="hover:opacity-100">&larr; Home</Link>
            <span className="opacity-40">|</span>
            <Link to="/contact" className="hover:opacity-100">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Africa Building, Jemmo Michael, Addis Ababa</span>
          </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <header className="bg-primary text-primary-foreground border-t border-white/10 sticky top-0 z-40 backdrop-blur bg-primary/95">
        <div className="container-editorial flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="VIDO" className="h-10 w-auto" />
            <div className="leading-tight">
              <div className="font-display text-lg">VIDO</div>
              <div className="text-[10px] uppercase tracking-widest opacity-80">Vital Vision Integrated Development</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-7 text-sm">
            <Link to="/" className="hover:text-gold">Home</Link>
            <Link to="/about" className="text-gold font-semibold">About Us</Link>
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
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="relative h-80 md:h-[420px] overflow-hidden">
          <GraphicPanel className="w-full h-full" tone="ink" sublabel="About VIDO" label="Driven by local wisdom, guided by evidence." />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-editorial">
              <div className="max-w-3xl text-primary-foreground">
                <div className="inline-block text-[11px] uppercase tracking-[0.3em] bg-gold text-gold-foreground px-3 py-1 mb-4">
                  Indigenous NGO · ACSO Reg. No. 8042 · Proclamation 1113/2019
                </div>
                <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance">
                  About <span className="italic text-gold">VIDO</span>
                </h1>
                <p className="mt-4 text-base md:text-lg opacity-90 max-w-2xl leading-relaxed">
                  Vital Vision Integrated Development Organization is an Ethiopian, non-profit, non-political, and non-religious organization delivering integrated health, WASH, food security, education, and livelihood programs for vulnerable communities across Ethiopia.
                </p>
                <div className="mt-4 text-xs uppercase tracking-widest text-gold font-semibold">
                  “Driven by local wisdom, guided by evidence, dedicated to lasting community resilience.”
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIZATION AT A GLANCE */}
      <section className="py-20 bg-background border-b border-border">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Institutional Identity</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Organization at a Glance</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Official registration, governance, and operational credentials legally recognized at the federal government level.
            </p>
          </div>

          <div className="max-w-4xl mx-auto border border-border bg-muted/20 overflow-hidden shadow-sm">
            <div className="divide-y divide-border">
              {glanceData.map((g, idx) => (
                <div key={g.item} className={`grid md:grid-cols-3 p-4 text-sm ${idx % 2 === 0 ? "bg-background" : "bg-muted/30"}`}>
                  <div className="font-semibold text-primary">{g.item}</div>
                  <div className="md:col-span-2 text-foreground/90 mt-1 md:mt-0 leading-relaxed">{g.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR IMPACT NUMBERS */}
      <section className="py-20 bg-ink text-primary-foreground">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Track Record</div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight">Cumulative Results Across Sectors</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="opacity-80 text-sm">Documented self-reported achievements delivered across program areas in Ethiopia.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((s) => (
              <div key={s.label} className="border border-white/10 p-6 bg-white/5 rounded-sm hover:border-gold transition">
                <div className="font-display text-3xl md:text-4xl text-gold">{s.count}</div>
                <div className="text-xs opacity-80 mt-2 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION / MISSION / GOAL / PHILOSOPHY */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Guiding Compass</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Vision, Mission & Philosophy</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: "Vision", body: "A resilient, empowered community in which every individual enjoys the fundamental right to health, education and economic security." },
              { label: "Mission", body: "To empower vulnerable and marginalized communities to achieve self-reliance through integrated programs in livelihoods, education, health care and economic opportunity." },
              { label: "Goal", body: "To build community resilience and self-reliance through holistic, multi-sectoral solutions combining water, health, nutrition, education, food and livelihoods." },
            ].map((b) => (
              <div key={b.label} className="border border-border p-8 bg-background flex flex-col justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{b.label}</div>
                  <div className="mt-4 font-display text-xl text-primary leading-snug">{b.body}</div>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60 text-xs text-muted-foreground uppercase tracking-widest">
                  VIDO Foundational Pillar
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

      {/* OUR STORY & BACKGROUND */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Our Story &amp; Background</div>
              <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight text-balance">
                From a volunteer club to a <span className="italic text-gold">federally registered NGO</span>.
              </h2>
              <div className="w-24 h-[3px] bg-gold my-5" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                Vital Vision Integrated began in 2021 as a volunteer club founded by a group of friends and colleagues united by a shared commitment to caring for people, birds, animals, and nature. Pooling their expertise, knowledge, financial contributions, labor, and materials, members carried out impactful community and environmental initiatives from the ground up.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                Driven by the remarkable and encouraging results of the club’s work, members decided to elevate the initiative into a formal non-governmental organization, enabling the same mission to reach more people with the structured management and governance of a registered institution.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                In July 2026, it was officially registered with registration number 8042 and established under the Authority for Civil Society Organizations (ACSO) of the Federal Democratic Republic of Ethiopia under Proclamation No. 1113/2019 as Vital Vision Integrated Development Organization.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                Today, the organization continues existing initiatives while scaling up new programs through structured, integrated project management creating lasting impact for humanity, different communities, wildlife, birds, and the natural environment.
              </p>
            </div>
            <div className="relative">
              <GraphicPanel className="w-full h-88 rounded-sm shadow-[var(--shadow-lift)]" tone="primary" label="Five Years Recognized Experience" sublabel="2021 Volunteer Club · 2026 Registered NGO" />
              <div className="absolute -bottom-6 -left-6 bg-gold text-gold-foreground px-6 py-4 rounded-sm shadow-lg hidden md:block">
                <div className="font-display text-2xl leading-none">2021 — 2026</div>
                <div className="text-[10px] uppercase tracking-widest mt-1">Five Years of Practical Experience</div>
                <div className="text-[10px] uppercase tracking-widest mt-0.5 opacity-90">ACSO Reg. No. 8042</div>
              </div>
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="grid md:grid-cols-4 gap-4 mt-10">
            <div className="border border-border p-5 bg-muted/30">
              <div className="font-display text-2xl text-gold">2021</div>
              <div className="font-semibold text-primary mt-1 text-sm">Volunteer Club Founded</div>
              <p className="text-xs text-muted-foreground mt-2">Colleagues and friends united to care for people, wildlife, birds, and nature.</p>
            </div>
            <div className="border border-border p-5 bg-muted/30">
              <div className="font-display text-2xl text-gold">2021–2026</div>
              <div className="font-semibold text-primary mt-1 text-sm">Five Years of Grassroots Work</div>
              <p className="text-xs text-muted-foreground mt-2">Carrying out self-funded community, WASH, and environmental initiatives.</p>
            </div>
            <div className="border border-border p-5 bg-muted/30">
              <div className="font-display text-2xl text-gold">Formalization</div>
              <div className="font-semibold text-primary mt-1 text-sm">Elevating into an NGO</div>
              <p className="text-xs text-muted-foreground mt-2">Members resolved to formalize the club to scale impact and ensure institutional accountability.</p>
            </div>
            <div className="border border-border p-5 bg-muted/30">
              <div className="font-display text-2xl text-gold">2026</div>
              <div className="font-semibold text-primary mt-1 text-sm">ACSO Federal Registration</div>
              <p className="text-xs text-muted-foreground mt-2">Officially licensed under Proclamation 1113/2019 with Registration No. 8042.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC OBJECTIVES */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Strategic Direction</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Four Strategic Objectives</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">Four guiding pillars directing all program formulation and capital deployment.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strategicObjectives.map((so) => (
              <div key={so.code} className="border border-border bg-background p-6 hover:border-gold transition flex flex-col justify-between">
                <div>
                  <div className="text-xs font-display text-gold uppercase tracking-widest">{so.code}</div>
                  <div className="font-display text-xl text-primary mt-2">{so.title}</div>
                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{so.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES, GUIDING PRINCIPLES & HUMANITARIAN STANDARDS */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Core Values */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Institutional Ethics</div>
              <h2 className="font-display text-3xl text-primary leading-tight">Core Values</h2>
              <div className="w-16 h-[3px] bg-gold my-5" />
              <div className="grid sm:grid-cols-2 gap-4">
                {coreValues.map((v) => (
                  <div key={v.num} className="border border-border p-5 bg-muted/20">
                    <div className="text-gold font-display text-lg">{v.num}</div>
                    <div className="font-semibold text-primary text-sm mt-1">{v.title}</div>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>

              {/* Humanitarian Standards */}
              <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-sm">
                <div className="font-display text-lg text-primary flex items-center gap-2">
                  <Shield className="w-5 h-5 text-gold" /> Humanitarian Principles &amp; Standards
                </div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  VIDO adheres strictly to humanity, neutrality, impartiality, and independence. Our humanitarian interventions align with the <strong>Core Humanitarian Standard (CHS)</strong>, <strong>Sphere Standards</strong>, and the <strong>Code of Conduct for the International Red Cross and Red Crescent Movement and NGOs</strong>.
                </p>
              </div>
            </div>

            {/* Guiding Principles */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Methodology</div>
              <h2 className="font-display text-3xl text-primary leading-tight">Guiding Principles</h2>
              <div className="w-16 h-[3px] bg-gold my-5" />
              <ul className="space-y-3">
                {guidingPrinciples.map((p) => (
                  <li key={p} className="flex items-start gap-3 border border-border p-4 bg-muted/10">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-foreground/90 leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* THE VIDO PROGRAM CYCLE */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Engagement Architecture</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">The VIDO Program Cycle</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Our 6-stage delivery methodology ensures community voice at initiation and full community self-reliance at exit within 3 to 5 years.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {programCycle.map((c) => (
              <div key={c.step} className="border border-border bg-background p-6 hover:border-gold transition relative">
                <div className="font-display text-4xl text-gold/30 absolute top-4 right-5">{c.step}</div>
                <div className="font-display text-lg text-primary">{c.name}</div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENTS TO PARTNERS (SECTION 11) */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Fiduciary &amp; Safeguarding Standards</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Our Commitments to Partners</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              VIDO meets the rigorous financial, safeguarding, and compliance criteria required by UN agencies (HACT, UN Partner Portal) and bilateral donors.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {partnerCommitments.map((pc) => (
              <div key={pc.title} className="border border-border bg-muted/20 p-5 hover:border-gold transition flex flex-col justify-between">
                <div>
                  <div className="font-semibold text-primary text-sm">{pc.title}</div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{pc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GEOGRAPHIC REACH */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Operational Footprint</div>
              <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight text-balance">
                Active in <span className="italic text-gold">Nine Operational Regions</span>
              </h2>
              <div className="w-24 h-[3px] bg-gold my-5" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Licensed across all federal territories of Ethiopia, VIDO operates integrated programs adapted to regional priorities, from pastoralist Afar to highland Oromia and urban Addis Ababa.
              </p>
              <div className="space-y-2.5">
                {regions.map((r) => (
                  <div key={r.name} className="flex items-start gap-2.5 text-xs bg-background p-3 border border-border">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-primary">{r.name}:</strong> <span className="text-muted-foreground">{r.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <GraphicPanel className="w-full h-[480px] rounded-sm shadow-[var(--shadow-lift)]" tone="primary" label="11 Regional Territories" sublabel="Nationwide ACSO Mandate · 9 Program Zones" />
            </div>
          </div>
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
              <li><Link to="/" className="hover:text-gold">Home</Link></li>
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
