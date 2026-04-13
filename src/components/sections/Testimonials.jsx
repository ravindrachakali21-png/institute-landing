// src/components/sections/Testimonials.jsx
import React, { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { testimonials } from "../../data/siteData";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-max">
        <SectionTitle
          tag="Student Stories"
          title="Words from Our Alumni"
          subtitle="Hear from students who transformed their futures at Apex Institute."
        />

        {/* Mobile/Tablet: Single card slider */}
        <div className="relative max-w-2xl mx-auto">
          <div className="bg-navy-50 rounded-2xl p-8 text-center">
            <img
              src={testimonials[current].image}
              alt={testimonials[current].name}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover ring-4 ring-gold-400"
              onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonials[current].name)}&background=1e3a8a&color=fff&size=80`; }}
            />
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
              ))}
            </div>
            <p className="text-gray-700 text-base leading-relaxed italic mb-6">
              "{testimonials[current].text}"
            </p>
            <div className="font-display font-bold text-navy-900 text-lg">{testimonials[current].name}</div>
            <div className="text-gray-500 text-sm">{testimonials[current].batch}</div>
            <div className="inline-block mt-2 bg-gold-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              🏆 {testimonials[current].placed}
            </div>
          </div>

          {/* Nav */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-gold-500 w-6" : "bg-gray-300"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop: All three shown */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mt-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-white border rounded-2xl p-6 transition-all duration-300 ${
                i === current ? "border-gold-400 shadow-lg" : "border-gray-100 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-400"
                  onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=1e3a8a&color=fff&size=56`; }}
                />
                <div>
                  <div className="font-bold text-navy-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.batch}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed italic mb-4">"{t.text}"</p>
              <div className="text-xs bg-gold-50 text-gold-700 font-semibold px-3 py-1.5 rounded-full inline-block">
                🏆 {t.placed}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
