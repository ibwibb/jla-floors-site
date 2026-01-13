import Link from 'next/link';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-white leading-tight">
            Precision in
            <br />
            <span className="gold-gradient font-semibold">Every Surface</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            JLA Floors & Tile LLC delivers uncompromising craftsmanship in luxury flooring installation across Sheboygan County.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Link
              href="/contact"
              className="px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37]"
            >
              Request an Estimate
            </Link>
            <Link
              href="/gallery"
              className="px-10 py-4 border border-white/20 text-white font-medium text-sm tracking-widest uppercase luxury-transition hover:border-[#C9A24D] hover:text-[#C9A24D]"
            >
              View Our Work
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Locally Owned & Operated</div>
              <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
                Craftsmanship That
                <br />
                <span className="font-semibold">Speaks for Itself</span>
              </h2>
              <p className="text-white/60 leading-relaxed text-lg">
                JLA Floors & Tile LLC is a locally owned flooring contractor in Sheboygan, WI specializing in high-quality hard surface flooring. We deliver professional craftsmanship, dependable scheduling, and clear communication for residential and commercial projects.
              </p>
              <p className="text-white/60 leading-relaxed text-lg">
                Our work focuses on durability, clean finishes, and long-lasting results.
              </p>
              <Link
                href="/about"
                className="inline-block mt-6 text-[#C9A24D] font-medium tracking-wider uppercase luxury-transition hover:text-[#D4AF37]"
              >
                Learn More About Us →
              </Link>
            </div>
            <div className="relative h-[500px] lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A24D]/20 to-transparent" />
              <img
                src="/gallery/stair-installation.jpg"
                alt="Premium flooring installation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 space-y-4">
            <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Our Expertise</div>
            <h2 className="text-4xl lg:text-5xl font-light text-white">
              Premium Flooring <span className="font-semibold">Solutions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Luxury Vinyl Plank', desc: 'High-end LVP installation with precision fitting' },
              { name: 'Luxury Vinyl Tile', desc: 'Durable LVT solutions for any space' },
              { name: 'Tile Floors', desc: 'Expert tile installation for lasting elegance' },
              { name: 'Tile Showers', desc: 'Custom shower installations with flawless execution' },
              { name: 'Backsplashes', desc: 'Sophisticated tile backsplash designs' },
              { name: 'Commercial Flooring', desc: 'Professional-grade installations for businesses' },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 border border-white/10 luxury-transition hover:border-[#C9A24D]/50 hover:bg-[#1E1E1E]/30"
              >
                <div className="h-1 w-12 bg-[#C9A24D] mb-6 luxury-transition group-hover:w-20" />
                <h3 className="text-2xl font-semibold text-white mb-3">{service.name}</h3>
                <p className="text-white/60 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/services"
              className="inline-block px-10 py-4 border border-white/20 text-white font-medium text-sm tracking-widest uppercase luxury-transition hover:border-[#C9A24D] hover:text-[#C9A24D]"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Quality Statement */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-[#C9A24D] to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
          <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
            Built on Trust,
            <br />
            <span className="font-semibold gold-gradient">Delivered with Precision</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Every project reflects our commitment to quality, attention to detail, and respect for your timeline. No hype. No shortcuts. Just exceptional flooring work.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] lg:h-[500px] order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A24D]/20 to-transparent" />
              <img
                src="/gallery/kitchen-flooring.jpg"
                alt="Kitchen Flooring"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Get Started</div>
              <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
                Ready to Transform
                <br />
                <span className="font-semibold">Your Space?</span>
              </h2>
              <p className="text-white/60 leading-relaxed text-lg">
                Contact us today for a consultation. We serve Sheboygan County and surrounding areas with the same level of care and precision for every project.
              </p>
              <Link
                href="/contact"
                className="inline-block px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37]"
              >
                Request an Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
