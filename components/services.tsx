"use client";

import { useEffect, useRef, useState } from "react";
import { Palette, Zap, Users, Gift } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Strategy & Identity Design",
    description:
      "Develop distinctive brand identities that tell your story and connect with your audience on a deeper level.",
  },
  {
    icon: Zap,
    title: "BTL Campaigns & Activations",
    description:
      "Create experiential marketing campaigns that generate buzz and drive direct consumer engagement.",
  },
  {
    icon: Users,
    title: "Event & On-Ground Marketing",
    description:
      "Design immersive events and activations that leave lasting impressions on your target audience.",
  },
  {
    icon: Gift,
    title: "Merchandising & Creative Direction",
    description:
      "Produce promotional materials and provide strategic creative direction for your campaigns.",
  },
];

export default function Services() {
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
    <section id="services" ref={ref} className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-lg">WHAT WE DO</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2">
            Our Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition duration-300"
                style={
                  isVisible
                    ? {
                        animation: `scaleIn 0.5s ease-out forwards`,
                        animationDelay: `${index * 0.1}s`,
                      }
                    : {}
                }
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
