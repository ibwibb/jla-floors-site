export default function Services() {
  const services = [
    {
      name: 'Luxury Vinyl Plank (LVP)',
      desc: 'Premium LVP installation with precision fitting and flawless seams. Ideal for high-traffic areas requiring both durability and refined aesthetics.',
      features: ['Waterproof options', 'Wide-plank formats', 'Professional subfloor prep', 'Lifetime installation warranty'],
    },
    {
      name: 'Luxury Vinyl Tile (LVT)',
      desc: 'High-end LVT solutions that combine the look of natural stone or ceramic with superior resilience and easy maintenance.',
      features: ['Stone and tile patterns', 'Commercial-grade durability', 'Low-maintenance finishes', 'Custom layouts'],
    },
    {
      name: 'Laminate Flooring',
      desc: 'Advanced laminate installations offering authentic wood and stone visuals with enhanced scratch and moisture resistance.',
      features: ['AC-rated durability', 'Moisture-resistant cores', 'Realistic textures', 'Quick installation'],
    },
    {
      name: 'Tile Floors',
      desc: 'Expert ceramic and porcelain tile installation for lasting elegance. From classic to contemporary, we handle complex patterns with precision.',
      features: ['Porcelain and ceramic options', 'Large-format tiles', 'Heated floor compatibility', 'Custom patterns'],
    },
    {
      name: 'Tile Showers',
      desc: 'Custom shower installations featuring waterproof systems, precision tile work, and seamless integration with your bathroom design.',
      features: ['Waterproofing systems', 'Niche and bench integration', 'Multiple tile patterns', 'Professional grout and seal'],
    },
    {
      name: 'Backsplashes',
      desc: 'Sophisticated tile backsplash designs that complement your kitchen or bath. Clean lines, precise cuts, and attention to detail.',
      features: ['Glass, ceramic, and stone', 'Subway and mosaic patterns', 'Custom layouts', 'Seamless transitions'],
    },
    {
      name: 'Full Flooring Removal',
      desc: 'Professional removal of existing flooring materials with careful attention to subfloor condition and disposal.',
      features: ['Safe material removal', 'Subfloor inspection', 'Clean disposal', 'Site protection'],
    },
    {
      name: 'Residential Installation',
      desc: 'Complete flooring services for homes, from single rooms to whole-house projects. We work around your schedule.',
      features: ['Room-by-room options', 'Furniture moving assistance', 'Dust containment', 'Final walkthrough'],
    },
    {
      name: 'Commercial Installation',
      desc: 'Professional-grade flooring for businesses, retail spaces, and offices. Fast, efficient installations that minimize disruption.',
      features: ['After-hours availability', 'High-traffic materials', 'ADA compliance', 'Minimal downtime'],
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-32 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Services</div>
          <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
            Comprehensive
            <br />
            <span className="font-semibold gold-gradient">Flooring Solutions</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            From luxury vinyl to custom tile showers, we deliver professional installations across all hard surface flooring categories.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 pb-16 border-b border-white/10 last:border-0"
            >
              <div className="lg:col-span-1">
                <h2 className="text-3xl font-semibold text-white mb-4">{service.name}</h2>
                <div className="h-1 w-16 bg-[#C9A24D]" />
              </div>
              <div className="lg:col-span-2 space-y-6">
                <p className="text-white/70 leading-relaxed text-lg">{service.desc}</p>
                <div>
                  <div className="text-[#C9A24D] text-sm font-medium tracking-wider uppercase mb-3">Key Features</div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-white/60">
                        <span className="text-[#C9A24D] mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
            Ready to Discuss
            <br />
            <span className="font-semibold gold-gradient">Your Project?</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Contact us for a consultation. We'll review your project requirements and provide a detailed estimate.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37]"
          >
            Request an Estimate
          </a>
        </div>
      </section>
    </main>
  );
}
