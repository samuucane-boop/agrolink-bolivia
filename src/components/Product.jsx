import { useEffect, useRef } from "react";

const features = [
  "Tecnología RFID de radiofrecuencia",
  "Número único ISO 11784/11785",
  "Alta retención — no se cae",
  "Resistente al agua, calor y golpes",
  "Compatible con lectores portátiles y fijos",
  "Aplicación rápida y segura",
  "Duración: toda la vida productiva del animal",
];

const specs = [
  { icon: "📡", label: "Tecnología", value: "RFID / FDX-B" },
  { icon: "🏷", label: "Estándar", value: "ISO 11784 / 11785" },
  { icon: "💧", label: "Resistencia", value: "IP68 Waterproof" },
  { icon: "⚡", label: "Lectura", value: "< 0.1 segundos" },
];

export default function Product() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="producto" className="py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16 fade-section" ref={ref}>
          <span className="inline-block bg-orange-50 text-[#F97316] font-body font-semibold text-sm px-4 py-2 rounded-full mb-4 border border-orange-200">
            Un solo producto. La mejor solución.
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1C0A00] mb-4">
            El Único Producto que Necesitas
          </h2>
          <p className="font-body text-[#3D1A00] text-lg max-w-2xl mx-auto">
            El Arete Electrónico RFID para Bovinos de AgroLink
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left — Images */}
          <div className="space-y-4">
            <div className="bg-[#FFF9F0] rounded-2xl p-8 shadow-xl border border-orange-100">
              <img
                src="/arete-rfid-amarillo.jpeg"
                alt="Arete RFID para ganado bovino AgroLink"
                className="w-full h-80 object-contain"
              />
            </div>
            <div className="bg-[#FFF9F0] rounded-2xl p-6 shadow-md border border-orange-100">
              <img
                src="/arete-rfid-amarillo.jpeg"
                alt="Detalle arete RFID bovino"
                className="w-full h-40 object-contain scale-110"
              />
            </div>
          </div>

          {/* Right — Details */}
          <div>
            <span className="inline-block bg-[#1C0A00] text-orange-300 font-body font-semibold text-xs px-3 py-1.5 rounded-full mb-4 tracking-wider uppercase">
              Arete RFID Bovino — AgroLink
            </span>

            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1C0A00] mb-6 leading-tight">
              Identificación permanente<br />
              para tu ganado
            </h2>

            <p className="font-body text-[#3D1A00] text-base leading-relaxed mb-8">
              Nuestro arete electrónico RFID es la solución definitiva para identificar y rastrear
              a cada animal de tu hato bovino. Con tecnología de radiofrecuencia (RFID), cada arete
              contiene un número único e irrepetible grabado digitalmente que dura toda la vida del animal.
            </p>

            {/* Feature list */}
            <ul className="space-y-3 mb-8">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#F97316] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="font-body text-[#1C0A00] font-medium">{f}</span>
                </li>
              ))}
            </ul>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {specs.map((s) => (
                <div key={s.label} className="bg-[#FFF4ED] rounded-xl p-4 border border-orange-100">
                  <div className="font-body text-xs font-semibold text-[#F97316] uppercase tracking-wide mb-1">
                    {s.label}
                  </div>
                  <div className="font-body text-sm font-bold text-[#1C0A00]">{s.value}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contacto"
              className="block w-full text-center bg-[#F97316] hover:bg-orange-600 text-white font-body font-bold text-lg py-4 rounded-full shadow-xl hover:shadow-orange-200 transition-all duration-200"
            >
              Solicitar Cotización Ahora &#8594;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
