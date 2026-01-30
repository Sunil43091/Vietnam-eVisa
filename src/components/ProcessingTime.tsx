export default function ProcessingTime() {
  const cards = [
    {
      title: "Standard Timeline",
      subtitle: "Typical completion range",
      icon: "/time.png",
      content: (
        <>
          <div className="flex items-end gap-2 border-b pb-3 mb-3">
            <span className="text-2xl font-bold text-gray-900">3 - 5</span>
            <span className="text-sm text-gray-500">working days</span>
          </div>
          <p className="text-sm text-gray-600">
            Most applications are processed within this window after all
            required details are submitted correctly.
          </p>
        </>
      ),
    },
    {
      title: "Delivery Method",
      subtitle: "Direct and trackable",
      icon: "/mail.png",
      content: (
        <>
          <div className="flex justify-between items-center border-b pb-3 mb-3 text-sm">
            <span className="font-medium text-gray-800">
              Sent to your email
            </span> <br className="md:hidden block"></br>
            <span className="text-gray-400">Check spam/junk folders</span>
          </div>
          <p className="text-sm text-gray-600">
            Your completed document will be delivered to the email address
            provided. Please verify it before submitting.
          </p>
        </>
      ),
    },
    {
      title: "Support Note",
      subtitle: "Corrections handled smoothly",
      icon: "/empty.png",
      content: (
        <>
          <div className="flex justify-between items-center border-b pb-3 mb-3 text-sm">
            <span className="font-medium text-gray-800">
              We notify you if anything needs correction
            </span><br className="md:hidden block"></br>
            <span className="text-gray-400">Clear Steps</span>
          </div>
          <p className="text-sm text-gray-600">
            If a correction is needed, we’ll contact you with clear instructions
            so you can update quickly and avoid delays.
          </p>
        </>
      ),
    },
  ];

  return (
    <section className="md:py-20 py-10 bg-white relative">
      <div className="absolute bottom-6 right-0 top-0 ">
        <img
          src="/top-right.png"
          alt="Vietnam eVisa"
          className="w-40 h-40 md:w-full md:h-full"
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Processing Time &
          <span className="text-red-600 italic"> Delivery</span>
        </h2>

        <p className="text-gray-700 mb-12">
          <b>Standard timeline:</b> 3 – 5 Working Days.
          <br />
          <b>Delivery method:</b> Sent to your email. We notify you if anything
          needs correction.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="rounded-xl shadow-sm border border-gray-200 overflow-hidden bg-white"
            >
              {/* Header */}
              <div className="bg-linear-to-r from-red-600 to-red-400 text-white px-5 py-4">
                <div className="flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-full bg-white flex justify-center items-center">
                    <img
                      src={card.icon}
                      alt="Vietnam eVisa"
                      className="w-6 h-6"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-sm opacity-90 max-w-36">{card.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">{card.content}</div>
            </div>
          ))}
        </div>
        <p className="text-sm flex items-center gap-2">
          <img src="/red.png" alt="Vietnam eVisa" />{" "}
          <span>
            <b>Processing time may vary</b> depending on official review.
          </span>
        </p>
      </div>
    </section>
  );
}
