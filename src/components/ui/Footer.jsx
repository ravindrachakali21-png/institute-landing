// src/components/ui/Footer.jsx
import React from "react";
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Main footer */}
      <div className="container-max px-4 md:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => scrollTo("#home")}>
            <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-white text-lg leading-none">Apex</div>
              <div className="text-gold-400 text-xs tracking-widest uppercase">Institute</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-5">
            Shaping futures through excellence in education, research, and industry-aligned learning since 1999.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Facebook, href: "#" },
              { Icon: Twitter, href: "#" },
              { Icon: Instagram, href: "#" },
              { Icon: Linkedin, href: "#" },
              { Icon: Youtube, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-8 h-8 bg-white/5 hover:bg-gold-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">Quick Links</h4>
          <ul className="space-y-2.5">
            {[
              { label: "About Us", id: "#about" },
              { label: "Courses", id: "#courses" },
              { label: "Faculty", id: "#faculty" },
              { label: "Placements", id: "#placements" },
              { label: "Gallery", id: "#gallery" },
              { label: "Apply Now", id: "#admission" },
            ].map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm hover:text-gold-400 transition-colors text-left"
                >
                  → {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">Programs</h4>
          <ul className="space-y-2.5">
            {[
              "B.Tech Computer Science",
              "B.Tech Electrical Engg.",
              "B.Tech Civil Engg.",
              "B.Sc Biotechnology",
              "MBA Administration",
              "B.A. LL.B (Hons.)",
            ].map((p, i) => (
              <li key={i} className="text-sm hover:text-gold-400 transition-colors cursor-pointer">
                → {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">Contact Us</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm leading-relaxed">
                NH-16, Apex Campus, Tirupati,<br />Andhra Pradesh – 517501
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" />
              <a href="tel:+918772234567" className="text-sm hover:text-gold-400 transition-colors">
                +91 877 223 4567
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold-500 flex-shrink-0" />
              <a href="mailto:admissions@apexinstitute.ac.in" className="text-sm hover:text-gold-400 transition-colors">
                admissions@apexinstitute.ac.in
              </a>
            </div>
          </div>

          <div className="mt-6 bg-white/5 rounded-xl p-4">
            <div className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Office Hours</div>
            <div className="text-sm text-gray-300">Mon – Sat: 9:00 AM – 5:00 PM</div>
            <div className="text-sm text-gray-300">Sunday: Closed</div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-max px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© {new Date().getFullYear()} Apex Institute of Excellence. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Grievance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
