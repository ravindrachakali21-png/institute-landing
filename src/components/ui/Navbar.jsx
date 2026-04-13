// src/components/ui/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { navLinks } from "../../data/siteData";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-900 shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container-max px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav("#home")}>
          <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-white text-lg leading-none">Apex</div>
            <div className="text-gold-400 text-xs font-body font-medium tracking-widest uppercase">Institute</div>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-gray-200 hover:text-gold-400 text-sm font-medium font-body transition-colors duration-200"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleNav("#admission")}
          className="hidden lg:block bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
        >
          Apply Now
        </button>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-navy-900 border-t border-navy-700 px-4 py-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left text-gray-200 hover:text-gold-400 py-3 text-sm font-medium border-b border-navy-800 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#admission")}
            className="mt-4 w-full bg-gold-500 text-white font-semibold py-3 rounded-lg text-sm"
          >
            Apply Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
