"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gray-900 rounded flex items-center justify-center">
            <span className="text-white font-black text-lg">i</span>
          </div>
          <span className="font-bold text-xl text-gray-900">iCreatives</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          <a
            href="#services"
            className="text-gray-600 hover:text-gray-900 transition font-medium"
          >
            Services
          </a>
          <a
            href="#process"
            className="text-gray-600 hover:text-gray-900 transition font-medium"
          >
            Process
          </a>
          <a
            href="#about"
            className="text-gray-600 hover:text-gray-900 transition font-medium"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-gray-600 hover:text-gray-900 transition font-medium"
          >
            Contact
          </a>
          <button className="px-6 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition">
            Let&apos;s Create
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-6 flex flex-col gap-4 md:hidden">
            <a
              href="#services"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Services
            </a>
            <a
              href="#process"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Process
            </a>
            <a
              href="#about"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Contact
            </a>
            <button className="w-full px-6 py-2 bg-gray-900 text-white rounded-lg font-semibold">
              Let&apos;s Create
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
