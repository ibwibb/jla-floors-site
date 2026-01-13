export default function About() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-32 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">About Us</div>
          <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
            Built on
            <br />
            <span className="font-semibold gold-gradient">Craftsmanship & Trust</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            JLA Floors & Tile LLC is a locally owned flooring contractor serving Sheboygan, WI with professional precision and unwavering commitment to quality.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A24D]/20 to-transparent" />
              <img
                src="/gallery/lvp-living-room.jpg"
                alt="Luxury flooring installation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
                Professional Excellence,
                <br />
                <span className="font-semibold">Local Values</span>
              </h2>
              <p className="text-white/60 leading-relaxed text-lg">
                We specialize in high-quality hard surface flooring for residential and commercial projects throughout Sheboygan County. Our approach combines technical precision with dependable communication and respect for your timeline.
              </p>
              <p className="text-white/60 leading-relaxed text-lg">
                Every installation reflects our commitment to durability, clean finishes, and long-lasting results. We don't rely on hype or shortcuts. We rely on consistent, quality work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 space-y-4">
            <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Our Principles</div>
            <h2 className="text-4xl lg:text-5xl font-light text-white">
              What Drives <span className="font-semibold">Our Work</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Precision',
                desc: 'Meticulous attention to detail in every measurement, cut, and installation.',
              },
              {
                title: 'Dependability',
                desc: 'Clear timelines, honest communication, and respect for your schedule.',
              },
              {
                title: 'Craftsmanship',
                desc: 'Quality materials paired with expert installation for lasting results.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto border border-[#C9A24D] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#C9A24D]" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{value.title}</h3>
                <p className="text-white/60 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
            Your Space,
            <br />
            <span className="font-semibold gold-gradient">Our Responsibility</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Whether residential or commercial, every project receives the same level of care, precision, and professionalism. We understand that quality flooring is an investment, and we treat it as such.
          </p>
        </div>
      </section>
    </main>
  );
}
