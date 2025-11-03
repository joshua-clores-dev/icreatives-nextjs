"use client";

import { useEffect, useRef, useState } from "react";
import { Lightbulb, Pencil, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Concept",
    description:
      "We dive deep into your brand, understanding your goals, audience, and market landscape.",
  },
  {
    icon: Pencil,
    number: "02",
    title: "Design",
    description:
      "Our creative team brings concepts to life with stunning visuals and compelling storytelling.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Execution",
    description:
      "We flawlessly execute your vision, managing every detail from production to delivery.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Impact",
    description:
      "We measure results and optimize strategies to ensure your brand message resonates and drives results.",
  },
];

export default function Process() {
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

  return (
    <section id="process" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-lg">OUR APPROACH</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2">
            Our Process
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`relative ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-1 bg-gradient-to-r from-blue-400 to-transparent -z-10"></div>
                )}

                <div className="space-y-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mb-4">
                    <Icon className="text-blue-600" size={40} />
                  </div>
                  <p className="text-4xl font-black text-gray-200">
                    {step.number}
                  </p>
                  <h3 className="text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
