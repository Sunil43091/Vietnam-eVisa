export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#111] to-[#000] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + SSL */}
          <div>
            <div className="flex items-center gap-2 mb-4">
           <a href="/">
              <img
                src="/white-logo.svg"
                alt="Vietnam eVisa"
  
              />
           </a>
            </div>

            <p className="text-sm leading-relaxed max-w-xs">
              Your personal information is securely encrypted using SSL
            </p>

            <div className="flex gap-3 mt-4">
              <img src="/badge_lock.png" alt="SSL" className="h-8" />
              <img src="/badge_ssl.png" alt="Secure" className="h-8" />
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>abc@gmail.com</li>
              <li>+123456789</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer"><a href="/about">FAQs</a></li>
              <li className="hover:text-white cursor-pointer"><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white cursor-pointer">
                Refund Policy
              </li>
              <li className="hover:text-white cursor-pointer">
                Cookie Policy
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-14 bg-[#141414] rounded-xl p-6 text-sm text-white leading-relaxed shadow-inner">
          <h5 className="text-white font-semibold mb-3">
            Legal Disclaimer
          </h5>
          <p>
            This website operates as a private and independent service provider.
            It is not affiliated with, endorsed by, or managed by any
            government department or immigration authority.
          </p>
          <p className="mt-3">
            We offer optional support services designed to assist travelers in
            accurately completing and submitting their arrival card
            applications. Travelers who prefer may submit their applications
            directly through the official government platform free of charge.
          </p>
          <p className="mt-3">
            Using our service is completely optional. All fees collected are
            solely for the convenience, guidance, and administrative assistance
            we provide in preparing and processing your application.
          </p>
        </div>

        {/* Bottom */}
        <div className="text-center text-xs text-white mt-10">
          © 2025 website.com — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
