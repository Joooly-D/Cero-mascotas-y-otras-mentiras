import { useEffect, useRef, useState } from "react";

const CONCEPT_ART = [
  {
    id: 1,
    title: "Concept Art — Sala Principal",
    desc: "Diseño de interiores del departamento 4B",
    color: "from-peach-200 to-rose-200",
    bg: "linear-gradient(135deg, #ffd6c0 0%, #f4b8c1 50%, #e8a4c8 100%)",
  },
  {
    id: 2,
    title: "Hoja de Personaje — Protagonista",
    desc: "Turnabout y expresiones principales",
    color: "from-lavender-200 to-purple-200",
    bg: "linear-gradient(135deg, #d4c5f9 0%, #c4b5f0 50%, #b8a9e8 100%)",
  },
  {
    id: 3,
    title: "Concept Art — Cocina",
    desc: "Paleta de color y materiales",
    color: "from-sky-200 to-blue-200",
    bg: "linear-gradient(135deg, #bde0fe 0%, #a8d5fa 50%, #93c5f0 100%)",
  },
  {
    id: 4,
    title: "Hoja de Personaje — Secundario",
    desc: "Diseño y variaciones de vestuario",
    color: "from-amber-100 to-orange-200",
    bg: "linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fecba0 100%)",
  },
  {
    id: 5,
    title: "Concept Art — Balcón",
    desc: "Iluminación y atmósfera nocturna",
    color: "from-indigo-200 to-violet-200",
    bg: "linear-gradient(135deg, #c7d2fe 0%, #c4b5fd 50%, #ddd6fe 100%)",
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function RevealSection({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Departamento4B() {
  const [activeCard, setActiveCard] = useState(0);
  const [carouselOffset, setCarouselOffset] = useState(0);

  const visibleCount = 3;
  const maxOffset = CONCEPT_ART.length - visibleCount;

  const prev = () => setCarouselOffset((o) => Math.max(0, o - 1));
  const next = () => setCarouselOffset((o) => Math.min(maxOffset, o + 1));

  return (
    <div
      style={{
        fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
        minHeight: "100vh",
        background: `
          radial-gradient(ellipse at 15% 20%, rgba(255, 183, 153, 0.45) 0%, transparent 55%),
          radial-gradient(ellipse at 85% 10%, rgba(196, 181, 253, 0.40) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 60%, rgba(147, 197, 253, 0.35) 0%, transparent 55%),
          radial-gradient(ellipse at 20% 80%, rgba(253, 186, 116, 0.30) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%, rgba(221, 214, 254, 0.25) 0%, transparent 60%),
          #faf8ff
        `,
        backgroundAttachment: "fixed",
        color: "#1a1a2e",
        overflowX: "hidden",
      }}
    >
      {/* Import Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .glass {
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.70);
          box-shadow: 0 8px 32px rgba(99, 88, 140, 0.10), 0 2px 8px rgba(255,255,255,0.8) inset;
        }

        .glass-dark {
          background: rgba(26, 26, 46, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 8px 40px rgba(0,0,0,0.25);
        }

        .card-hover {
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease;
          cursor: pointer;
        }
        .card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 24px 48px rgba(99,88,140,0.20), 0 4px 16px rgba(255,255,255,0.9) inset;
        }

        .btn-primary {
          background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #7c3aed 100%);
          color: white;
          border: none;
          border-radius: 50px;
          padding: 14px 32px;
          font-weight: 600;
          font-size: 15px;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(139,92,246,0.35);
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(139,92,246,0.50);
        }

        .nav-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: rgba(139,92,246,0.25);
          border: none; cursor: pointer;
          transition: all 0.3s ease;
        }
        .nav-dot.active {
          background: #8b5cf6;
          width: 24px; border-radius: 4px;
        }

        .table-row:nth-child(even) td {
          background: rgba(167,139,250,0.07);
        }

        @media (max-width: 768px) {
          .hero-title { font-size: clamp(2.5rem, 8vw, 4rem) !important; }
          .hero-tagline { font-size: clamp(1rem, 3.5vw, 1.25rem) !important; }
          .section-title { font-size: clamp(1.6rem, 5vw, 2.2rem) !important; }
          .carousel-grid { grid-template-columns: 1fr !important; }
          .ficha-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ─── HERO ─── */}
      <header
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "80px 24px 60px",
          position: "relative",
        }}
      >
        {/* Floating orbs */}
        <div style={{
          position: "absolute", top: "8%", left: "5%", width: 280, height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,183,153,0.30) 0%, transparent 70%)",
          filter: "blur(40px)", pointerEvents: "none",
          animation: "float1 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", top: "15%", right: "8%", width: 220, height: 220,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,181,253,0.35) 0%, transparent 70%)",
          filter: "blur(35px)", pointerEvents: "none",
          animation: "float2 10s ease-in-out infinite",
        }} />
        <style>{`
          @keyframes float1 { 0%,100%{transform:translateY(0) translateX(0)} 50%{transform:translateY(-20px) translateX(10px)} }
          @keyframes float2 { 0%,100%{transform:translateY(0) translateX(0)} 50%{transform:translateY(15px) translateX(-12px)} }
          @keyframes float3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        `}</style>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 780 }}>
          <div className="glass" style={{
            display: "inline-block", borderRadius: 100, padding: "6px 20px",
            marginBottom: 28, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "#8b5cf6",
          }}>
            Cortometraje Animado · 2026
          </div>

          <h1
            className="hero-title"
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: "clamp(3.5rem, 10vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: 24,
              background: "linear-gradient(135deg, #1a1a2e 0%, #44337a 40%, #8b5cf6 75%, #c084fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Departamento 4B
          </h1>

          <p
            className="hero-tagline"
            style={{
              fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
              fontWeight: 300,
              letterSpacing: "0.04em",
              color: "#6b5b95",
              marginBottom: 48,
              fontStyle: "italic",
            }}
          >
            "Donde el caos encuentra un hogar"
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              className="btn-primary"
              onClick={() => document.getElementById("video")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver el cortometraje
            </button>
            <button
              className="glass"
              style={{
                borderRadius: 50, padding: "14px 32px", fontWeight: 600,
                fontSize: 15, cursor: "pointer", color: "#6b5b95", letterSpacing: "0.02em",
                transition: "all 0.3s ease",
              }}
              onClick={() => document.getElementById("sinopsis")?.scrollIntoView({ behavior: "smooth" })}
            >
              Conoce más
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          color: "#a78bfa", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em",
          animation: "float3 2.5s ease-in-out infinite",
        }}>
          <span style={{ textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #a78bfa, transparent)" }} />
        </div>
      </header>

      {/* ─── SINOPSIS ─── */}
      <section id="sinopsis" style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
        <RevealSection>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 40, height: 2, background: "linear-gradient(to right, #a78bfa, transparent)" }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#a78bfa" }}>
              Sinopsis
            </span>
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800, letterSpacing: "-0.02em",
              marginBottom: 32, color: "#1a1a2e",
            }}
          >
            Una historia de caos,<br />
            <span style={{ color: "#8b5cf6" }}>vínculos y hogar</span>
          </h2>
        </RevealSection>

        <RevealSection delay={150}>
          <div className="glass" style={{ borderRadius: 24, padding: "40px 48px" }}>
            <p style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)", lineHeight: 1.9,
              color: "#3d3560", fontWeight: 400, marginBottom: 24,
            }}>
              En el caótico <strong>Departamento 4B</strong>, cuatro personajes completamente distintos
              se ven obligados a compartir un espacio que nunca imaginaron llamar hogar.
              Entre malentendidos, rutinas chocantes y pequeños momentos de conexión inesperada,
              descubren que la convivencia no es cuestión de compatibilidad, sino de voluntad.
            </p>
            <p style={{
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)", lineHeight: 1.85,
              color: "#5a5080", fontWeight: 300,
            }}>
              Un cortometraje animado que celebra la diversidad, los lazos que nacen del accidente
              y la magia que surge cuando el desorden se convierte en comunidad.
            </p>
          </div>
        </RevealSection>
      </section>

      {/* ─── VIDEO ─── */}
      <section id="video" style={{ padding: "60px 24px 100px", maxWidth: 960, margin: "0 auto" }}>
        <RevealSection>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 40, height: 2, background: "linear-gradient(to right, #a78bfa, transparent)" }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#a78bfa" }}>
              El cortometraje
            </span>
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800, letterSpacing: "-0.02em",
              marginBottom: 40, color: "#1a1a2e",
            }}
          >
            Míralo completo
          </h2>
        </RevealSection>

        <RevealSection delay={100}>
          <div
            className="glass"
            style={{
              borderRadius: 28,
              overflow: "hidden",
              padding: 8,
              boxShadow: "0 32px 80px rgba(99,88,140,0.20), 0 2px 8px rgba(255,255,255,0.9) inset",
            }}
          >
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                borderRadius: 22,
                overflow: "hidden",
                background: "linear-gradient(135deg, #e0d4f9 0%, #d4e8fd 100%)",
              }}
            >
              <iframe
                style={{
                  position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                  border: "none",
                }}
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1&color=white"
                title="Departamento 4B — Cortometraje Animado"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ─── GALERÍA / CARRUSEL ─── */}
      <section id="galeria" style={{ padding: "60px 0 100px", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <RevealSection>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div style={{ width: 40, height: 2, background: "linear-gradient(to right, #a78bfa, transparent)" }} />
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#a78bfa" }}>
                Galería
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 20 }}>
              <h2
                className="section-title"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 800, letterSpacing: "-0.02em", color: "#1a1a2e",
                }}
              >
                Concept Art &amp;<br />
                <span style={{ color: "#8b5cf6" }}>Hojas de personaje</span>
              </h2>

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={prev}
                  disabled={carouselOffset === 0}
                  style={{
                    width: 48, height: 48, borderRadius: "50%",
                    background: carouselOffset === 0 ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.75)",
                    backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.7)",
                    cursor: carouselOffset === 0 ? "not-allowed" : "pointer",
                    fontSize: 20, color: carouselOffset === 0 ? "#c4b5f0" : "#7c3aed",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 16px rgba(99,88,140,0.12)",
                  }}
                >
                  ←
                </button>
                <button
                  onClick={next}
                  disabled={carouselOffset >= maxOffset}
                  style={{
                    width: 48, height: 48, borderRadius: "50%",
                    background: carouselOffset >= maxOffset ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.75)",
                    backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.7)",
                    cursor: carouselOffset >= maxOffset ? "not-allowed" : "pointer",
                    fontSize: 20, color: carouselOffset >= maxOffset ? "#c4b5f0" : "#7c3aed",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 16px rgba(99,88,140,0.12)",
                  }}
                >
                  →
                </button>
              </div>
            </div>
          </RevealSection>

          {/* Carousel track */}
          <div style={{ overflow: "hidden", borderRadius: 20 }}>
            <div
              style={{
                display: "flex",
                gap: 20,
                transform: `translateX(calc(-${carouselOffset} * (calc(min(100%, 340px) + 20px))))`,
                transition: "transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {CONCEPT_ART.map((item, i) => (
                <div
                  key={item.id}
                  className="card-hover glass"
                  onClick={() => setActiveCard(i)}
                  style={{
                    minWidth: "min(100%, 340px)",
                    borderRadius: 24,
                    overflow: "hidden",
                    outline: activeCard === i ? "2px solid #a78bfa" : "none",
                    outlineOffset: 2,
                  }}
                >
                  {/* Card image area */}
                  <div
                    style={{
                      height: 220,
                      background: item.bg,
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div style={{
                      width: 80, height: 80, borderRadius: "50%",
                      background: "rgba(255,255,255,0.35)",
                      backdropFilter: "blur(10px)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 32, border: "1px solid rgba(255,255,255,0.5)",
                    }}>
                      {i % 2 === 0 ? "🏠" : "👤"}
                    </div>
                    <div style={{
                      position: "absolute", top: 16, right: 16,
                      background: "rgba(255,255,255,0.65)",
                      backdropFilter: "blur(8px)",
                      borderRadius: 100, padding: "4px 12px",
                      fontSize: 11, fontWeight: 600, color: "#6b5b95",
                      letterSpacing: "0.08em",
                    }}>
                      {i < 2 ? "Concept Art" : i < 4 ? "Personaje" : "Concept Art"}
                    </div>
                  </div>
                  {/* Card content */}
                  <div style={{ padding: "24px 28px" }}>
                    <h3 style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 16, fontWeight: 700, color: "#1a1a2e", marginBottom: 8,
                    }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 14, color: "#8474a8", lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
            {CONCEPT_ART.map((_, i) => (
              <button
                key={i}
                className={`nav-dot${carouselOffset === Math.min(i, maxOffset) ? " active" : ""}`}
                onClick={() => setCarouselOffset(Math.min(i, maxOffset))}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FICHA TÉCNICA ─── */}
      <section id="ficha" style={{ padding: "60px 24px 100px", maxWidth: 900, margin: "0 auto" }}>
        <RevealSection>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 40, height: 2, background: "linear-gradient(to right, #a78bfa, transparent)" }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#a78bfa" }}>
              Ficha técnica
            </span>
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800, letterSpacing: "-0.02em",
              marginBottom: 40, color: "#1a1a2e",
            }}
          >
            Detrás del proyecto
          </h2>
        </RevealSection>

        <RevealSection delay={100}>
          <div className="glass" style={{ borderRadius: 24, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                {[
                  { label: "Título", value: "Departamento 4B" },
                  { label: "Duración", value: "~5 minutos" },
                  { label: "Formato", value: "Cortometraje animado 2D/3D · 16:9 · 1080p" },
                  { label: "Herramientas", value: "Blender · Adobe Creative Suite · CapCut · Google AI Pro" },
                  { label: "Fecha de producción", value: "Junio 2026" },
                  { label: "Género", value: "Animación · Comedia · Drama cotidiano" },
                  { label: "Idioma", value: "Español (México)" },
                ].map((row, i) => (
                  <tr key={i} className="table-row">
                    <td
                      style={{
                        padding: "18px 28px",
                        fontWeight: 600, fontSize: 14,
                        color: "#8b5cf6", letterSpacing: "0.04em",
                        width: "35%",
                        borderBottom: "1px solid rgba(167,139,250,0.12)",
                      }}
                    >
                      {row.label}
                    </td>
                    <td
                      style={{
                        padding: "18px 28px",
                        fontSize: 15, color: "#3d3560",
                        borderBottom: "1px solid rgba(167,139,250,0.12)",
                        lineHeight: 1.6,
                      }}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>

        {/* Tool badges */}
        <RevealSection delay={200}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            {["Blender", "Adobe Creative Suite", "CapCut", "Google AI Pro"].map((tool) => (
              <div
                key={tool}
                className="glass"
                style={{
                  borderRadius: 100, padding: "10px 22px",
                  fontSize: 13, fontWeight: 600, color: "#6b5b95",
                  letterSpacing: "0.04em",
                }}
              >
                {tool}
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* ─── FOOTER / CRÉDITOS ─── */}
      <footer
        className="glass-dark"
        style={{
          padding: "72px 24px 48px",
          marginTop: 40,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Title */}
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 800, letterSpacing: "-0.02em",
              marginBottom: 8,
              background: "linear-gradient(135deg, #e8d8ff 0%, #c4b5f0 50%, #93c5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Departamento 4B
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em", fontStyle: "italic" }}>
              "Donde el caos encuentra un hogar"
            </p>
          </div>

          {/* Credits grid */}
          <div
            className="footer-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 28,
              marginBottom: 52,
            }}
          >
            {/* Autor */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 20, padding: "28px 24px", textAlign: "center",
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: "linear-gradient(135deg, #a78bfa, #8b5cf6)",
                margin: "0 auto 16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22,
              }}>✦</div>
              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#a78bfa", marginBottom: 8 }}>
                Autora
              </p>
              <p style={{ fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.90)", lineHeight: 1.4 }}>
                Joaly Dalidai<br />Hernandez Baeza
              </p>
            </div>

            {/* Asesor */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 20, padding: "28px 24px", textAlign: "center",
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: "linear-gradient(135deg, #93c5fd, #60a5fa)",
                margin: "0 auto 16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22,
              }}>◈</div>
              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 8 }}>
                Asesor
              </p>
              <p style={{ fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.90)", lineHeight: 1.4 }}>
                César Octavio<br />Guerra Guerrero
              </p>
            </div>

            {/* Logo UNACAR */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px dashed rgba(255,255,255,0.20)",
                borderRadius: 20, padding: "28px 24px",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 12,
              }}
            >
              <div style={{
                width: 80, height: 80, borderRadius: 16,
                background: "rgba(255,255,255,0.08)",
                border: "1px dashed rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexDirection: "column", gap: 4,
              }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.30)", letterSpacing: "0.06em" }}>LOGO</div>
              </div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em" }}>
                UNACAR
              </p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", textAlign: "center" }}>
                Universidad Autónoma del Carmen
              </p>
            </div>

            {/* Logo IDM */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px dashed rgba(255,255,255,0.20)",
                borderRadius: 20, padding: "28px 24px",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 12,
              }}
            >
              <div style={{
                width: 80, height: 80, borderRadius: 16,
                background: "rgba(255,255,255,0.08)",
                border: "1px dashed rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexDirection: "column", gap: 4,
              }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.30)", letterSpacing: "0.06em" }}>LOGO</div>
              </div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em" }}>
                IDM
              </p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", textAlign: "center" }}>
                Ingeniería en Desarrollo Multimedia
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 32 }} />

          {/* Bottom bar */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 12,
          }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.30)" }}>
              © 2026 Departamento 4B · UNACAR · IDM
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", fontStyle: "italic" }}>
              Proyecto de titulación · Junio 2026
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
