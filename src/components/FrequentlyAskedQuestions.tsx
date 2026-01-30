import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "How long does the processing take?",
    answer:
      "Processing times depend on the selected service. Priority options are faster than standard processing.",
  },
  {
    question: "Can I apply for children or family members?",
    answer:
      "Yes, you can apply for children or family members by submitting separate applications.",
  },
  {
    question:
      "What is the difference between multiple entry and single entry visas?",
    answer:
      "Single entry allows one entry during the visa validity. Multiple entry permits several entries within the visa period.",
  },
  {
    question: "What happens if my application is denied?",
    answer:
      "If your application is denied, you will be notified by email with further instructions.",
  },
  {
    question: "How does email delivery work?",
    answer:
      "Approved documents are delivered directly to your registered email address.",
  },
  {
    question: "What if there are errors in my name or passport details?",
    answer:
      "Please contact support immediately so corrections can be made before submission.",
  },
  {
    question: "Is payment secure?",
    answer:
      "Yes, all payments are encrypted and processed through secure gateways.",
  },
  {
    question: "How quickly will support respond to my queries?",
    answer:
      "Our support team typically responds within 24 hours.",
  },
];

export default function FrequentlyAskedQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(2); // default open (3rd)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 md:py-20 py-10"  style={{
          backgroundImage: "url('/bg.png')",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
        }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Frequently <span className="text-red-600 italic">Asked Questions</span>
        </h2>

          <div className="divide-y">
            {faqs.map((faq: FaqItem, index: number) => (
              <div key={index} className="py-4">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span
                    className={`font-medium text-lg ${
                      openIndex === index
                        ? "text-red-600"
                        : "text-gray-900"
                    }`}
                  >
                    {index + 1}. {faq.question}
                  </span>

                  <svg
                    className={`w-5 h-5 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openIndex === index && (
                  <p className="mt-3 text-md text-gray-600 max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
