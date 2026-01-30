export default function PricingPlans() {
  const plans = [
    {
      name: "Basic",
      price: "$29 USD",
      description: "Best for travelers who want standard assistance.",
      features: [
        "Application form review",
        "Standard processing support",
        "Email confirmation after submission",
      ],
      support: ["Regular processing time", "Email support"],
      button: "Apply Now",
      highlight: false,
    },
    {
      name: "Priority",
      price: "$49 USD",
      description: "Ideal for travelers who need faster handling.",
      features: [
        "Everything in Basic",
        "Priority application review",
        "Error checks before submission",
        "Status update notifications",
      ],
      support: ["Faster processing than Basic", "Priority email support"],
      button: "Apply with Priority",
      highlight: true,
    },
    {
      name: "Premium",
      price: "$79 USD",
      description: "Full Support or Premium Support",
      features: [
        "Everything in Priority",
        "Dedicated expert review",
        "Re-upload support if corrections are required",
        "Personalized assistance",
      ],
      support: ["Fastest processing option", "Priority email & chat support"],
      button: "Get Premium Support",
      highlight: false,
    },
  ];

  return (
    <section className="bg-white md:py-16 pt-5 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-left mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Pricing <span className="text-red-600 italic">Plans</span>
        </h2>
          <p className="text-gray-600 mt-2">
            Choose the service level that fits your travel needs.
            All plans include secure processing and step-by-step guidance.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border p-6 flex flex-col justify-between
                ${
                  plan.highlight
                    ? "border-red-500 shadow-lg border-2 border-t-8"
                    : "border-gray-200  border-2 border-t-8"
                }`}
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {plan.description}
                </p>

                <div
                  className={`text-3xl font-bold mt-4 ${
                    plan.highlight ? "text-red-600" : "text-gray-900"
                  }`}
                >
                  {plan.price}
                </div>

                <ul className="mt-6 space-y-3 text-gray-600 text-sm">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex gap-2">
                      <span>•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Support Box */}
                <div className="mt-6 bg-gray-50 rounded-lg p-4 text-sm">
                  <p className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                    <img src="/image 220.png" alt="Vietnam eVisa" /> <span>Delivery & Support:</span>
                  </p>
                  <ul className="space-y-1 text-gray-600">
                    {plan.support.map((item, i) => (
                      <li key={i}>– {item}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  Refund: Refund available if application is not submitted
                </p>
              </div>

              {/* Button */}
              <button
                className={`mt-6 w-full py-3 rounded-lg font-medium text-sm cursor-pointer
                  ${
                    plan.highlight
                      ? "bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                      : "bg-black text-white hover:bg-gray-800 cursor-pointer"
                  }`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
