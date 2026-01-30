export default function Banner() {
  return (
    <>
      <section
        className="relative bg-cover pb-14 md:min-h-[80vh] md:flex items-center before:absolute before:inset-0 before:bg-[url('/layer.png')] before:bg-no-repeat before:bg-right-bottom before:content-['']"
        style={{
          backgroundImage: "url('/banner.png')",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
        }}
      >
        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center z-10">
          {/* Left flag */}
          <div className="w-64 md:w-80 rotate-[-10deg]"></div>

          {/* Right content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-red-600 italic">Vietnam</span>{" "}
              <span className="text-blue-600 italic">eVisa</span>
              <br />
              <span className="text-black  font-medium">
                Application Assistance
              </span>
            </h1>

            <p className="text-gray-700 mb-4 max-w-lg">
              Vietnamese visa is a type of travel document granted by competent
              Vietnamese authorities, providing permission to travel to and
              enter Vietnam.
            </p>

            {/* Buttons */}
            <div className="md:flex gap-4 mb-3">
              <a href="/about">
                <button className="bg-red-600 text-white px-6 py-3 cursor-pointer rounded hover:bg-red-700 w-full md:w-auto transition">
                  Apply Now
                </button>
              </a>
              <a href="/about">
                <button className="border px-6 py-3 rounded cursor-pointer hover:bg-gray-100 w-full md:w-auto transition md:mt-0 mt-3">
                  Check Eligibility
                </button>
              </a>
            </div>

            <p className="text-xs text-gray-500">
              ***Private service – not affiliated with the government
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
