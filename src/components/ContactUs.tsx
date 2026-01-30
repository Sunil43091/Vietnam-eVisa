export default function ContactUs() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <div
        className="relative h-[220px] bg-cover bg-center"
        style={{ backgroundImage: "url('/contact.png')" }}
      >
        <div className="absolute inset-0 bg-white/80"></div>

        <div className="relative max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
             <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Contact<span className="text-red-600 italic"> Us</span>
        </h2>
          <p className="text-sm text-gray-600 mt-1">
            Get your questions answered or request a refund
          </p>
        </div>
      </div>

      {/* FORM CARD */}
      <div className="max-w-7xl mx-auto px-6 md:mt-20 pb-20">
        <div className="bg-white rounded-xl shadow-md p-8">

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* First Name */}
            <div>
              <label className="text-sm font-medium">First Name*</label>
              <input
                type="text"
                placeholder="William"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="text-sm font-medium">Last Name*</label>
              <input
                type="text"
                placeholder="Johnson"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            {/* Nationality */}
            <div>
              <label className="text-sm font-medium">Nationality*</label>
              <select className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm">
                <option>Select</option>
              </select>
            </div>

            {/* Passport Number */}
            <div>
              <label className="text-sm font-medium">Passport Number*</label>
              <select className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm">
                <option>Select</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email Address*</label>
              <input
                type="email"
                placeholder="williamjohnson@gmail.com"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            {/* Confirm Email */}
            <div>
              <label className="text-sm font-medium">Confirm Email Address*</label>
              <input
                type="email"
                placeholder="williamjohnson@gmail.com"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            {/* Reason */}
            <div>
              <label className="text-sm font-medium">Reason*</label>
              <select className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm">
                <option>Select</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="text-sm font-medium">Content*</label>
              <textarea
                rows={3}
                placeholder="Please describe your question or issue in detail."
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-md text-sm font-medium"
              >
                Send
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
