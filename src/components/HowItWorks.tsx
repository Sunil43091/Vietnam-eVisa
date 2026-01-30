export default function HowItWorks() {
  const steps = [
    {
      title: "Fill Form",
      desc: "Fill out the application with the required information from your passport.",
      icon: <img src="/how-work-1.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Make An Online Payment",
      desc: "Pay securely using available online payment methods.",
      icon: <img src="/how-work-2.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Receive eVisa by email",
      desc: "Once approved, your eVisa will be sent directly to your email.",
      icon: <img src="/how-work-3.png" alt="Vietnam eVisa" />,
    },
  ];

  return (
    <section
      className="md:py-20 py-10"
      style={{
        backgroundImage: "url('/bg-image.png')",
        backgroundPosition: "bottom",
        backgroundSize: "cover",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          How It <span className="text-red-600 italic">Works</span>
        </h2>

        <p className="text-gray-600 max-w-4xl mx-auto mb-12">
          By using our services, you can apply for the required eVisa issued by
          Vietnamese authorities. The application usually takes only a short
          time to complete. Processing times depend on Vietnamese immigration
          authorities.
        </p>

        <div className="relative grid md:grid-cols-3 md:gap-12 gap-3">
          {/* Line */}
          <div className="hidden md:block absolute top-15 left-0 right-0 h-1 bg-gray-300"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative  p-6 rounded-xl text-center">
              {/* Icon circle */}
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4 z-10 relative">
                {step.icon}
              </div>

              <h3 className="font-bold mb-2">
                {i + 1}. {step.title}
              </h3>

              <p className="text-gray-600 text-sm">{step.desc}</p>

              {/* Payment icons only for step 2 */}
              {i === 1 && (
                <div className="flex justify-center gap-3 mt-4 text-xl">
                  <img src="/payment.png" alt="Vietnam eVisa" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
