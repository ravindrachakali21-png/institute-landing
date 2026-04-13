// src/components/sections/AdmissionForm.jsx
import React, { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { CheckCircle } from "lucide-react";

const AdmissionForm = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", dob: "", course: "", board: "", percentage: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required";
    if (!form.phone.trim() || form.phone.length < 10) e.phone = "Valid 10-digit phone is required";
    if (!form.course) e.course = "Please select a course";
    if (!form.percentage || isNaN(form.percentage)) e.percentage = "Enter valid percentage";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <section id="admission" className="section-padding bg-navy-900">
      <div className="container-max">
        <SectionTitle
          tag="Admissions 2024–25"
          title="Apply for Admission"
          subtitle="Fill in the form below and our admissions team will get back to you within 24 hours."
          light
        />

        {submitted ? (
          <div className="max-w-lg mx-auto text-center bg-white/10 border border-white/20 rounded-2xl p-10">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="font-display font-bold text-white text-2xl mb-3">Application Submitted!</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Thank you, <strong className="text-gold-400">{form.name}</strong>! Your application has been received.
              Our admissions team will contact you at <strong className="text-gold-400">{form.email}</strong> within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", dob: "", course: "", board: "", percentage: "", message: "" }); }}
              className="bg-gold-500 hover:bg-gold-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-10 shadow-2xl">
            <h3 className="font-display font-bold text-navy-900 text-xl mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">1</span>
              Personal Details
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rohit Kumar"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition ${errors.name ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* DOB */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. rohit@email.com"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition ${errors.email ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  maxLength={10}
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition ${errors.phone ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <h3 className="font-display font-bold text-navy-900 text-xl mb-5 flex items-center gap-2">
              <span className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">2</span>
              Academic Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              {/* Course */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Program Applying For *</label>
                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-500 transition ${errors.course ? "border-red-400" : "border-gray-200"}`}
                >
                  <option value="">Select a Program</option>
                  <option>B.Tech Computer Science</option>
                  <option>B.Tech Electrical Engineering</option>
                  <option>B.Tech Civil Engineering</option>
                  <option>B.Sc Biotechnology</option>
                  <option>MBA Business Administration</option>
                  <option>B.A. LL.B (Hons.)</option>
                </select>
                {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course}</p>}
              </div>

              {/* Percentage */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Last Percentage / CGPA *</label>
                <input
                  type="number"
                  name="percentage"
                  value={form.percentage}
                  onChange={handleChange}
                  placeholder="e.g. 85.5"
                  min="0"
                  max="100"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition ${errors.percentage ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.percentage && <p className="text-red-500 text-xs mt-1">{errors.percentage}</p>}
              </div>

              {/* Board */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Board / University</label>
                <input
                  type="text"
                  name="board"
                  value={form.board}
                  onChange={handleChange}
                  placeholder="e.g. CBSE / Andhra Pradesh Board"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition"
                />
              </div>
            </div>

            {/* Message */}
            <div className="mb-7">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Message (Optional)</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Any specific questions or requirements..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 transition resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-navy-900 hover:bg-navy-700 text-white font-bold py-4 rounded-xl text-base transition-all hover:shadow-lg active:scale-95"
            >
              Submit Application →
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">
              By submitting, you agree to our Privacy Policy. We'll never share your data.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdmissionForm;
