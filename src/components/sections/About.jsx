// src/components/sections/About.jsx
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { stats } from "../../data/siteData";

const CountUp = ({ end, suffix }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const started = React.useRef(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / 50;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Who We Are"
          title="Building Leaders Since 1999"
          subtitle="Apex Institute of Excellence is a premier private college offering quality education through a blend of rigorous academics and practical industry exposure."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="animate-on-scroll relative">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=700&h=500&fit=crop"
              alt="Campus"
              className="rounded-2xl w-full h-80 object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 -right-5 bg-navy-900 text-white rounded-xl px-5 py-4 shadow-lg">
              <div className="font-display font-bold text-3xl text-gold-400">25+</div>
              <div className="text-sm text-gray-300">Years of Excellence</div>
            </div>
          </div>

          {/* Text */}
          <div className="animate-on-scroll" style={{ transitionDelay: "0.2s" }}>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-4">
              A Legacy of Academic Excellence & Innovation
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 1999, Apex Institute has grown into one of the region's most
              respected educational institutions, offering over 30 programs across engineering,
              management, science, and law.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our NAAC A+ accreditation and NBA-certified programs reflect our commitment
              to outcome-based education, research excellence, and holistic student development.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "NAAC A+ Grade — Highest National Accreditation",
                "NBA Accredited Engineering Programs",
                "ISO 9001:2015 Certified Institution",
                "Ranked in NIRF Top 200 Institutions",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-gold-500 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-navy-900 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Explore Programs →
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((s, i) => (
            <div
              key={i}
              className="animate-on-scroll text-center bg-navy-50 rounded-2xl py-8 px-4 hover:bg-navy-900 hover:text-white transition-all duration-300 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="font-display font-bold text-3xl md:text-4xl text-navy-900 group-hover:text-gold-400 transition-colors mb-2">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
