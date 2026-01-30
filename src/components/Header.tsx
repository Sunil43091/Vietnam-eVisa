import { useState } from "react";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top red bar */}
      <div className="bg-red-600 text-white text-sm text-center py-1">
        Mandatory for all travelers wishing to enter Vietnam
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <a href="/">
            <img src="/logo.svg" alt="Vietnam eVisa" className="max-w-48" />
            </a>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm cursor-pointer">🌐 English</div>
            <button className="border border-red-500 text-red-500 px-4 py-2 rounded hover:bg-red-500 hover:text-white transition cursor-pointer">
              Apply Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-red-500 focus:outline-none"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white rounded-lg mt-2 p-4 flex flex-col gap-3">
            <div className="flex items-center gap-1 text-sm cursor-pointer"><LanguageSelector/></div>
            <button className=" cursor-pointerborder border-red-500 text-white px-4 py-2 red-500 bg-red-500 rounded hover:bg-red-500 hover:text-white transition">
              Apply Now
            </button>
          </div>
        )}
      </div>
    </>
  );
}
