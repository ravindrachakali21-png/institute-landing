// src/components/ui/SectionTitle.jsx
import React from "react";

const SectionTitle = ({ tag, title, subtitle, light = false }) => (
  <div className="mb-12 text-center">
    {tag && (
      <span className={`inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full ${
        light ? "bg-white/20 text-white" : "bg-navy-50 text-navy-600"
      }`}>
        {tag}
      </span>
    )}
    <h2 className={`font-display text-3xl md:text-4xl font-bold mb-4 ${light ? "text-white" : "text-navy-900"}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed ${light ? "text-gray-300" : "text-gray-500"}`}>
        {subtitle}
      </p>
    )}
    <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto mt-5" />
  </div>
);

export default SectionTitle;
