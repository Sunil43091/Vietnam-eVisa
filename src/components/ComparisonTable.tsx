export default function ComparisonTable() {
  return (
    <div className="max-w-7xl mx-auto p-6 md:py-20 py-10">
      <div className="relative rounded-2xl border border-gray-200 overflow-hidden shadow-sm">

        {/* Red Column Wrapper */}
        <div className="absolute top-0 right-0 h-full w-1/3 border-2 border-red-500 rounded-2xl pointer-events-none"></div>

        <div className="grid grid-cols-3 text-sm">

          {/* Header */}
          <div className="bg-gray-100 font-semibold p-4 border-b">
            Features
          </div>

          <div className="bg-gray-100 font-semibold p-4 border-b text-center">
            Official Government Portal
          </div>

          <div className="bg-red-500 text-white font-semibold p-4 border-b text-center rounded-tr-2xl rounded-tl-2xl">
            Our Service Provider
          </div>

          {/* Row */}
          {[
            [
              "Time to Complete Application",
              "Depends on user familiarity and form complexity",
              "Assisted process designed to be quicker",
            ],
            [
              "Error-Checking Assistance",
              "No pre-submission review",
              "Application reviewed before submission",
            ],
            [
              "Customer Support",
              "Limited or self-service only",
              "Dedicated customer support available",
            ],
            [
              "Application Status Updates",
              "Basic status information",
              "Clear status updates and notifications",
            ],
            [
              "Guidance & Corrections",
              "User responsible for corrections",
              "Assistance with guidance and re-submissions",
            ],
            [
              "Refund Policy Clarity",
              "Governed by official rules",
              "Clear service refund policy (if applicable)",
            ],
          ].map(([f, g, s], i) => (
            <>
              <div key={`f-${i}`} className="p-4 border-b font-medium">
                {f}
              </div>
              <div key={`g-${i}`} className="p-4 border-b">
                {g}
              </div>
              <div
                key={`s-${i}`}
                className={`p-4 border-b bg-red-50 ${
                  i === 5 ? "rounded-br-2xl" : ""
                }`}
              >
                {s}
              </div>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
