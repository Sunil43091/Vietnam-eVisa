import { useState } from "react";

export default function EligibilityChecker() {
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <section className="md:py-20 py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Eligibility <span className="text-red-600 italic">Checker</span>
        </h2>
        <p className="text-gray-600 mb-10 max-w-3xl">
          Find out in seconds whether you're eligible to apply. Enter a few
          details below to receive instant guidance before starting your
          application.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Nationality */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Nationality
            </label>
            <select className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>Select your nationality</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
            </select>
          </div>

          {/* Purpose */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Travel Purpose
            </label>
            <select className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>Select</option>
              <option>Tourism</option>
              <option>Business</option>
              <option>Transit</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Intended Entry Date
            </label>
            <input
              type="date"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>

        <button
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          onClick={() => setOpenPopup(true)}
        >
          Check Eligibility
        </button>
      </div>

      {openPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-[90%] max-w-md relative">
            <button
              onClick={() => setOpenPopup(false)}
              className="absolute top-2 right-3 text-xl"
            >
              ✕
            </button>

            <h2 className="text-lg font-bold mb-4">Jai Ho</h2>

            <p className="text-sm text-gray-600 mb-4">
              aage chalo, bolo Jai Mata Ji 🙏
            </p>
            <a href="/about">
              <button
                onClick={() => setOpenPopup(false)}
                className="bg-red-500 text-white px-4 py-2 rounded w-full cursor-pointer"
              >
                Bookking Now
              </button>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
