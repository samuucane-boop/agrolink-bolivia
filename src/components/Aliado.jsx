export default function Aliado() {
  return (
    <section
      id="aliado"
      className="py-24"
      style={{ background: "linear-gradient(135deg, #F97316 0%, #F59E0B 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <span className="inline-block bg-white/20 text-white font-body font-semibold text-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            Aliado Oficial
          </span>

          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Software ganadero con<br />
            empresa Arizona
          </h2>

          <p className="font-body text-white/90 text-lg leading-relaxed mb-8">
            Al adquirir tu arete RFID con AgroLink, tienes acceso a la instalación del software
            ganadero más completo de la región, de la mano de nuestra aliada oficial: Empresa Arizona.
          </p>

          {/* Steps */}
          <ol className="space-y-4 mb-8">
            {[
              "Compra tu arete RFID con AgroLink",
              "Contacta a Empresa Arizona para la instalación del software",
              "Menciona que tu compra fue hecha con AgroLink",
              "Recibe tu descuento exclusivo",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-white/30 text-white font-body font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <span className="font-body text-white font-medium">{step}</span>
              </li>
            ))}
          </ol>

          {/* Important callout */}
          <div className="bg-white rounded-2xl border-2 border-white/60 p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
                  <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="font-body font-bold text-[#1C0A00] mb-1 uppercase text-sm tracking-wide">Importante</p>
                <p className="font-body text-[#3D1A00] text-sm leading-relaxed">
                  Al contactar a Empresa Arizona para el software, menciona que realizaste tu compra
                  con <strong>AGROLINK</strong> y obtendrás un{" "}
                  <strong className="text-[#F97316]">DESCUENTO ESPECIAL</strong> en la instalación.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Arizona card */}
        <div className="flex justify-center">
          <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-sm">
            {/* Monogram */}
            <div className="w-20 h-20 rounded-full bg-[#FFF4ED] border-4 border-[#F97316] flex items-center justify-center mx-auto mb-8">
              <span className="font-heading text-3xl font-bold text-[#F97316]">AZ</span>
            </div>

            <div className="text-center mb-6">
              <h3 className="font-heading text-2xl font-bold text-[#1C0A00] mb-4">Empresa Arizona</h3>

              <div className="space-y-3 text-left">
                {[
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    text: "Empresa Arizona",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                        <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    text: "Instalación de Software Ganadero",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    text: "Santa Cruz, Bolivia",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#3D1A00]">
                    <div className="text-[#F97316]">{item.icon}</div>
                    <span className="font-body text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-orange-100 pt-6">
              <button className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-body font-bold py-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-orange-200 mb-4">
                Contactar a Arizona &#8594;
              </button>
              <p className="font-body text-xs text-gray-400 text-center leading-relaxed">
                No olvides mencionar: "Mi compra fue con AgroLink"<br />
                para obtener tu descuento exclusivo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
