export default function Gallery() {
  const projects = [
    {
      image: '/gallery/stair-installation.jpg',
      title: 'Custom Stair Installation',
      category: 'Residential',
    },
    {
      image: '/gallery/lvp-living-room.jpg',
      title: 'LVP Living Room',
      category: 'Residential',
    },
    {
      image: '/gallery/kitchen-flooring.jpg',
      title: 'Kitchen Flooring',
      category: 'Residential',
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-32 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Gallery</div>
          <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
            Our Work
            <br />
            <span className="font-semibold gold-gradient">Speaks for Itself</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            A collection of completed projects showcasing precision installation and attention to detail.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative h-[400px] overflow-hidden luxury-transition hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 luxury-transition z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover luxury-transition group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 luxury-transition">
                  <div className="text-[#C9A24D] text-xs font-medium tracking-wider uppercase mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
            Let's Create
            <br />
            <span className="font-semibold gold-gradient">Your Next Project</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Ready to transform your space with professional flooring installation?
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37]"
          >
            Get Started
          </a>
        </div>
      </section>
    </main>
  );
}
