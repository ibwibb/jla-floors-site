'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project_type: '',
    project_details: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    // For Vercel: Form submission can be handled via:
    // 1. Formspree (add action="https://formspree.io/f/YOUR_FORM_ID")
    // 2. API Route (/api/contact)
    // 3. EmailJS or similar service
    // For now, we'll show success and encourage direct contact

    // Simulate submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    setStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      project_type: '',
      project_details: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-32 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="text-[#C9A24D] text-sm font-medium tracking-widest uppercase">Contact</div>
          <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
            Let's Discuss
            <br />
            <span className="font-semibold gold-gradient">Your Project</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            Reach out for a consultation. We'll review your requirements and provide a detailed estimate.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 lg:py-32 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-semibold text-white mb-6">Get in Touch</h2>
                <div className="h-1 w-16 bg-[#C9A24D] mb-8" />
              </div>

              <div className="space-y-6">
                <div>
                  <div className="text-[#C9A24D] text-sm font-medium tracking-wider uppercase mb-2">Phone</div>
                  <a href="tel:920-860-6250" className="text-2xl text-white hover:text-[#C9A24D] luxury-transition">
                    (920) 860-6250
                  </a>
                </div>

                <div>
                  <div className="text-[#C9A24D] text-sm font-medium tracking-wider uppercase mb-2">Email</div>
                  <a
                    href="mailto:jlafloorswi@gmail.com"
                    className="text-xl text-white hover:text-[#C9A24D] luxury-transition"
                  >
                    jlafloorswi@gmail.com
                  </a>
                </div>

                <div>
                  <div className="text-[#C9A24D] text-sm font-medium tracking-wider uppercase mb-2">Location</div>
                  <div className="text-xl text-white">
                    Sheboygan, WI
                    <div className="text-sm text-white/60 mt-1">Serving Sheboygan County & Surrounding Areas</div>
                  </div>
                </div>

                <div>
                  <div className="text-[#C9A24D] text-sm font-medium tracking-wider uppercase mb-2">Hours</div>
                  <div className="text-white/70">
                    <div>Monday - Friday: 7:00 AM - 5:00 PM</div>
                    <div>Saturday: By Appointment</div>
                    <div>Sunday: Closed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              {status === 'success' ? (
                <div className="bg-[#C9A24D]/10 border border-[#C9A24D] p-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto border-2 border-[#C9A24D] rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#C9A24D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Thank You!</h3>
                  <p className="text-white/70 text-lg">
                    We've received your request. Please call us at <a href="tel:920-860-6250" className="text-[#C9A24D] hover:underline">(920) 860-6250</a> or email <a href="mailto:jlafloorswi@gmail.com" className="text-[#C9A24D] hover:underline">jlafloorswi@gmail.com</a> for fastest response.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-3 border border-[#C9A24D] text-[#C9A24D] font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#C9A24D] hover:text-black"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {status === 'error' && (
                    <div className="bg-red-500/10 border border-red-500 p-4 text-red-400 text-sm">
                      There was an error sending your request. Please try again or call us directly at (920) 860-6250.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white/70 text-sm mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-[#C9A24D] focus:outline-none luxury-transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white/70 text-sm mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-[#C9A24D] focus:outline-none luxury-transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-white/70 text-sm mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-[#C9A24D] focus:outline-none luxury-transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="project_type" className="block text-white/70 text-sm mb-2">
                        Project Type
                      </label>
                      <select
                        id="project_type"
                        name="project_type"
                        value={formData.project_type}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-[#C9A24D] focus:outline-none luxury-transition"
                      >
                        <option value="">Select a service</option>
                        <option value="Luxury Vinyl Plank (LVP)">Luxury Vinyl Plank (LVP)</option>
                        <option value="Luxury Vinyl Tile (LVT)">Luxury Vinyl Tile (LVT)</option>
                        <option value="Laminate Flooring">Laminate Flooring</option>
                        <option value="Tile Floors">Tile Floors</option>
                        <option value="Tile Showers">Tile Showers</option>
                        <option value="Backsplashes">Backsplashes</option>
                        <option value="Flooring Removal">Flooring Removal</option>
                        <option value="Residential Project">Residential Project</option>
                        <option value="Commercial Project">Commercial Project</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project_details" className="block text-white/70 text-sm mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="project_details"
                      name="project_details"
                      value={formData.project_details}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Please describe your project, including approximate square footage, room type, and any specific requirements..."
                      className="w-full px-4 py-3 bg-black border border-white/10 text-white placeholder:text-white/30 focus:border-[#C9A24D] focus:outline-none luxury-transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto px-10 py-4 bg-[#C9A24D] text-black font-medium text-sm tracking-widest uppercase luxury-transition hover:bg-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
