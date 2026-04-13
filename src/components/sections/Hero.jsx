// src/components/sections/Hero.jsx
import React from "react";
import { ChevronDown, Award, Users, BookOpen } from "lucide-react";

const Hero = () => {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&h=900&fit=crop"
          alt="Campus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/50" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative container-max px-4 md:px-8 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="inline-block bg-gold-500/20 border border-gold-500/40 text-gold-400 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            NAAC A+ Accredited Institute
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Shape Your Future at{" "}
            <span className="text-gold-400">Apex Institute</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
            Join 5,000+ students building careers through world-class education,
            expert mentorship, and industry-leading placements.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("#admission")}
              className="bg-gold-500 hover:bg-gold-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-gold-500/30"
            >
              Apply Now →
            </button>
            <button
              onClick={() => scrollTo("#courses")}
              className="border border-white/30 hover:border-white text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:bg-white/10"
            >
              Explore Courses
            </button>
          </div>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
            {[
              { icon: <Award className="w-5 h-5" />, val: "25+", label: "Years" },
              { icon: <Users className="w-5 h-5" />, val: "5K+", label: "Students" },
              { icon: <BookOpen className="w-5 h-5" />, val: "30+", label: "Programs" },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="text-gold-400">{s.icon}</div>
                <div>
                  <div className="text-white font-bold text-lg leading-none">{s.val}</div>
                  <div className="text-gray-400 text-xs">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating card */}
        <div className="hidden lg:flex justify-end">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-72 animate-[float_3s_ease-in-out_infinite]">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🎓</div>
              <div className="text-white font-display font-bold text-xl">Admissions Open</div>
              <div className="text-gold-400 text-sm font-medium mt-1">2024–25 Batch</div>
            </div>
            <div className="space-y-3">
              {["B.Tech", "MBA", "B.Sc", "LL.B"].map((c, i) => (
                <div key={i} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                  <span className="text-gray-200 text-sm">{c}</span>
                  <span className="text-green-400 text-xs font-semibold">Seats Available</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => scrollTo("#admission")}
              className="mt-4 w-full bg-gold-500 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-gold-600 transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
