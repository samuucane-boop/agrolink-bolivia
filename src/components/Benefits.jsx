import { useEffect, useRef } from "react";

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Lectura Instantánea",
    desc: "Identifica a tus animales en fracción de segundo, sin necesidad de ver el número físico.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Trazabilidad Total",
    desc: "Un código único por animal. Historial médico, reproductivo y productivo en un solo registro.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Máxima Retención",
    desc: "Diseñado para el campo duro. Calor, barro y movimiento no afectan su funcionamiento.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Norma Internacional",
    desc: "Cumple ISO 11784/11785 — estándar de exportación bovina requerido a nivel internacional.",
  },
];

export default function Benefits() {
  const refs = useRef([]);

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add("visible"), i * 120);
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section id="beneficios" className="bg-[#F9F7F4]">
      {/* Atmospheric image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src="/ganado-con-aretes.jpeg"
          alt="Ganado bovino con aretes RFID AgroLink"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C0A00] via-[#1C0A00]/40 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 text-center px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Por qué el Arete RFID de AgroLink
          </h2>
          <p className="font-body text-white/80 text-lg">
            Tecnología que protege tu inversión ganadera
          </p>
          <p className="font-body text-orange-300 text-sm mt-1 font-medium">
            Santa Cruz, Bolivia — en el campo, cada animal cuenta.
          </p>
        </div>
      </div>

      {/* Benefits cards */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              ref={(el) => (refs.current[i] = el)}
              className="fade-section bg-white rounded-2xl p-6 shadow-md border border-orange-50 card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FFF4ED] text-[#F97316] flex items-center justify-center mb-4">
                {b.icon}
              </div>
              <h3 className="font-heading text-lg font-bold text-[#1C0A00] mb-2">{b.title}</h3>
              <p className="font-body text-sm text-[#3D1A00] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
