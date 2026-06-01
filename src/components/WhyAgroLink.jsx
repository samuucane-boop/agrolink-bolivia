const whyCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
        <path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Entrega en Santa Cruz",
    desc: "Stock disponible para entrega inmediata en todo el oriente boliviano.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Mejor Precio del Mercado",
    desc: "Precios competitivos con descuentos especiales por volumen para ganaderos.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
        <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Soporte Personalizado",
    desc: "Te asesoramos desde la compra hasta la configuración del sistema de tu finca.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Producto Certificado",
    desc: "Aretes con certificación ISO y garantía de funcionamiento incluida.",
  },
];

export default function WhyAgroLink() {
  return (
    <section id="nosotros" className="py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1C0A00] mb-4">
            Por qué elegir AgroLink
          </h2>
          <p className="font-body text-[#3D1A00] text-lg">
            Somos tu aliado ganadero en Santa Cruz, Bolivia
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {whyCards.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-2xl p-8 shadow-md border border-orange-100 card-hover flex gap-5 items-start"
            >
              <div className="w-14 h-14 rounded-xl bg-[#FFF4ED] text-[#F97316] flex items-center justify-center flex-shrink-0">
                {c.icon}
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-[#1C0A00] mb-1">{c.title}</h3>
                <p className="font-body text-sm text-[#3D1A00] leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Location card */}
        <div className="bg-[#F97316] rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 text-white shadow-xl">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-8 h-8">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold mb-1">
              Ubicados en Santa Cruz de la Sierra, Bolivia
            </h3>
            <p className="font-body text-white/90 text-sm">
              Servicio y distribución en todo el oriente boliviano. Entrega directa a tu finca.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
