// src/components/sections/Faculty.jsx
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { faculty } from "../../data/siteData";

const Faculty = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="faculty" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Our Faculty"
          title="Learn from the Best Minds"
          subtitle="Our faculty comprises Ph.D. holders and industry veterans from premier institutions like IITs, IIMs, AIIMS, and NITs."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map((f, i) => (
            <div
              key={i}
              className="animate-on-scroll text-center group"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="relative mx-auto w-36 h-36 mb-4">
                <img
                  src={f.image}
                  alt={f.name}
                  className="w-full h-full object-cover rounded-2xl shadow-md group-hover:shadow-xl transition-shadow"
                  onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(f.name)}&background=1e3a8a&color=fff&size=144`; }}
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  {f.exp}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-display font-bold text-navy-900 text-lg">{f.name}</h3>
                <p className="text-gold-600 text-sm font-semibold mt-0.5">{f.title}</p>
                <p className="text-gray-500 text-xs mt-1">{f.dept}</p>
                <span className="inline-block mt-2 text-xs bg-navy-50 text-navy-700 px-3 py-1 rounded-full">
                  {f.education}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm">
            120+ full-time faculty members across all departments
          </p>
        </div>
      </div>
    </section>
  );
};

export default Faculty;
