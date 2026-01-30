export default function WhyChooseUs() {
  const features = [
    {
      title: "Expert Review Before Submission",
      desc: "Your application is carefully reviewed by our experienced team to help reduce errors and delays before final submission.",
      icon: <img src="/brain.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Multilingual Customer Support",
      desc: "Our support team assists customers globally in multiple languages for smooth communication.",
      icon: <img src="/global.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Re-upload support if issues",
      desc: "Easily re-upload documents if any issues are found during the review process.",
      icon: <img src="/bar_main.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Secure payment",
      desc: "All transactions are protected with secure and encrypted payment systems.",
      icon: <img src="/seure.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Clear status updates",
      desc: "Track your application progress with transparent and timely updates.",
      icon: <img src="/clear.png" alt="Vietnam eVisa" />,
    },
    {
      title: "Email delivery confirmation",
      desc: "Receive instant confirmation when your eVisa is successfully delivered.",
      icon: <img src="/email_submit.png" alt="Vietnam eVisa" />,
    },
  ];

  return (
    <section className="md:py-20 py-10 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Why <span className="text-red-600 italic">Choose Us</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-3xl">
          We provide a seamless and reliable eVisa application experience with
          expert assistance and secure systems.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
            >
              <div className="text-3xl mb-4 text-red-600 w-12">{item.icon}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
