import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Droplets, HeartPulse, BookOpen, Sprout, Users, Shield, ArrowRight, Heart,
  Check, MapPin, Target, Activity, Flame, ShieldAlert, Award, Globe, Phone, Mail,
} from "lucide-react";
import { GraphicPanel } from "@/components/graphic-panel";
import logoImg from "@/assets/VIDO-logo.png";

export const Route = createFileRoute("/programs")({
  component: Programs,
});

const thematicAreas = [
  {
    icon: HeartPulse,
    title: "Health & Nutrition",
    sdgs: "SDGs 2, 3",
    partners: "WHO, UNICEF, WFP, UNFPA",
    interventions: [
      "Primary health care delivery strengthening at kebele level",
      "Maternal, newborn and child health (MNCH) service expansion",
      "Management of acute malnutrition and supplementary feeding",
      "Health extension worker (HEW) and volunteer training",
      "Restoration of clinical capacity in conflict and drought-affected woredas",
    ],
    impact: "8,500+ mothers and children reached each year with nutrition and maternal health services.",
  },
  {
    icon: Activity,
    title: "HIV/AIDS & Communicable Diseases",
    sdgs: "SDG 3",
    partners: "CDC, PEPFAR, Global Fund, UNAIDS",
    interventions: [
      "Targeted HIV prevention, testing, and linkage to ART treatment",
      "Treatment adherence counseling and retention in clinical care",
      "Comprehensive care, psychosocial support and economic strengthening for PLHIV",
      "Tuberculosis (TB) active case finding and disease surveillance support",
      "Community stigma reduction and sexual health education",
    ],
    impact: "Frontline HIV/AIDS prevention, testing and retention programs aligned with national health guidelines.",
  },
  {
    icon: Droplets,
    title: "WASH (Water, Sanitation & Hygiene)",
    sdgs: "SDG 6",
    partners: "UNICEF, WHO, IOM, ECHO",
    interventions: [
      "Construction and rehabilitation of community boreholes, water points, and shallow wells",
      "Promotion of household-level water treatment and safe water storage",
      "Construction of gender-segregated sanitation facilities in schools and health posts",
      "Community-Led Total Sanitation and Hygiene (CLTSH) triggering and open-defecation-free verification",
      "Establishment of sustainable kebele-level water management committees",
    ],
    impact: "12,000+ households provided with sustainable access to clean, safe drinking water.",
  },
  {
    icon: Sprout,
    title: "Food Security & Livelihoods",
    sdgs: "SDGs 1, 2",
    partners: "FAO, WFP, IFAD",
    interventions: [
      "Climate-resilient conservation agriculture and soil fertility enhancement",
      "Establishment of indigenous community seed banks and crop diversification",
      "Facilitation of Village Savings and Loan Associations (VSLAs) and microfinance access",
      "Agricultural cooperative development, value-chain processing, and market linkages",
      "Alternative income generation for pastoralist and smallholder households",
    ],
    impact: "1,200+ smallholder farmers trained in conservation agriculture and cooperative business.",
  },
  {
    icon: BookOpen,
    title: "Education",
    sdgs: "SDG 4",
    partners: "UNICEF, WFP, UNESCO",
    interventions: [
      "Expansion of Early Childhood Development (ECD) centers in underserved areas",
      "Rehabilitation of classroom infrastructure and safe learning environments",
      "Alternative basic education (ABE) pathways for out-of-school and pastoralist children",
      "Provision of learning materials, school feeding assistance, and student scholarships",
      "Strengthening parent-teacher-student associations (PTSAs) and school governance",
    ],
    impact: "3,200+ out-of-school youth enrolled; 88 public schools reached benefiting ~150,000 students.",
  },
  {
    icon: ShieldAlert,
    title: "Emergency Response",
    sdgs: "SDGs 1, 11, 13",
    partners: "OCHA, UNHCR, IOM, WFP",
    interventions: [
      "Rapid multi-sectoral humanitarian needs assessments in crisis zones",
      "Emergency water trucking, water purification chemicals, and WASH kits",
      "Distribution of emergency shelter materials and non-food items (NFIs)",
      "Emergency nutrition screening and therapeutic food supplies for displaced persons",
      "Community disaster risk reduction (DRR) and climate hazard preparedness",
    ],
    impact: "Frontline response deploying life-saving relief along the humanitarian-development-peace nexus.",
  },
  {
    icon: Users,
    title: "Women, Girls & Youth",
    sdgs: "SDGs 5, 8",
    partners: "UN Women, UNFPA, UNDP",
    interventions: [
      "Technical, vocational, and digital skills training tailored to market demand",
      "Establishment of women-led economic cooperatives and self-help groups",
      "Gender-based violence (GBV) prevention, awareness, and survivor referral pathways",
      "Support for women's leadership representation in local decision-making councils",
      "Youth entrepreneurship incubation, financial literacy, and digital economy pathways",
    ],
    impact: "2,500+ women and youth trained in market-relevant skills, entrepreneurship, and financial literacy.",
  },
  {
    icon: Flame,
    title: "Environment & Climate Action",
    sdgs: "SDGs 13, 15",
    partners: "FAO, UNDP, UNEP",
    interventions: [
      "Watershed management and reforestation of degraded communal hillsides",
      "Promotion of renewable clean-energy technologies and fuel-efficient stoves",
      "Community education on riverbank protection and environmental pollution mitigation",
      "Climate-adaptive infrastructure design resistant to flash floods and prolonged droughts",
      "Field missions and research partnerships on environmental protection in regional states",
    ],
    impact: "60+ hectares of degraded land under active community restoration and reforestation.",
  },
  {
    icon: Shield,
    title: "Peace & Good Governance",
    sdgs: "SDG 16",
    partners: "UNDP, UNHCR, EU",
    interventions: [
      "Facilitation of elder-led traditional reconciliation and inter-clan mediation councils",
      "Promotion of inclusive citizen participation in municipal planning and local budgets",
      "Human rights awareness campaigns, legal literacy, and civic education",
      "Peacebuilding advocacy in partnership with indigenous organizations (e.g. IDAPRO)",
      "Capacity building of grassroots administrative institutions for transparent service delivery",
    ],
    impact: "40+ community peace councils established; 15 inter-community disputes resolved peacefully.",
  },
];

const deliveryModes = [
  { title: "Direct Implementation", desc: "Delivering development and emergency projects directly on the ground with communities." },
  { title: "Sub-Grants & Technical Support", desc: "Empowering grassroots community-based organizations (CBOs) with technical coaching and grant financing." },
  { title: "In-Kind Assistance", desc: "Mobilizing training, essential supplies, clinical equipment, and emergency relief materials." },
  { title: "Rights & Policy Advocacy", desc: "Giving voice to populations affected by natural hazards and conflict to influence policy." },
  { title: "Diaspora Window", desc: "Mobilizing Ethiopian professionals globally for technical transfer, mentorship, and co-investment." },
];

const geoMatrix = [
  { region: "Oromia", wash: true, health: true, edu: true, env: true, women: true, peace: true },
  { region: "South, Central & SW Ethiopia (former SNNPR)", wash: true, health: false, edu: true, env: true, women: true, peace: true },
  { region: "Addis Ababa (HQ)", wash: false, health: true, edu: true, env: false, women: true, peace: false },
  { region: "Afar", wash: true, health: false, edu: false, env: false, women: true, peace: true },
  { region: "Benishangul-Gumuz", wash: true, health: false, edu: false, env: true, women: false, peace: true },
  { region: "Amhara", wash: false, health: true, edu: false, env: false, women: true, peace: false },
  { region: "Tigray", wash: false, health: true, edu: false, env: false, women: false, peace: true },
  { region: "Sidama", wash: true, health: false, edu: false, env: true, women: false, peace: false },
  { region: "Gambella", wash: false, health: false, edu: true, env: false, women: false, peace: false },
];

function Programs() {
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
            <Link to="/programs" className="text-gold font-semibold">Thematic Focus</Link>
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
        <div className="relative h-72 md:h-96 overflow-hidden">
          <GraphicPanel className="w-full h-full" tone="ink" sublabel="Thematic Focus" label="Integrated Development Along the H-D-P Nexus" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-editorial">
              <div className="max-w-3xl text-primary-foreground">
                <div className="inline-block text-[11px] uppercase tracking-[0.3em] bg-gold text-gold-foreground px-3 py-1 mb-4">
                  Multi-Sectoral Alignment · SDGs &amp; Multilateral Partners
                </div>
                <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance">
                  Thematic Focus &amp; <span className="italic text-gold">Program Areas</span>
                </h1>
                <p className="mt-4 text-sm md:text-base opacity-90 max-w-2xl leading-relaxed">
                  VIDO’s integrated model maps directly onto the mandates of UN agencies, bilateral donors, and the UN Sustainable Development Goals — uniting basic services, economic resilience, environmental stewardship, and governance into single, accountable projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THEMATIC GRID */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Our Core Mandates</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">
              Nine Program Areas. One Integrated Solution.
            </h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Delivering along the Humanitarian–Development–Peace (H-D-P) nexus to ensure emergency relief transitions smoothly into community self-reliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thematicAreas.map((area) => (
              <div key={area.title} className="border border-border bg-muted/20 p-7 hover:border-gold hover:bg-background transition flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-sm">
                      <area.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest bg-gold/20 text-gold-foreground px-2 py-0.5 rounded font-semibold">
                      {area.sdgs}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-primary leading-tight">{area.title}</h3>
                  <div className="text-[11px] text-muted-foreground mt-1 mb-4">
                    <span className="font-semibold text-foreground/80">Partners:</span> {area.partners}
                  </div>
                  <ul className="space-y-2 mt-4">
                    {area.interventions.map((item, idx) => (
                      <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60 text-xs text-primary font-medium">
                  <strong>Impact:</strong> {area.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GEOGRAPHIC COVERAGE MATRIX (SECTION 07) */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Section 07 · Nationwide Deployment</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">Geographic Coverage Matrix</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Headquartered in Addis Ababa and licensed nationwide, VIDO runs programs across nine regional zones in Ethiopia.
            </p>
          </div>

          <div className="overflow-x-auto border border-border bg-background shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-primary text-primary-foreground text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6 font-semibold">Region / Operational Zone</th>
                  <th className="py-4 px-4 text-center">WASH</th>
                  <th className="py-4 px-4 text-center">Health &amp; Nutrition</th>
                  <th className="py-4 px-4 text-center">Education</th>
                  <th className="py-4 px-4 text-center">Environment &amp; Livelihoods</th>
                  <th className="py-4 px-4 text-center">Women &amp; Youth</th>
                  <th className="py-4 px-4 text-center">Peace &amp; Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {geoMatrix.map((row, idx) => (
                  <tr key={row.region} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/15 hover:bg-muted/40"}>
                    <td className="py-3.5 px-6 font-medium text-primary">{row.region}</td>
                    <td className="py-3.5 px-4 text-center">
                      {row.wash ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {row.health ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {row.edu ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {row.env ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {row.women ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {row.peace ? <span className="inline-block w-3 h-3 rounded-full bg-gold" title="Active" /> : <span className="text-muted-foreground/30">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
            <span className="inline-block w-3 h-3 rounded-full bg-gold" />
            <span>Indicates active program implementation area within the region.</span>
          </div>
        </div>
      </section>

      {/* HOW WE DELIVER */}
      <section className="py-20 bg-background">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Delivery Modalities</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">How We Deliver</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-muted-foreground text-sm">
              Combining on-the-ground execution, institutional coaching, advocacy, and global skill mobilization.
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {deliveryModes.map((dm, i) => (
              <div key={dm.title} className="border border-border p-5 bg-muted/20 flex flex-col justify-between hover:border-gold transition">
                <div>
                  <div className="text-gold font-display text-lg">0{i + 1}</div>
                  <div className="font-semibold text-primary text-sm mt-1">{dm.title}</div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{dm.desc}</p>
                </div>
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
