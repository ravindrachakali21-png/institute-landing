// src/components/sections/WhyChooseUs.jsx
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { whyChooseUs } from "../../data/siteData";

const WhyChooseUs = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="why" className="section-padding bg-navy-900" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Why Apex"
          title="The Apex Advantage"
          subtitle="We don't just teach — we transform. Discover why thousands of students and parents choose Apex year after year."
          light
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <div
              key={i}
              className="animate-on-scroll bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-500/40 rounded-2xl p-6 transition-all duration-300"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-display font-bold text-white text-lg mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
