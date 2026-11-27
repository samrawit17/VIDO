import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  Building2, Shield, Check, ArrowRight, Heart, MapPin, Users, Scale, Phone,
  Mail, Linkedin, Globe, CheckCircle2,
} from "lucide-react";
import logoImg from "@/assets/VIDO-logo.png";
import betreImg from "@/assets/Directorates/BetrePic.jpeg";
import tadesseBelayImg from "@/assets/Directorates/Tadesse Belay.jpeg";
import selamAyenewImg from "@/assets/Directorates/Selamawit Ayenew.jpg";
import amareMekonenImg from "@/assets/Directorates/Amare Mekonen.jpeg";
import tegegneAkliluImg from "@/assets/Directorates/Tegegne Aklilu.jpeg";
import samueleImg from "@/assets/Directorates/DrSamuele Mengistu Urge.jpeg";
import awekeImg from "@/assets/Directorates/Dr Aweke Moges.jpeg";
import mandefroImg from "@/assets/Directorates/Mr. Mandefro Haile.jpeg";

export const Route = createFileRoute("/governance")({
  component: Governance,
});

const boardMembers = [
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

const programDirectorates = [
  {
    name: "Health & Education Directorate",
    director: "Dr. Samuele Mengistu Urge",
    role: "Director",
    category: "Program Directorate",
    photo: samueleImg,
    focus: [
      "Strengthening kebele primary health care delivery and health systems",
      "Expanding Early Childhood Development (ECD) and quality basic education",
      "Building institutional capacity and health extension worker training",
    ],
  },
  {
    name: "Environment & Agriculture Directorate",
    director: "Amare Mekonen",
    role: "Director",
    category: "Program Directorate",
    photo: amareMekonenImg,
    focus: [
      "Promoting climate-resilient conservation agriculture and soil fertility",
      "Environmental protection, watershed management, and reforestation",
      "Community indigenous seed banks and climate disaster risk reduction",
    ],
  },
  {
    name: "Peace, Youth & Digital Directorate",
    director: "Tadesse Belay",
    role: "Director",
    category: "Program Directorate",
    photo: tadesseBelayImg,
    focus: [
      "Empowering youth and women through market-relevant vocational enterprise",
      "Advancing community-led traditional reconciliation and peacebuilding",
      "Enhancing digital literacy, innovative tech adoption, and youth inclusion",
    ],
  },
];

const supportDirectorates = [
  {
    name: "Finance & HR Administration Directorate",
    director: "Selamawit Ayenew",
    role: "Director",
    category: "Support Directorate",
    photo: selamAyenewImg,
    focus: [
      "Managing financial transparency, project accounting, and internal controls",
      "Human resources development, staff safeguarding, and recruitment",
      "Compliance with federal ACSO regulations and statutory annual audits",
    ],
  },
  {
    name: "Partnership & Resource Mobilization Directorate",
    director: "Dr. Aweke Moges",
    role: "Director",
    category: "Support Directorate",
    photo: awekeImg,
    focus: [
      "Fostering strategic alliances with UN agencies, bilateral donors, and INGOs",
      "Mobilizing diversified capital, grant proposals, and philanthropic partnerships",
      "Facilitating public-private collaborations and donor compliance alignment",
    ],
  },
  {
    name: "Monitoring & Evaluation Directorate",
    director: "Tegegne Akililu",
    role: "Director",
    category: "Support Directorate",
    photo: tegegneAkliluImg,
    focus: [
      "MEAL framework governance, results tracking, and disaggregated indicators",
      "Data collection, impact assessments, baselines, and endline evaluations",
      "Quarterly accountability reporting directly to the Board of Directors",
    ],
  },
  {
    id: "it-advisor",
    name: "Information Technology Directorate",
    director: "BetreMariyam Yosef",
    role: "IT Advisor",
    category: "Support Directorate",
    photo: betreImg,
    linkedin: "https://www.linkedin.com/in/betremariyamyosef/",
    focus: [
      "Digital transformation, infrastructure development, and systems integration",
      "Cybersecurity, institutional data protection, and enterprise platforms",
      "Capacity building, digital literacy outreach, and program analytics",
    ],
  },
];

const executiveOps = [
  {
    name: "Deputy Executive Officer",
    director: "Mr. Mandefro Haile",
    role: "Deputy Executive Officer",
    category: "Executive Leadership",
    photo: mandefroImg,
    focus: [
      "Operational leadership, inter-directorate coordination, and field oversight",
      "Organizational capacity building and operational staff development",
      "Program monitoring, quality assurance, representation, and advocacy",
    ],
  },
];

const governanceCommitments = [
  { title: "Statutory Independence", desc: "Annual conflict-of-interest declarations; board members recuse themselves from decisions involving government entities they serve." },
  { title: "Statutory Independent Audit", desc: "Mandatory annual audit conducted by a licensed, certified independent accounting firm under ACSO standards." },
  { title: "Zero-Leakage Fiduciary Policy", desc: "Rigorous segregation of duties, dedicated project accounts, and transparent competitive procurement." },
  { title: "PSEA & Safeguarding", desc: "Zero tolerance for sexual exploitation, abuse, and harassment with dedicated focal points and training." },
  { title: "Accountability to Affected People", desc: "Community-based feedback and complaints mechanisms active in all field operational zones." },
  { title: "Quarterly Board Reviews", desc: "Quarterly review of programmatic MEAL metrics, financial disclosures, and operational benchmarks." },
];

function Governance() {
  const location = useLocation();

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash || location.hash;
      if (!hash) return;
      const targetId = hash.replace(/^#/, "");
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    scrollToHash();
    const timer1 = setTimeout(scrollToHash, 150);
    const timer2 = setTimeout(scrollToHash, 500);

    window.addEventListener("hashchange", scrollToHash);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [location.hash]);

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
            <Link to="/about" className="hover:text-gold">About Us</Link>
            <Link to="/programs" className="hover:text-gold">Thematic Focus</Link>
            <Link to="/governance" className="text-gold font-semibold">Governance</Link>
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
      <section className="bg-primary text-primary-foreground py-20 md:py-24">
        <div className="container-editorial text-center max-w-3xl">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Institutional Oversight &amp; Compliance</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance">
            Governance &amp; <span className="italic text-gold">Structure</span>
          </h1>
          <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
          <p className="text-sm md:text-base opacity-90 max-w-2xl mx-auto leading-relaxed">
            Registered at the federal level with the Authority for Civil Society Organizations (ACSO) under Proclamation No. 1113/2019 with Registration No. 8042. Our governance architecture guarantees transparency, ethical stewardship, and community empowerment.
          </p>
        </div>
      </section>

      {/* ORGANOGRAM */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 09 · Accountability Flow</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Organizational Structure</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              The General Assembly elects the Board of Directors, which sets policy and oversees the Executive Director. Daily operations are driven through three program and four support directorates.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <div className="border-l-4 border-gold p-6 bg-background shadow-sm">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <div className="font-display text-2xl text-primary">General Assembly</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">The Supreme Body</div>
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground mt-3 leading-relaxed">
                The supreme authority of VIDO, comprised of member professionals. The General Assembly reviews overall organizational performance, sets long-term strategy, and elects the Board of Directors.
              </p>
            </div>

            <div className="border-l-4 border-gold p-6 bg-background shadow-sm ml-6 md:ml-10">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <div className="font-display text-2xl text-primary">Board of Directors</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Strategic Direction &amp; Fiduciary Oversight (9 Members)</div>
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground mt-3 leading-relaxed">
                Chaired by Prof. Yifru Berhan Mitke (former Minister of Health). The Board approves annual plans, budgets, policies, and external auditors, meeting quarterly to review MEAL progress.
              </p>
            </div>

            <div className="border-l-4 border-gold p-6 bg-background shadow-sm ml-12 md:ml-20">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <div className="font-display text-2xl text-primary">Executive Director &amp; Board Secretary</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Day-to-Day Operations · Tadesse Atlabachew Abegaz (PhD Candidate)</div>
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground mt-3 leading-relaxed">
                Leads executive management and country operations, manages staff, and coordinates program delivery across all regional operational zones, accountable directly to the Board of Directors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORATES: PROGRAM & SUPPORT */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Operational Backbone</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Seven Directorates</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Divided into 3 Program Directorates and 4 Support Directorates, supported by the Deputy Executive Officer.
            </p>
          </div>

          {/* Program Directorates */}
          <div className="mb-12">
            <div className="border-b border-gold/40 pb-2 mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl text-primary">Program Directorates (3)</h3>
              <span className="text-xs text-muted-foreground uppercase tracking-widest">Core Field Delivery</span>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {programDirectorates.map((d) => (
                <article key={d.name} className="flex flex-col bg-muted/20 border border-border overflow-hidden hover:border-gold transition duration-300">
                  <div className="relative h-56 bg-muted flex items-center justify-center p-5 overflow-hidden">
                    {d.photo && (
                      <img src={d.photo} alt={d.director} className="max-h-full w-auto object-contain shadow-[var(--shadow-soft)]" />
                    )}
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold via-gold/60 to-transparent" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">{d.category}</div>
                      <div className="font-display text-xl text-primary mt-1">{d.name}</div>
                      <div className="text-sm font-semibold text-foreground/80 mt-1">{d.director} — <span className="font-normal text-muted-foreground">{d.role}</span></div>
                      <div className="mt-4 pt-4 border-t border-border space-y-2">
                        {d.focus.map((f) => (
                          <div key={f} className="text-xs text-muted-foreground flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Support Directorates */}
          <div className="mb-12">
            <div className="border-b border-gold/40 pb-2 mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl text-primary">Support Directorates (4)</h3>
              <span className="text-xs text-muted-foreground uppercase tracking-widest">Fiduciary, Compliance &amp; Technology</span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportDirectorates.map((d) => (
                <article key={d.name} id={d.id} className="flex flex-col bg-muted/20 border border-border overflow-hidden hover:border-gold transition duration-300">
                  <div className="relative h-52 bg-muted flex items-center justify-center p-4 overflow-hidden">
                    {d.photo && (
                      <img src={d.photo} alt={d.director} className="max-h-full w-auto object-contain shadow-[var(--shadow-soft)]" />
                    )}
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold via-gold/60 to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">{d.category}</div>
                      <div className="font-display text-lg text-primary mt-1 leading-snug">{d.name}</div>
                      <div className="text-xs font-semibold text-foreground/90 mt-1">
                        {d.director} {d.role && <span className="font-normal text-muted-foreground">({d.role})</span>}
                      </div>
                      {d.linkedin && (
                        <a href={d.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline mt-1">
                          <Linkedin className="w-3.5 h-3.5" /> LinkedIn Profile
                        </a>
                      )}
                      <div className="mt-3 pt-3 border-t border-border space-y-1.5">
                        {d.focus.map((f) => (
                          <div key={f} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                            <Check className="w-3 h-3 text-gold shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Deputy Executive Officer */}
          <div className="max-w-xl mx-auto mt-10">
            <article className="flex flex-col md:flex-row bg-muted/30 border border-border overflow-hidden hover:border-gold transition">
              <div className="relative w-full md:w-48 h-56 md:h-auto bg-muted flex items-center justify-center p-4">
                <img src={executiveOps[0].photo} alt={executiveOps[0].director} className="max-h-full w-auto object-contain" />
              </div>
              <div className="p-6 flex-1">
                <div className="text-[10px] uppercase tracking-widest text-gold font-semibold">Executive Operations</div>
                <div className="font-display text-2xl text-primary mt-1">{executiveOps[0].name}</div>
                <div className="font-semibold text-foreground/90 text-sm mt-0.5">{executiveOps[0].director}</div>
                <div className="mt-3 pt-3 border-t border-border space-y-1.5">
                  {executiveOps[0].focus.map((f) => (
                    <div key={f} className="text-xs text-muted-foreground flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* COMMITMENTS & FIDUCIARY POLICIES (SECTION 11) */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 11 · Institutional Integrity</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Governance &amp; Fiduciary Commitments</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Committed to the financial, safeguarding, and accountability standards required by UN agencies and international partners.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governanceCommitments.map((c) => (
              <div key={c.title} className="border border-border bg-background p-6 hover:border-gold transition">
                <div className="w-10 h-10 rounded-sm bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5 text-gold" />
                </div>
                <div className="font-display text-xl text-primary">{c.title}</div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{c.desc}</p>
              </div>
            ))}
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
