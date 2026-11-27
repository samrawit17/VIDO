import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Heart, ArrowRight, Building2, Quote, Phone, Mail, Globe } from "lucide-react";
import { GraphicPanel } from "@/components/graphic-panel";
import logoImg from "@/assets/VIDO-logo.png";
import yifruImg from "@/assets/Board&Chief-Executive-profile/Professor Yifru Berhan Mitke.jpg";
import abatiyeImg from "@/assets/Board&Chief-Executive-profile/Mr. Abatiye Hailemariyam.jpeg";
import tadesseImg from "@/assets/Board&Chief-Executive-profile/Mr. Tadesse Atlabachew Abegaz.jpeg";
import danielImg from "@/assets/Board&Chief-Executive-profile/Dr. Daniel Hailemichael Burssa.jpg";
import zelalemImg from "@/assets/Board&Chief-Executive-profile/Dr. Zelalem Mulatu Demme.jpg";
import yohannesImg from "@/assets/Board&Chief-Executive-profile/Mr. Yohannes Mitiku Diro.jpg";
import hakimImg from "@/assets/Board&Chief-Executive-profile/Hakim Abebech Shiferaw.jpg";
import abasImg from "@/assets/Board&Chief-Executive-profile/Dr. Abas Hassen Yesuf.jpg";
import merawiImg from "@/assets/Board&Chief-Executive-profile/Dr Merawi Goshu.jpg";

export const Route = createFileRoute("/board")({
  component: Board,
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

function Board() {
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
            <Link to="/governance" className="hover:text-gold">Governance</Link>
            <Link to="/board" className="text-gold font-semibold">Board & CEO</Link>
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
          <GraphicPanel className="w-full h-full" tone="ink" icon={Building2} sublabel="Leadership" label="Board of Directors & Chief Executive" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-editorial">
              <div className="max-w-2xl text-primary-foreground">
                <div className="inline-block text-[11px] uppercase tracking-[0.3em] bg-gold text-gold-foreground px-3 py-1 mb-3">
                  Strategic Leadership
                </div>
                <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance">
                  Board &amp; <span className="italic text-gold">Chief Executive</span>
                </h1>
                <p className="mt-4 text-sm md:text-base opacity-90 max-w-xl leading-relaxed">
                  A former Minister of Health, senior health leaders, city and regional administrators, educators, and a custodian of indigenous medical knowledge steering VIDO's mission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOARD GRID */}
      <section className="py-20 bg-muted">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Governance &amp; Oversight</div>
            <h2 className="font-display text-3xl md:text-4xl text-primary">Nine Leaders Steering the Vision</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto my-5" />
            <p className="text-sm text-muted-foreground mt-3 max-w-xl mx-auto leading-relaxed">
              Elected by the General Assembly, the Board of Directors provides strategic direction, approves policies and budgets, and ensures strict fiduciary accountability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <div className="font-display text-primary text-xl mt-1 leading-snug">{p.name}</div>
                      <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{p.bio}</p>
                    </div>
                  </div>
                </div>
              );
            })}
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
