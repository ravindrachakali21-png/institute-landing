// src/components/sections/Placements.jsx
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { placementStats } from "../../data/siteData";
import { TrendingUp, Briefcase, Award } from "lucide-react";

const Placements = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="placements" className="section-padding bg-gray-50" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Placements"
          title="Our Placement Record Speaks"
          subtitle="With a 98% placement rate and top recruiters from Fortune 500 companies, your career is in safe hands at Apex."
        />

        {/* Key highlights */}
        <div className="grid sm:grid-cols-3 gap-6 mb-14">
          {[
            { icon: <TrendingUp className="w-7 h-7" />, val: "98%", label: "Placement Rate", sub: "Consecutive 3 years" },
            { icon: <Briefcase className="w-7 h-7" />, val: "₹18 LPA", label: "Highest Package", sub: "Amazon, 2023" },
            { icon: <Award className="w-7 h-7" />, val: "200+", label: "Recruiting Companies", sub: "Across sectors" },
          ].map((h, i) => (
            <div
              key={i}
              className="animate-on-scroll bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-navy-50 rounded-xl flex items-center justify-center text-navy-700 mx-auto mb-4">
                {h.icon}
              </div>
              <div className="font-display font-bold text-3xl text-navy-900 mb-1">{h.val}</div>
              <div className="text-navy-700 font-semibold text-sm">{h.label}</div>
              <div className="text-gray-400 text-xs mt-1">{h.sub}</div>
            </div>
          ))}
        </div>

        {/* Recruiter list */}
        <h3 className="text-center font-display font-bold text-navy-900 text-xl mb-8">Top Recruiting Companies</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {placementStats.map((p, i) => (
            <div
              key={i}
              className="animate-on-scroll bg-white rounded-xl py-5 px-3 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="text-3xl mb-2">{p.logo}</div>
              <div className="font-bold text-navy-900 text-sm">{p.company}</div>
              <div className="text-gold-600 text-xs font-semibold mt-1">{p.package}</div>
            </div>
          ))}
        </div>

        {/* Bar chart visual */}
        <div className="mt-14 bg-white rounded-2xl p-6 md:p-8 shadow-sm">
          <h3 className="font-display font-bold text-navy-900 text-lg mb-6">Year-on-Year Placement Growth</h3>
          <div className="space-y-4">
            {[
              { year: "2021", pct: 88, count: "342 students" },
              { year: "2022", pct: 93, count: "389 students" },
              { year: "2023", pct: 96, count: "421 students" },
              { year: "2024", pct: 98, count: "467 students" },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 text-sm font-bold text-navy-700 flex-shrink-0">{row.year}</div>
                <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-navy-700 to-navy-500 rounded-full flex items-center justify-end pr-3 transition-all duration-700"
                    style={{ width: `${row.pct}%` }}
                  >
                    <span className="text-white text-xs font-bold">{row.pct}%</span>
                  </div>
                </div>
                <div className="text-xs text-gray-400 w-24 flex-shrink-0 hidden sm:block">{row.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Placements;
