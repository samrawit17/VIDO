import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, ArrowRight, Menu, X, Mail } from "lucide-react";
import logoImg from "@/assets/VIDO-logo.png";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/programs", label: "Thematic Focus" },
    { href: "/governance", label: "Governance" },
    { href: "/board", label: "Board & CEO" },
    { href: "/news", label: "News & Events" },
    { href: "/diaspora", label: "Diaspora" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground shadow-lg border-b border-white/10 backdrop-blur-md bg-primary/95 transition-all">
      {/* Top Utility Bar */}
      <div className="bg-ink/70 border-b border-white/10 text-xs py-1.5 hidden md:block">
        <div className="container-editorial flex items-center justify-between">
          <div className="flex items-center gap-3 lg:gap-4 opacity-90 text-[11px] whitespace-nowrap">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" /> Africa Building, Jemmo Michael, Addis Ababa
            </span>
            <span className="opacity-40">|</span>
            <span className="font-medium text-white/90">ACSO Reg. No. 8042</span>
          </div>
          <div className="flex items-center gap-3 lg:gap-4 text-[11px] whitespace-nowrap">
            <a href="tel:+251937594444" className="flex items-center gap-1.5 hover:text-gold transition whitespace-nowrap">
              <Phone className="w-3 h-3 text-gold shrink-0" /> +251 937 594 444
            </a>
            <span className="opacity-40">|</span>
            <a href="mailto:tadeat@vitalvisiondevelopment.org" className="flex items-center gap-1.5 hover:text-gold transition whitespace-nowrap">
              <Mail className="w-3 h-3 text-gold shrink-0" /> tadeat@vitalvisiondevelopment.org
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-editorial flex items-center justify-between py-2.5 sm:py-3 gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <img src={logoImg} alt="VIDO" className="h-9 sm:h-10 w-auto group-hover:scale-105 transition-transform shrink-0" />
          <div className="leading-tight shrink-0">
            <div className="font-display text-base sm:text-lg text-primary-foreground tracking-tight whitespace-nowrap">VIDO</div>
            <div className="text-[10px] uppercase tracking-wider text-gold opacity-90 font-medium whitespace-nowrap hidden xl:block">
              Vital Vision Integrated Development
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0">
          {navLinks.map((link) => {
            const isActive = link.href === "/" 
              ? currentPath === "/" 
              : currentPath === link.href || currentPath.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`transition-all py-1 border-b-2 whitespace-nowrap text-nowrap ${
                  isActive 
                    ? "text-gold font-semibold border-gold" 
                    : "text-primary-foreground/90 border-transparent hover:text-gold hover:border-white/20"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 bg-gold text-gold-foreground px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-sm text-xs xl:text-sm font-semibold hover:brightness-110 shadow-sm transition whitespace-nowrap shrink-0"
          >
            Partner With Us <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-primary-foreground p-1.5 hover:text-gold transition rounded-sm focus:outline-none focus:ring-1 focus:ring-gold shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-primary border-t border-white/10 px-4 py-4 space-y-2 text-sm shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = link.href === "/" 
                ? currentPath === "/" 
                : currentPath === link.href || currentPath.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 px-3 rounded-sm transition ${
                    isActive 
                      ? "bg-white/10 text-gold font-semibold" 
                      : "text-primary-foreground/90 hover:bg-white/5 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-3 border-t border-white/10">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full bg-gold text-gold-foreground text-center py-2.5 font-semibold rounded-sm shadow hover:brightness-110 transition"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
