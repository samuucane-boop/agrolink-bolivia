import { useEffect, useRef, useState } from "react";

function CountUp({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("es-BO")}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 5000, suffix: "+", label: "Aretes vendidos", prefix: "" },
  { value: null, label: "Certificación int.", text: "ISO 11784/11785" },
  { value: 99.8, suffix: "%", label: "Tasa de lectura", isDecimal: true },
  { value: 10, suffix: "+ Años", label: "Vida útil" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#1C0A00] py-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-[#1C0A00] px-8 py-10 text-center"
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-[#F97316] mb-2">
                {s.text ? (
                  s.text
                ) : s.isDecimal ? (
                  <span>99.8%</span>
                ) : (
                  <>
                    {s.prefix}
                    <CountUp end={s.value} suffix={s.suffix} />
                  </>
                )}
              </div>
              <div className="font-body text-white/60 text-sm font-medium tracking-wide uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
