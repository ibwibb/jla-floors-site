import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-[#1E1E1E]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-bold tracking-wider">
              <span className="text-[#C9A24D]">JLA</span>
              <span className="text-white ml-2">FLOORS & TILE</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Premium flooring installation in Sheboygan, WI. Craftsmanship, precision, quality.
            </p>
            {/* Social Media Links */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://www.facebook.com/people/JLA-Floors-and-Tile/61581600541438/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:border-[#C9A24D] hover:text-[#C9A24D] luxury-transition"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/jlafloorswi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:border-[#C9A24D] hover:text-[#C9A24D] luxury-transition"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Navigation</h3>
            <div className="space-y-3">
              <Link href="/" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                Home
              </Link>
              <Link href="/about" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                About
              </Link>
              <Link href="/services" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                Services
              </Link>
              <Link href="/gallery" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                Gallery
              </Link>
              <Link href="/service-areas" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                Service Areas
              </Link>
              <Link href="/contact" className="block text-sm text-white/60 hover:text-[#C9A24D] luxury-transition">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Services</h3>
            <div className="space-y-3">
              {['LVP Flooring', 'LVT Flooring', 'Tile Showers', 'Backsplashes', 'Commercial Flooring'].map((service) => (
                <div key={service} className="text-sm text-white/60">
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="text-sm text-white/60">
                <div className="font-medium text-white mb-1">Phone</div>
                <a href="tel:920-860-6250" className="hover:text-[#C9A24D] luxury-transition">
                  (920) 860-6250
                </a>
              </div>
              <div className="text-sm text-white/60">
                <div className="font-medium text-white mb-1">Email</div>
                <a href="mailto:jlafloorswi@gmail.com" className="hover:text-[#C9A24D] luxury-transition">
                  jlafloorswi@gmail.com
                </a>
              </div>
              <div className="text-sm text-white/60">
                <div className="font-medium text-white mb-1">Location</div>
                <div>Sheboygan, WI</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1E1E1E]">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/40">
              © {currentYear} JLA Floors & Tile LLC. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-white/40 hover:text-[#C9A24D] luxury-transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-white/40 hover:text-[#C9A24D] luxury-transition">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
