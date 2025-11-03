"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-32 bg-gray-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold text-lg">GET IN TOUCH</p>
          <h2 className="text-4xl md:text-5xl font-black mt-2">
            Let&apos;s Collaborate
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            Ready to create something amazing? Reach out and let&apos;s discuss
            how we can bring your brand vision to life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div
            className={`p-8 bg-gray-800 rounded-2xl border border-gray-700 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <Mail className="text-blue-400 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-gray-400">izcalupas@gmail.com</p>
          </div>
          <div
            className={`p-8 bg-gray-800 rounded-2xl border border-gray-700 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={isVisible ? { animationDelay: "0.1s" } : {}}
          >
            <Phone className="text-blue-400 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Phone</h3>
            <p className="text-gray-400">(+63) 950 0479 778</p>
          </div>
          <div
            className={`p-8 bg-gray-800 rounded-2xl border border-gray-700 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            <MapPin className="text-blue-400 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Location</h3>
            <p className="text-gray-400">Philippines, PH </p>
          </div>
        </div>

        {/* <div
          className={`max-w-2xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.3s" }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition resize-none h-32"
                placeholder="Tell us about your project..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              Send Message
            </button>
          </form>
        </div> */}
      </div>
    </section>
  );
}
