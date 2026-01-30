export default function Requirements() {
  return (
    <section className="md:py-20 pb-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Requirements <span className="text-red-600 italic">& Documents</span>
        </h2>

        <p className="text-gray-600 mb-12">
          Review the checklist below to avoid delays. Simple photo guidance is
          included for faster approval.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Checklist */}
          <div className="rounded-xl shadow border overflow-hidden">
            <div className="h-2 bg-red-600"></div>
            <div className="p-6">
              <h3 className="font-semibold mb-4">Document Checklist</h3>
              {[
                {
                  title: "Passport Validity",
                  desc: "Ensure your passport is valid for the required period (commonly 6+ months from entry).",
                },
                {
                  title: "Photo Rules",
                  desc: "Recent photo, clear face, neutral background, no heavy shadows, no filters.",
                },
                {
                  title: "Passport Scan Rules",
                  desc: "Sharp scan of the bio page – no glare, no cropped edges, readable text.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="md:flex items-center gap-4 border rounded-lg p-4 mb-4"
                >
                  <div className="w-6 h-6">
                    <img src="/image-check.png" alt="Vietnam eVisa" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm md:mt-0 mt-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm max-w-96">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              <div className="bg-gray-100 text-sm p-3 rounded md:flex items-center gap-2">
                <img src="/black.png" alt="Vietnam eVisa" /> Use original files
                whenever possible. Low-quality uploads are a common reason for
                delays.
              </div>
            </div>
          </div>

          {/* Right Photo Guide */}
          <div className="rounded-xl shadow border overflow-hidden">
            <div className="h-2 bg-red-600"></div>
            <h3 className="font-semibold px-6 py-6">
              Photo Example (quick guide)
            </h3>

            <div className="px-6">
              {/* Good Photo */}
              <div className="md:flex items-start gap-4 border rounded-lg p-4 mb-4">
                <div className="md:w-16 md:h-20 w-full py-10 mb-5 h-full bg-gray-200 rounded flex items-center justify-center text-2xl">
                  🙂
                </div>

                <div>
                  <div className="md:flex items-center gap-2 mb-2">
                    <span className="text-green-600 font-bold">✔</span>
                    <span className="font-semibold">GOOD PHOTO</span><br className="md:hidden"></br>
                    <span className="text-xs text-gray-500">
                      Clear | Neutral
                    </span>
                  </div>

                  <p className="text-sm text-gray-600">
                    OK: Face centered, bright lighting, plain background, no
                    blur.
                  </p>
                </div>
              </div>

              {/* Bad Photo */}
              <div className="md:flex items-start gap-4 border rounded-lg p-4 md:mb-0 mb-4">
                <div className="md:w-16 md:h-20 w-full h-full mb-5 py-10 bg-gray-200 rounded flex items-center justify-center text-2xl">
                  ❌
                </div>

                <div>
                  <div className="md:flex items-center gap-2 mb-1">
                    <span className="text-red-600 font-bold">✖</span>
                    <span className="font-semibold">BAD PHOTO</span><br className="md:hidden"></br>
                    <span className="text-xs text-gray-500">Blur | Crop</span>
                  </div>

                  <p className="text-sm text-gray-600">
                    Avoid: Cropped head, dark shadows, low resolution, strong
                    filters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
