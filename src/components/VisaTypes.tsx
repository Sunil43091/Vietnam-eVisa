export default function VisaTypes() {
  const visas = [
    {
      title: "Tourist eVisa",
      active: false,
    },
    {
      title: "Business eVisa",
      active: true,
    },
    {
      title: "Transit eVisa",
      active: false,
    },
  ]

  return (
    <section className="md:py-20 py-10 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Visa <span className="text-red-600 italic">Types</span></h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Choose the appropriate Vietnam eVisa based on your travel purpose.
          Each visa type has specific conditions regarding validity, entry, and
          permitted activities.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {visas.map((visa, i) => (
            <div
              key={i}
              className={`relative border rounded-2xl p-6 text-left shadow-sm hover:shadow-md transition
                ${visa.active ? "border-red-500 shadow-lg" : "border-gray-200"}
              `}
            >
              {/* Corner ribbon */}
              <div className="absolute top-0 right-0 w-20 h-20">
                <img src="/for-2.png" alt="Vietnam eVisa" />
              </div>

              <h3 className="font-bold text-lg mb-3">{visa.title}</h3>
              <div className="h-1 w-10 bg-red-600 mb-4"></div>

              <ul className="text-sm text-gray-700 space-y-2 mb-6">
                <li>• <b>Purpose:</b> Tourism, visiting friends or family</li>
                <li>• <b>Validity:</b> Up to 30 days</li>
                <li>• <b>Entry type:</b> Single entry</li>
              </ul>

              <div className="flex items-center justify-between">
                <button
                  className={`px-5 py-2 rounded border transition
                    ${visa.active
                      ? "bg-red-600 text-white border-red-600 hover:bg-red-700 cursor-pointer"
                      : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white cursor-pointer"}
                  `}
                >
                  Apply Now
                </button>

                <a href="#" className="text-sm font-semibold underline cursor-pointer" >
                  Learn More
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
