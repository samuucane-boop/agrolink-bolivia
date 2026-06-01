import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setTimeout(() => el.classList.add("visible"), 100);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#FFFBF5] dot-pattern grain-overlay pt-20">
      {/* Gradient blobs */}
      <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-orange-200 opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-yellow-200 opacity-15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-12 items-center w-full py-20">
        {/* Left — 60% */}
        <div ref={ref} className="md:col-span-3 fade-section">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-[pulseDot_2s_ease-in-out_infinite]" />
            <span className="text-sm font-body font-medium text-[#F97316]">
              Tecnología RFID &bull; Santa Cruz, Bolivia
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-[#1C0A00] leading-tight mb-6">
            El chip que<br />
            identifica a tu<br />
            <span className="text-[#F97316]">ganado para</span><br />
            siempre
          </h1>

          {/* Subheading */}
          <p className="font-body text-lg text-[#3D1A00] max-w-xl mb-10 leading-relaxed">
            Arete electrónico RFID para bovinos. Un número único, una identidad permanente.
            Control total de tu hato ganadero con tecnología de punta.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white font-body font-semibold text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-orange-300 transition-all duration-200"
            >
              Quiero mi Arete RFID
              <span className="text-xl">&#8594;</span>
            </a>
            <a
              href="#beneficios"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#F97316] text-[#F97316] hover:bg-orange-50 font-body font-semibold text-lg px-8 py-4 rounded-full transition-all duration-200"
            >
              Como funciona
            </a>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap gap-6">
            {[
              "Envio a toda Bolivia",
              "Garantia incluida",
              "Soporte tecnico",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F97316] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="font-body text-sm font-medium text-[#3D1A00]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — 40% */}
        <div className="md:col-span-2 relative flex justify-center">
          {/* Floating badge top-right */}
          <div className="absolute -top-4 right-0 z-20 bg-[#F97316] text-white font-body font-bold text-sm px-4 py-2 rounded-full shadow-lg">
            99.8% Retención
          </div>

          {/* Product card with float animation */}
          <div className="relative animate-[float_3s_ease-in-out_infinite] bg-[#FFF9F0] rounded-3xl p-8 shadow-2xl border border-orange-100 max-w-sm w-full">
            <img
              src="/arete-rfid-amarillo.jpeg"
              alt="Arete RFID para ganado bovino"
              className="w-full h-64 object-contain"
            />

            {/* Floating mini-card bottom-left */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-orange-100 z-20">
              <p className="font-body text-xs font-medium text-gray-500 mb-0.5">Lectura RFID</p>
              <p className="font-body text-lg font-bold text-[#1C0A00]">Instantánea</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
