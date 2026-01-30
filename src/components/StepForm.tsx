import { useState } from "react";

export default function StepForm() {
  const [step, setStep] = useState(1);

  const next = () => step < 3 && setStep(step + 1);
  const prev = () => step > 1 && setStep(step - 1);

  const steps = [
    { label: "Traveler Details" },
    { label: "Travel & Accommodation Information" },
    { label: "Processing & Submission" },
  ];

  return (
    <div className="max-w-7xl mx-auto bg-white p-6 mb-10 rounded-xl shadow mt-10">
      {/* ===== Horizontal Step Progress ===== */}
      <div className="relative mb-10">
        {/* Line */}
        <div className="absolute top-3 left-0 w-full h-1 bg-gray-300 rounded-full z-0"></div>
        <div
          className="absolute top-3 left-0 h-1 bg-red-500 rounded-full z-10 transition-all duration-300"
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        ></div>

        {/* Circles */}
        <div className="flex justify-between relative z-20">
          {steps.map((s, index) => {
            const completed = step > index + 1;
            const isCurrent = step === index + 1;
            return (
              <div key={index} className="flex flex-col items-center w-7">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm cursor-pointer
                    ${completed ? "bg-black" : isCurrent ? "bg-red-500" : "bg-gray-300"}`}
                  onClick={() => setStep(index + 1)}
                >
                  {completed ? "✓" : index + 1}
                </div>
                <span className="mt-2 text-xs text-center">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== STEP CONTENT ===== */}
      {step === 1 && (
        <div>
          <div>
            {" "}
            <h2 className="text-xl font-semibold mb-6">
              Traveler Information
            </h2>{" "}
            <div className="grid grid-cols-2 gap-4">
              {" "}
              <input placeholder="First Name" className="input" />{" "}
              <input placeholder="Last Name" className="input" />{" "}
              <input placeholder="Nationality" className="input" />{" "}
              <input placeholder="Gender" className="input" />{" "}
            </div>{" "}
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <div>
            {" "}
            <h2 className="text-xl font-semibold mb-6">
              Travel & Accommodation
            </h2>{" "}
            <div className="grid grid-cols-2 gap-4">
              {" "}
              <input placeholder="Arrival Date" className="input" />{" "}
              <input placeholder="Leaving Date" className="input" />{" "}
              <input
                placeholder="Hotel Name"
                className="input col-span-2"
              />{" "}
            </div>{" "}
          </div>
        </div>
      )}
      {step === 3 && (
        <div>
          <div>
            {" "}
            <h2 className="text-xl font-semibold mb-6">
              Processing Options
            </h2>{" "}
            <div className="md:grid grid-cols-3 gap-6">
              {" "}
              {[
                { title: "Standard", time: "24 hour", price: "$0" },
                { title: "Fast", time: "4 hour", price: "$20" },
                { title: "Express", time: "1 hour", price: "$50" },
              ].map((item) => (
                <div key={item.title} className="border rounded-lg p-4 mb-5">
                  {" "}
                  <p className="font-semibold">{item.title}</p>{" "}
                  <p className="text-sm text-gray-500">{item.time}</p>{" "}
                  <p className="mt-4 font-bold text-lg">{item.price}</p>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>
        </div>
      )}

      {/* ===== BUTTONS ===== */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prev}
          disabled={step === 1}
          className="border px-4 py-2 rounded disabled:opacity-40"
        >
          Prev
        </button>
        <button
          onClick={next}
          disabled={step === 3}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
