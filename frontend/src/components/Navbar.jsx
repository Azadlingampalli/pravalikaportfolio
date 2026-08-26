import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cpu, Menu, X, Shield, Download, ArrowRight, Terminal, Layers } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Research", href: "#research" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            data-testid="navbar-logo"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0F172A] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <span className="text-lg font-bold text-slate-100 tracking-wide font-sans">
                Pravalika <span className="text-blue-500">Vemula</span>
              </span>
              <div className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">
                RTL & FPGA Engineer
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Admin & CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/admin"
              data-testid="nav-admin-btn"
              className="px-3 py-2 rounded-lg text-xs font-mono font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700/60 flex items-center gap-1.5 transition-all"
            >
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              Admin
            </Link>
            <a
              href="#contact"
              data-testid="nav-hire-btn"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5"
            >
              Let's Connect
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/admin"
              data-testid="mobile-admin-btn"
              className="p-2 rounded-lg bg-slate-800 text-slate-300"
            >
              <Shield className="w-4 h-4 text-purple-400" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              data-testid="mobile-menu-toggle"
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div data-testid="mobile-menu" className="lg:hidden bg-[#1E293B] border-b border-slate-700 px-4 pt-2 pb-6 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-700/50"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-700 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="w-full text-center py-2.5 rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 font-medium"
            >
              Let's Connect
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}