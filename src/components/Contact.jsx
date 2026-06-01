import { useState } from "react";

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Santa Cruz de la Sierra, Bolivia",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "+591 (numero de contacto)",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "info@agrolink.com.bo",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Lun - Vie: 8:00 - 18:00",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "WhatsApp disponible",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    email: "",
    animales: "",
    mensaje: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Gracias por tu consulta. Te contactaremos pronto.");
  };

  const inputClass =
    "w-full bg-[#F9F7F4] border border-orange-100 rounded-xl px-4 py-3 font-body text-[#1C0A00] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all duration-200 text-sm";

  return (
    <section id="contacto" className="py-24 bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1C0A00] mb-4">
            Listo para identificar tu hato
          </h2>
          <p className="font-body text-[#3D1A00] text-lg">
            Solicita tu cotización sin compromiso
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left — contact info */}
          <div className="space-y-4">
            {contactInfo.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-orange-50 hover:border-[#F97316] transition-colors duration-200 card-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF4ED] text-[#F97316] flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <span className="font-body font-medium text-[#1C0A00]">{item.label}</span>
              </div>
            ))}

            {/* Cattle image */}
            <div className="mt-6 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/ganado-con-aretes.jpeg"
                alt="Ganado bovino identificado con aretes RFID"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-orange-100">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-body text-sm font-semibold text-[#1C0A00] mb-1.5">
                  Nombre completo
                </label>
                <input
                  name="nombre"
                  type="text"
                  placeholder="Juan Pérez"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-sm font-semibold text-[#1C0A00] mb-1.5">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    name="telefono"
                    type="tel"
                    placeholder="+591 7XXXXXXX"
                    value={form.telefono}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-body text-sm font-semibold text-[#1C0A00] mb-1.5">
                    Número de animales
                  </label>
                  <input
                    name="animales"
                    type="number"
                    placeholder="Ej. 500"
                    value={form.animales}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block font-body text-sm font-semibold text-[#1C0A00] mb-1.5">
                  Correo electrónico
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-body text-sm font-semibold text-[#1C0A00] mb-1.5">
                  Mensaje / Consulta
                </label>
                <textarea
                  name="mensaje"
                  rows={4}
                  placeholder="Cuéntanos sobre tu finca y qué necesitas..."
                  value={form.mensaje}
                  onChange={handleChange}
                  className={inputClass + " resize-none"}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-body font-bold text-lg py-4 rounded-full shadow-xl hover:shadow-orange-200 transition-all duration-200 mt-2"
              >
                Solicitar Cotización &#8594;
              </button>

              <p className="font-body text-xs text-gray-400 text-center pt-2">
                También puedes escribirnos por WhatsApp para atención inmediata.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
