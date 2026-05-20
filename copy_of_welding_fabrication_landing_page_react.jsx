import { Wrench, Phone } from "lucide-react";

export default function WeldingLandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-white via-slate-100 to-orange-100 py-24 px-6">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop')",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500 text-orange-300 px-4 py-2 rounded-full mb-6 text-sm font-semibold">
              <Wrench size={18} /> WELEXPERT Fabrication Experts
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              WELEXPERT Gate, Grill & Welding
              <span className="block text-orange-500 mt-2">
                Services At Your Doorstep
              </span>
            </h1>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">
              Professional Gate Fabrication, Iron Grill, Tin Shed, Stair Railing & Emergency Welding Services with Fast On-Site Support.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-5">
              <a
                href="tel:919084206664"
                className="bg-orange-500 hover:bg-orange-600 text-slate-900 px-8 py-4 rounded-2xl text-lg font-semibold shadow-2xl transition flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Call Now
              </a>

              <a
                href="https://wa.me/919084206664"
                target="_blank"
                className="border border-orange-500 bg-white/30 hover:bg-orange-500 px-8 py-4 rounded-2xl text-lg font-semibold transition flex items-center justify-center gap-2"
              >
                WhatsApp Inquiry
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-5">
              <div className="bg-white/90 backdrop-blur border border-slate-200 shadow-xl rounded-2xl p-5">
                <div className="text-3xl font-bold text-orange-500">500+</div>
                <div className="text-zinc-400 mt-1">Projects Completed</div>
              </div>

              <div className="bg-white/70 backdrop-blur border border-slate-200 rounded-2xl p-5">
                <div className="text-3xl font-bold text-orange-500">24/7</div>
                <div className="text-zinc-400 mt-1">Emergency Service</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/welding-hero.jpg"
              alt="Welding Work"
              className="rounded-[40px] shadow-2xl border-4 border-orange-500/40 object-cover h-[650px] w-full"
            />

            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white px-6 py-5 rounded-3xl shadow-2xl font-bold text-lg">
              WELEXPERT Welding Services
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Main Gate Fabrication",
                desc: "Strong and stylish custom iron gates for homes and shops.",
              },
              {
                title: "Window Grill Work",
                desc: "Modern grill welding with durable finishing.",
              },
              {
                title: "Tin Shed Installation",
                desc: "Roof shed and commercial tin shed fabrication.",
              },
              {
                title: "Stair Railing",
                desc: "Steel railings for homes, offices, and buildings.",
              },
              {
                title: "Doorstep Welding",
                desc: "On-site welding service available at your location.",
              },
              {
                title: "Emergency Repair",
                desc: "Fast welding support for urgent repair work.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-orange-500 hover:-translate-y-2 transition duration-300 shadow-2xl"
              >
                <h3 className="text-2xl font-semibold mb-4 text-orange-500">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg">
            {[
              "Experienced Welding Team",
              "Affordable Pricing",
              "Fast On-Site Service",
              "Strong Material Quality",
              "Same Day Emergency Support",
              "Professional Finishing",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-slate-200"
              >
                ✓ {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Recent Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Sliding Gate",
                image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Steel Grill",
                image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Tin Shed",
                image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Modern Railing",
                image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Doorstep Welding",
                image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Custom Fabrication",
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl border border-slate-200 group h-72 shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>

                <div className="absolute bottom-6 left-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14">
            Customer Reviews
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Very fast welding service. Gate work quality was excellent.",
              "Affordable price and professional finishing.",
              "Emergency welding work done same day. Highly recommended.",
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-3xl p-8"
              >
                <p className="text-slate-600">“{review}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">
            Contact WELEXPERT Today
          </h2>

          <p className="text-xl text-slate-600 mb-10">
            Civil Lines, Bareilly • Gate, Grill, Tin Shed & Emergency Welding Services.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a
              href="tel:919084206664"
              className="bg-orange-500 hover:bg-orange-600 text-slate-900 px-8 py-4 rounded-2xl text-lg font-semibold transition"
            >
              📞 Call Now
            </a>

            <a
              href="https://wa.me/919084206664"
              target="_blank"
              className="border border-orange-500 hover:bg-orange-500 px-8 py-4 rounded-2xl text-lg font-semibold transition"
            >
              💬 WhatsApp Inquiry
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-8 text-left">
            <form className="grid gap-5">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-slate-100 border border-slate-200 rounded-xl px-5 py-4 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="bg-slate-100 border border-slate-200 rounded-xl px-5 py-4 outline-none"
              />

              <textarea
                placeholder="Describe Your Work"
                rows={5}
                className="bg-slate-100 border border-slate-200 rounded-xl px-5 py-4 outline-none"
              ></textarea>

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl text-lg font-semibold transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Sticky WhatsApp */}
      <a
        href="https://wa.me/919084206664"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-slate-900 px-6 py-4 rounded-full shadow-2xl text-lg font-bold z-50"
      >
        WhatsApp
      </a>
    </div>
  );
}
