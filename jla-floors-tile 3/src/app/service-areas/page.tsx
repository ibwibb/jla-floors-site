export default function ServiceAreas() {
  const areas = [
    'Sheboygan, WI',
    'Sheboygan Falls, WI',
    'Kohler, WI',
    'Plymouth, WI',
    'Oostburg, WI',
    'Cedar Grove, WI',
    'Random Lake, WI',
    'Howards Grove, WI',
    'Cleveland, WI',
    'Adell, WI',
    'Cascade, WI',
    'Belgium, WI',
    'Manitowoc, WI',
    'Port Washington, WI',
    'Waupun, WI',
    'Waupaca, WI',
    'Appleton, WI',
    'Oshkosh, WI',
    'Green Bay, WI',
    'Milwaukee, WI',
    'Kenosha, WI',
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-32 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Service Areas</div>
          <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
            Serving Sheboygan County
            <br />
            <span className="font-semibold gold-gradient">& Surrounding Communities</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            JLA Floors & Tile LLC proudly serves Sheboygan County and surrounding communities in Wisconsin.
          </p>
        </div>
      </section>

      {/* Service Areas List */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
                Regional Reach,
                <br />
                <span className="font-semibold">Premium Results</span>
              </h2>
              <p className="text-white/60 leading-relaxed text-lg">
                Based in Sheboygan, WI, we provide residential and commercial flooring installation throughout Eastern Wisconsin. Our regional reach allows us to deliver consistent craftsmanship, dependable scheduling, and premium results across every location we serve.
              </p>
              <p className="text-white/60 leading-relaxed text-lg">
                If your area is not listed, contact us to discuss availability.
              </p>
            </div>
            <div className="bg-black border border-white/10 p-8 lg:p-12">
              <h3 className="text-2xl font-semibold text-white mb-8">Communities We Serve</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {areas.map((area, index) => (
                  <div key={index} className="flex items-center space-x-3 text-white/70">
                    <div className="w-1.5 h-1.5 bg-[#C9A24D] flex-shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Details */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto border border-[#C9A24D] flex items-center justify-center">
                <div className="w-2 h-2 bg-[#C9A24D]" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Residential</h3>
              <p className="text-white/60 leading-relaxed">
                Single-family homes, condos, and multi-family properties across all service areas.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto border border-[#C9A24D] flex items-center justify-center">
                <div className="w-2 h-2 bg-[#C9A24D]" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Commercial</h3>
              <p className="text-white/60 leading-relaxed">
                Retail spaces, offices, and businesses throughout Eastern Wisconsin.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto border border-[#C9A24D] flex items-center justify-center">
                <div className="w-2 h-2 bg-[#C9A24D]" />
              </div>
              <h3 className="text-2xl font-semibold text-white">New Construction</h3>
              <p className="text-white/60 leading-relaxed">
                New builds and major renovations in all covered communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
            Schedule a
            <br />
            <span className="font-semibold gold-gradient">Consultation</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Contact us to discuss your flooring project. We'll confirm service availability and schedule a site visit.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37]"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
