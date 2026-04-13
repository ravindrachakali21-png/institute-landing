// src/components/sections/Courses.jsx
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { courses } from "../../data/siteData";
import { Clock, Users, DollarSign } from "lucide-react";

const Courses = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="courses" className="section-padding bg-gray-50" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Programs Offered"
          title="Choose Your Path to Success"
          subtitle="We offer a wide range of UG, PG, and professional programs designed with industry collaboration and modern curriculum."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <div
              key={i}
              className="animate-on-scroll bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Top gradient */}
              <div className={`h-2 bg-gradient-to-r ${course.color}`} />

              <div className="p-6">
                <div className="text-4xl mb-3">{course.icon}</div>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-3 leading-snug group-hover:text-navy-700">
                  {course.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {course.tags.map((tag, j) => (
                    <span key={j} className="text-xs bg-navy-50 text-navy-600 px-2.5 py-1 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-5">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gold-500" />
                    <span>Duration: <strong>{course.duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gold-500" />
                    <span>Seats: <strong>{course.seats}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gold-500" />
                    <span>Fee: <strong>{course.fee}</strong></span>
                  </div>
                </div>

                <button
                  onClick={() => document.querySelector("#admission")?.scrollIntoView({ behavior: "smooth" })}
                  className="w-full bg-navy-900 hover:bg-navy-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
                >
                  Apply for This Program
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
