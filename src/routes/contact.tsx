import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin, Phone, Mail, ArrowRight, Heart, Clock, Facebook, Twitter, Instagram,
  Youtube, Linkedin, Send, Globe, Building2,
} from "lucide-react";
import logoImg from "@/assets/VIDO-logo.png";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* TOP BAR */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-editorial flex items-center justify-between py-2">
          <div className="flex items-center gap-4 opacity-90">
            <Link to="/" className="hover:opacity-100">&larr; Home</Link>
            <span className="opacity-40">|</span>
            <Link to="/contact" className="hover:opacity-100">Get in Touch</Link>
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
            <Link to="/board" className="hover:text-gold">Board & CEO</Link>
            <Link to="/news" className="hover:text-gold">News & Events</Link>
            <Link to="/diaspora" className="hover:text-gold">Diaspora</Link>
            <Link to="/contact" className="text-gold font-semibold">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden md:inline-flex items-center gap-2 bg-gold text-gold-foreground px-4 py-2 rounded-sm text-sm font-semibold hover:brightness-110 transition">
              Partner With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-editorial py-16 md:py-24 text-center">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-4">Official Channels</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance max-w-3xl mx-auto">
            Contact <span className="italic text-gold">Us</span>
          </h1>
          <p className="mt-4 text-sm md:text-base opacity-90 max-w-xl mx-auto leading-relaxed">
            Get in touch with Vital Vision Integrated Development Organization headquarters in Addis Ababa.
          </p>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="py-16 bg-muted">
        <div className="container-editorial">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border border-border bg-background p-6 hover:border-gold transition">
              <div className="w-11 h-11 bg-primary/10 text-primary flex items-center justify-center rounded-sm mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="font-display text-lg text-primary mb-2">Headquarters</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Africa Building, 2nd Floor, Office No. 209<br />
                Jemmo Michael, Nifas Silk-Lafto Sub-City<br />
                Addis Ababa, Ethiopia · P.O. Box 8058
              </p>
            </div>
            <div className="border border-border bg-background p-6 hover:border-gold transition">
              <div className="w-11 h-11 bg-primary/10 text-primary flex items-center justify-center rounded-sm mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <div className="font-display text-lg text-primary mb-2">Telephone</div>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li><span className="font-semibold text-foreground/80">Mobile:</span> +251 937 594 444</li>
                <li><span className="font-semibold text-foreground/80">Office:</span> +251 978 787 601</li>
              </ul>
            </div>
            <div className="border border-border bg-background p-6 hover:border-gold transition">
              <div className="w-11 h-11 bg-primary/10 text-primary flex items-center justify-center rounded-sm mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <div className="font-display text-lg text-primary mb-2">Email &amp; Web</div>
              <p className="text-xs text-muted-foreground break-all leading-relaxed">
                tadeat@vitalvisiondevelopment.org<br />
                www.vitalvisiondevelopment.org
              </p>
            </div>
            <div className="border border-border bg-background p-6 hover:border-gold transition">
              <div className="w-11 h-11 bg-primary/10 text-primary flex items-center justify-center rounded-sm mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <div className="font-display text-lg text-primary mb-2">Office Hours</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Monday – Friday<br />
                8:30 AM – 5:30 PM (East Africa Time)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + EXECUTIVE */}
      <section className="py-16 bg-background">
        <div className="container-editorial">
          <div className="grid md:grid-cols-5 gap-12">
            {/* FORM */}
            <div className="md:col-span-3">
              <h2 className="font-display text-3xl text-primary">Send us a message</h2>
              <div className="w-16 h-[3px] bg-gold my-5" />
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Thank you. Your message has been received and our team will get back to you shortly."); }}>
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-1">Full Name</label>
                  <input id="fullName" type="text" required className="border border-border bg-background p-3.5 rounded-sm w-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition" placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input id="email" type="email" required className="border border-border bg-background p-3.5 rounded-sm w-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition" placeholder="Your email address" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">Subject</label>
                  <select id="subject" className="border border-border bg-background p-3.5 rounded-sm w-full text-foreground focus:outline-none focus:border-gold transition">
                    <option value="partnership">Strategic Partnership</option>
                    <option value="donation">Institutional Grant / Donation</option>
                    <option value="diaspora">Diaspora Window Engagement</option>
                    <option value="programs">Program Inquiries</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">Message</label>
                  <textarea id="message" rows={5} required className="border border-border bg-background p-3.5 rounded-sm w-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition resize-y" placeholder="Please describe your inquiry or proposed collaboration"></textarea>
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-sm text-sm font-semibold hover:bg-secondary transition">
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* SIDEBAR */}
            <div className="md:col-span-2 space-y-8">
              {/* EXECUTIVE CONTACT */}
              <div className="border border-border bg-muted/30 p-6">
                <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Executive Office</div>
                <div className="font-display text-2xl text-primary leading-tight">Tadesse Atlabachew Abegaz (PhD Candidate)</div>
                <div className="text-xs text-gold uppercase tracking-wider mt-1 font-semibold">Executive Director &amp; Board Secretary</div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  Oversees all country programs, institutional partnerships, and board administration. Reach out directly for high-level institutional collaboration, bilateral donor engagements, and consortium design.
                </p>
                <div className="mt-4 pt-4 border-t border-border space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-foreground/90">
                    <Mail className="w-4 h-4 text-gold shrink-0" />
                    <a href="mailto:tadeat@vitalvisiondevelopment.org" className="hover:text-gold transition">
                      tadeat@vitalvisiondevelopment.org
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/90">
                    <Phone className="w-4 h-4 text-gold shrink-0" />
                    <span>+251 937 594 444 (Mobile)</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/90">
                    <Building2 className="w-4 h-4 text-gold shrink-0" />
                    <span>+251 978 787 601 (Office)</span>
                  </div>
                </div>
              </div>

              {/* LEGAL REGISTRATION NOTICE */}
              <div className="border border-border bg-background p-6">
                <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-2">Legal Registration</div>
                <div className="font-display text-lg text-primary leading-snug">ACSO Registration No. 8042</div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  FDRE Proclamation No. 1113/2019 Local Organization. Registered to operate in health, WASH, livelihoods, food security, education, emergency response, youth, women, and environmental sectors across Ethiopia.
                </p>
              </div>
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
