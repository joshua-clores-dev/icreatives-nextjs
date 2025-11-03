"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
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

  const images = [
    "/creative-team-collaboration.png",
    "/creative-agency-event-activation.png",
    "/icreatives-creative-agency-work-showcase.png",
    "/icreatives-team-collaboration-creative-professiona.png",
  ];

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            style={
              isVisible
                ? { animation: "slideInLeft 0.6s ease-out forwards" }
                : {}
            }
          >
            <div className="relative w-full h-96 md:h-[400px]">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={
                    image ||
                    "/placeholder.svg?height=500&width=400&query=creative-agency-team"
                  }
                  alt={`iCreatives Portfolio ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl animate-stack-carousel"
                  style={{
                    animationDelay: `${index * 2}s`,
                  }}
                />
              ))}
            </div>
          </div>
          <div
            style={
              isVisible
                ? { animation: "slideInRight 0.6s ease-out forwards" }
                : {}
            }
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-blue-600 font-semibold text-lg">ABOUT US</p>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900">
                  We Bring Your Brand to Life
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                iCreatives is a full-service creative agency specializing in
                brand development, event activations, and storytelling. We
                combine strategic thinking with artistic excellence to create
                impactful brand experiences that resonate with your audience.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team of designers, strategists, and creatives work
                collaboratively to understand your vision and transform it into
                compelling visual and experiential moments that drive real
                business results.
              </p>
              <div className="pt-4">
                <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
