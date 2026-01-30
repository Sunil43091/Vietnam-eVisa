export default function ReadyToApply() {
  return (
    <section className="bg-white md:py-20 py-10">
      <div className="max-w-7xl mx-auto px-4 text-left">
           <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Ready to <span className="text-red-600 italic">Apply</span>
        </h2>

        <p className="mt-4 text-gray-600 ">
          Start your visa on arrival application today through our secure simple
          online form which will take you less than 5 minutes.
        </p>

        <button className="mt-8 bg-red-600 text-white px-8 py-3 rounded-md font-medium hover:bg-red-700 transition">
          <a href="/about">Apply Now</a>
        </button>

        <p className="mt-8 text-md text-gray-400  italic leading-relaxed">
          Important Notice: This is a private assistance service. Using our
          service is optional. You may submit your arrival card directly through
          the official government platform at no cost. Our fees are for the
          convenience and guidance we provide.
        </p>
      </div>
    </section>
  );
}
