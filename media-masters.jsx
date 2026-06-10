import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const COLORS = {
  bg: "#080808",
  gold: "#C8A96E",
  goldLight: "#E8C88A",
  goldDark: "#8A6A30",
  cream: "#F0E8D8",
  creamMuted: "#B8A888",
  red: "#C0392B",
  white: "#FFFFFF",
};

const SERVICES = [
  { num: "01", name: "Brand Strategy", desc: "We craft data-backed brand narratives that position you where your audience already looks. Market research, positioning, messaging — all aligned." },
  { num: "02", name: "Content Production", desc: "High-impact video, photography, and editorial content produced end-to-end. From concept to final cut, every frame is intentional." },
  { num: "03", name: "Digital Advertising", desc: "Performance campaigns across Meta, Google, TikTok, and beyond. We don't just run ads — we engineer conversion machines." },
  { num: "04", name: "Social Media", desc: "Community building, content calendars, and engagement strategy. We turn followers into loyal advocates for your brand." },
  { num: "05", name: "PR & Influence", desc: "Earned media, press placements, and influencer partnerships that build authority and trust in your industry." },
];

const PROJECTS = [
  {
    num: "01",
    category: "Brand Strategy",
    name: "Apex Collective",
    col1img1: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    col1img2: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
    col2img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
  },
  {
    num: "02",
    category: "Content Production",
    name: "Lumina Studios",
    col1img1: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=600&q=80",
    col1img2: "https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?w=600&q=80",
    col2img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
  },
  {
    num: "03",
    category: "Digital Advertising",
    name: "Vanta Commerce",
    col1img1: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80",
    col1img2: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    col2img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
];

const STATS = [
  { value: "200+", label: "Brands Scaled" },
  { value: "$2B+", label: "Revenue Generated" },
  { value: "98%", label: "Client Retention" },
  { value: "12", label: "Years Dominating" },
];

const MARQUEE_WORDS = ["Strategy", "•", "Content", "•", "Growth", "•", "Media", "•", "Brand", "•", "Vision", "•", "Impact", "•", "Results", "•"];

function FadeIn({ children, delay = 0, y = 30, x = 0, duration = 0.75 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ContactButton({ label = "Start a Project" }) {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #1a0a00 0%, #8A6A30 30%, #C8A96E 60%, #8A4020 100%)",
        outline: "2px solid rgba(200,169,110,0.6)",
        outlineOffset: "-3px",
        boxShadow: "0 4px 20px rgba(200,169,110,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
        borderRadius: "9999px",
        border: "none",
        cursor: "pointer",
        color: "#fff",
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 700,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        fontSize: "clamp(0.7rem, 1.2vw, 0.9rem)",
        padding: "clamp(10px, 1.2vw, 16px) clamp(24px, 3vw, 48px)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(200,169,110,0.35), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(200,169,110,0.2), inset 0 1px 0 rgba(255,255,255,0.1)"; }}
    >
      {label}
    </button>
  );
}

function MarqueeRow({ reverse = false }) {
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div style={{ overflow: "hidden", display: "flex", borderTop: "1px solid rgba(200,169,110,0.15)", borderBottom: "1px solid rgba(200,169,110,0.15)", padding: "20px 0" }}>
      <motion.div
        animate={{ x: reverse ? ["0%", "33.333%"] : ["0%", "-33.333%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: "clamp(24px, 4vw, 60px)", whiteSpace: "nowrap", willChange: "transform" }}
      >
        {words.map((w, i) => (
          <span key={i} style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: w === "•" ? 400 : 600,
            fontSize: "clamp(1.1rem, 2.5vw, 2rem)",
            color: w === "•" ? COLORS.goldDark : COLORS.creamMuted,
            letterSpacing: w === "•" ? 0 : "0.12em",
            textTransform: "uppercase",
          }}>{w}</span>
        ))}
      </motion.div>
    </div>
  );
}

function AnimatedCharText({ text, style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.2"] });
  const chars = text.split("");
  return (
    <p ref={ref} style={{ position: "relative", ...style }}>
      {chars.map((char, i) => {
        const start = i / chars.length;
        const end = (i + 1) / chars.length;
        return (
          <AnimatedChar key={i} char={char} progress={scrollYProgress} start={start} end={end} />
        );
      })}
    </p>
  );
}

function AnimatedChar({ char, progress, start, end }) {
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span style={{ opacity: 0 }}>{char === " " ? "\u00A0" : char}</span>
      <motion.span style={{ opacity, position: "absolute", left: 0, top: 0 }}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

function ProjectCard({ project, index, total }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start start", "end start"] });
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const springScale = useSpring(scale, { stiffness: 150, damping: 30 });

  return (
    <div ref={cardRef} style={{ height: "90vh", display: "flex", alignItems: "flex-start" }}>
      <motion.div
        style={{
          scale: springScale,
          position: "sticky",
          top: `${80 + index * 24}px`,
          width: "100%",
          borderRadius: "clamp(24px, 4vw, 50px)",
          border: "1px solid rgba(200,169,110,0.3)",
          background: "linear-gradient(160deg, #0e0a06 0%, #080808 60%)",
          padding: "clamp(16px, 3vw, 32px)",
          boxSizing: "border-box",
          willChange: "transform",
        }}
      >
        {/* Top row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "clamp(16px, 2.5vw, 28px)", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "clamp(12px, 2vw, 24px)" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: "clamp(3rem, 8vw, 9rem)", color: "rgba(200,169,110,0.2)", lineHeight: 1, letterSpacing: "-0.03em" }}>{project.num}</span>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(0.7rem, 1.2vw, 1rem)", color: COLORS.goldDark, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{project.category}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: "clamp(1.4rem, 3.5vw, 3.5rem)", color: COLORS.cream, lineHeight: 1, letterSpacing: "-0.01em" }}>{project.name}</div>
            </div>
          </div>
          <button style={{
            borderRadius: "9999px", border: "1px solid rgba(200,169,110,0.5)", background: "transparent",
            color: COLORS.creamMuted, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600,
            letterSpacing: "0.15em", textTransform: "uppercase", fontSize: "clamp(0.65rem, 1vw, 0.85rem)",
            padding: "clamp(8px, 1vw, 12px) clamp(20px, 2.5vw, 36px)", cursor: "pointer",
            transition: "all 0.2s",
          }}>View Project</button>
        </div>

        {/* Image grid */}
        <div style={{ display: "flex", gap: "clamp(8px, 1.5vw, 16px)", height: "clamp(260px, 42vw, 520px)" }}>
          {/* Left col - 40% */}
          <div style={{ width: "40%", display: "flex", flexDirection: "column", gap: "clamp(6px, 1vw, 12px)" }}>
            <div style={{ flex: "0 0 42%", borderRadius: "clamp(12px, 2vw, 28px)", overflow: "hidden" }}>
              <img src={project.col1img1} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
            </div>
            <div style={{ flex: 1, borderRadius: "clamp(12px, 2vw, 28px)", overflow: "hidden" }}>
              <img src={project.col1img2} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
            </div>
          </div>
          {/* Right col - 60% */}
          <div style={{ width: "60%", borderRadius: "clamp(12px, 2vw, 28px)", overflow: "hidden" }}>
            <img src={project.col2img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Barlow+Condensed:wght@300;400;500;600;700;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #080808; font-family: 'Barlow Condensed', sans-serif; overflow-x: hidden; }
        .gold-heading {
          background: linear-gradient(170deg, #6a5030 0%, #C8A96E 40%, #F0E0B0 65%, #C8A96E 85%, #8A6A30 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #3a2a10; border-radius: 3px; }
      `}</style>

      <div style={{ background: COLORS.bg, overflowX: "clip" }}>

        {/* ── HERO ── */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative", overflowX: "clip" }}>

          {/* Film grain overlay */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            opacity: 0.4,
          }} />

          {/* Radial glow */}
          <div style={{
            position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
            width: "clamp(400px, 80vw, 900px)", height: "clamp(300px, 60vh, 600px)",
            background: "radial-gradient(ellipse, rgba(200,169,110,0.06) 0%, transparent 70%)",
            pointerEvents: "none", zIndex: 0,
          }} />

          {/* Navbar */}
          <FadeIn delay={0} y={-20}>
            <nav style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "clamp(16px, 2.5vw, 28px) clamp(20px, 5vw, 60px)",
              position: "relative", zIndex: 10,
              background: scrolled ? "rgba(8,8,8,0.9)" : "transparent",
              backdropFilter: scrolled ? "blur(12px)" : "none",
              transition: "background 0.3s, backdrop-filter 0.3s",
            }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700, fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
                color: COLORS.gold, letterSpacing: "0.08em",
              }}>
                THE MEDIA<span style={{ color: COLORS.creamMuted }}> MASTERS</span>
              </div>
              <div style={{ display: "flex", gap: "clamp(16px, 3vw, 48px)" }}>
                {["Work", "Services", "About", "Contact"].map(link => (
                  <a key={link} href="#" style={{
                    color: COLORS.creamMuted, textDecoration: "none",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 500, fontSize: "clamp(0.75rem, 1.2vw, 1rem)",
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => e.target.style.color = COLORS.gold}
                    onMouseLeave={e => e.target.style.color = COLORS.creamMuted}
                  >{link}</a>
                ))}
              </div>
            </nav>
          </FadeIn>

          {/* Hero content */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(20px, 5vw, 60px) clamp(32px, 5vw, 60px)", position: "relative", zIndex: 5 }}>

            {/* Big heading */}
            <div style={{ overflow: "hidden", marginBottom: "clamp(16px, 2.5vw, 28px)" }}>
              <FadeIn delay={0.15} y={60}>
                <h1 className="gold-heading" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 700,
                  fontSize: "clamp(4.5rem, 16vw, 18rem)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.03em",
                  whiteSpace: "nowrap",
                  textTransform: "uppercase",
                }}>The Media<br /><em style={{ fontStyle: "italic", fontWeight: 300 }}>Masters</em></h1>
              </FadeIn>
            </div>

            {/* Bottom bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
              <FadeIn delay={0.3} y={20}>
                <p style={{
                  color: COLORS.creamMuted, fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 300, fontSize: "clamp(0.8rem, 1.5vw, 1.2rem)",
                  letterSpacing: "0.1em", textTransform: "uppercase", lineHeight: 1.6,
                  maxWidth: "clamp(200px, 30vw, 380px)",
                }}>
                  We engineer unforgettable brands,<br />dominate media landscapes, and<br />turn audiences into revenue.
                </p>
              </FadeIn>
              <FadeIn delay={0.5} y={20}>
                <ContactButton />
              </FadeIn>
            </div>
          </div>

          {/* Scroll indicator */}
          <FadeIn delay={1} y={0}>
            <div style={{ textAlign: "center", padding: "20px 0", position: "relative", zIndex: 5 }}>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ display: "inline-block", color: "rgba(200,169,110,0.4)", fontSize: 24 }}
              >↓</motion.div>
            </div>
          </FadeIn>
        </section>

        {/* ── MARQUEE ── */}
        <section style={{ background: COLORS.bg, padding: "clamp(32px, 5vw, 60px) 0 0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <MarqueeRow reverse={false} />
            <MarqueeRow reverse={true} />
          </div>
        </section>

        {/* ── STATS BAR ── */}
        <section style={{ padding: "clamp(48px, 8vw, 100px) clamp(20px, 5vw, 60px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "clamp(24px, 4vw, 48px)" }}>
            {STATS.map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1} y={20}>
                <div style={{ textAlign: "center", borderLeft: i > 0 ? "1px solid rgba(200,169,110,0.15)" : "none", padding: "0 clamp(12px, 2vw, 24px)" }}>
                  <div className="gold-heading" style={{
                    fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
                    fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}>{stat.value}</div>
                  <div style={{ color: COLORS.creamMuted, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: "clamp(0.7rem, 1.2vw, 1rem)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8 }}>{stat.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 60px)", position: "relative", textAlign: "center" }}>

          {/* Decorative corner elements */}
          <div style={{ position: "absolute", top: "8%", left: "4%", fontSize: "clamp(2rem, 5vw, 5rem)", color: "rgba(200,169,110,0.12)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase", pointerEvents: "none" }}>
            <FadeIn delay={0.1} x={-60} y={0} duration={0.9}><span>I</span></FadeIn>
          </div>
          <div style={{ position: "absolute", top: "8%", right: "4%", fontSize: "clamp(2rem, 5vw, 5rem)", color: "rgba(200,169,110,0.12)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase", pointerEvents: "none", textAlign: "right" }}>
            <FadeIn delay={0.15} x={60} y={0} duration={0.9}><span>II</span></FadeIn>
          </div>
          <div style={{ position: "absolute", bottom: "8%", left: "4%", fontSize: "clamp(2rem, 5vw, 5rem)", color: "rgba(200,169,110,0.12)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase", pointerEvents: "none" }}>
            <FadeIn delay={0.25} x={-60} y={0} duration={0.9}><span>III</span></FadeIn>
          </div>
          <div style={{ position: "absolute", bottom: "8%", right: "4%", fontSize: "clamp(2rem, 5vw, 5rem)", color: "rgba(200,169,110,0.12)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase", pointerEvents: "none", textAlign: "right" }}>
            <FadeIn delay={0.3} x={60} y={0} duration={0.9}><span>IV</span></FadeIn>
          </div>

          <div style={{ maxWidth: 760, position: "relative", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(32px, 5vw, 56px)" }}>
            <FadeIn delay={0} y={40}>
              <h2 className="gold-heading" style={{
                fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
                fontSize: "clamp(3rem, 12vw, 10rem)", lineHeight: 0.9,
                textTransform: "uppercase", letterSpacing: "-0.02em",
              }}>About Us</h2>
            </FadeIn>

            <AnimatedCharText
              text="We are a full-service media and marketing agency obsessed with one thing: results. For over a decade, we have partnered with visionary brands across industries — building identities that resonate, campaigns that convert, and strategies that endure. We don't do ordinary. We master the extraordinary."
              style={{
                color: COLORS.cream,
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(1.1rem, 2.2vw, 1.8rem)",
                lineHeight: 1.7,
                letterSpacing: "0.01em",
                maxWidth: 680,
              }}
            />

            <FadeIn delay={0.2} y={20}>
              <ContactButton label="Work With Us" />
            </FadeIn>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section style={{
          background: COLORS.cream,
          borderRadius: "clamp(32px, 5vw, 60px) clamp(32px, 5vw, 60px) 0 0",
          padding: "clamp(48px, 8vw, 100px) clamp(20px, 5vw, 60px)",
        }}>
          <FadeIn delay={0} y={30}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
              fontSize: "clamp(3rem, 12vw, 10rem)", lineHeight: 0.9,
              textTransform: "uppercase", letterSpacing: "-0.02em",
              color: "#0e0a06", textAlign: "center",
              marginBottom: "clamp(40px, 8vw, 80px)",
            }}>Services</h2>
          </FadeIn>

          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            {SERVICES.map((s, i) => (
              <FadeIn key={i} delay={i * 0.09} y={20}>
                <div style={{
                  display: "flex", alignItems: "flex-start", gap: "clamp(16px, 3vw, 40px)",
                  borderTop: i === 0 ? "1px solid rgba(12,8,4,0.15)" : "none",
                  borderBottom: "1px solid rgba(12,8,4,0.15)",
                  padding: "clamp(24px, 4vw, 48px) 0",
                }}>
                  <span style={{
                    fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
                    fontSize: "clamp(2.5rem, 7vw, 8rem)", color: "rgba(12,8,4,0.12)",
                    lineHeight: 1, letterSpacing: "-0.03em", flexShrink: 0, minWidth: "clamp(60px, 10vw, 120px)",
                  }}>{s.num}</span>
                  <div style={{ paddingTop: "clamp(4px, 0.8vw, 10px)" }}>
                    <div style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600,
                      fontSize: "clamp(1.1rem, 2.5vw, 2.2rem)", color: "#0e0a06",
                      textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "clamp(6px, 1vw, 12px)",
                    }}>{s.name}</div>
                    <div style={{
                      fontFamily: "'Cormorant Garamond', serif", fontWeight: 400,
                      fontSize: "clamp(0.9rem, 1.6vw, 1.3rem)", color: "rgba(14,10,6,0.6)",
                      lineHeight: 1.65, maxWidth: 600,
                    }}>{s.desc}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section style={{
          background: COLORS.bg,
          borderRadius: "clamp(32px, 5vw, 60px) clamp(32px, 5vw, 60px) 0 0",
          marginTop: "clamp(-32px, -5vw, -50px)",
          padding: "clamp(48px, 8vw, 100px) clamp(20px, 5vw, 60px)",
          position: "relative", zIndex: 10,
        }}>
          <FadeIn delay={0} y={30}>
            <h2 className="gold-heading" style={{
              fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
              fontSize: "clamp(3rem, 12vw, 10rem)", lineHeight: 0.9,
              textTransform: "uppercase", letterSpacing: "-0.02em",
              textAlign: "center", marginBottom: "clamp(40px, 8vw, 80px)",
            }}>Our Work</h2>
          </FadeIn>

          <div>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={i} project={p} index={i} total={PROJECTS.length} />
            ))}
          </div>
        </section>

        {/* ── FOOTER CTA ── */}
        <section style={{
          background: "linear-gradient(170deg, #0e0a06 0%, #080808 100%)",
          padding: "clamp(80px, 12vw, 160px) clamp(20px, 5vw, 60px)",
          textAlign: "center",
          borderTop: "1px solid rgba(200,169,110,0.1)",
        }}>
          <FadeIn delay={0} y={30}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: "clamp(0.75rem, 1.2vw, 1rem)", letterSpacing: "0.25em", color: COLORS.goldDark, textTransform: "uppercase", marginBottom: "clamp(16px, 2vw, 24px)" }}>
              Ready to dominate?
            </div>
          </FadeIn>
          <FadeIn delay={0.1} y={40}>
            <h2 className="gold-heading" style={{
              fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
              fontSize: "clamp(2.5rem, 10vw, 9rem)", lineHeight: 0.95,
              letterSpacing: "-0.03em", textTransform: "uppercase",
              marginBottom: "clamp(32px, 5vw, 60px)",
            }}>Let&apos;s Build<br /><em style={{ fontStyle: "italic", fontWeight: 300 }}>Something</em><br />Legendary</h2>
          </FadeIn>
          <FadeIn delay={0.25} y={20}>
            <ContactButton label="Start Your Project" />
          </FadeIn>

          <FadeIn delay={0.4} y={10}>
            <div style={{ marginTop: "clamp(60px, 8vw, 100px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, borderTop: "1px solid rgba(200,169,110,0.1)", paddingTop: "clamp(24px, 3vw, 36px)" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "clamp(0.9rem, 1.5vw, 1.2rem)", color: COLORS.goldDark, letterSpacing: "0.08em" }}>
                THE MEDIA MASTERS
              </div>
              <div style={{ display: "flex", gap: "clamp(20px, 3vw, 40px)", flexWrap: "wrap" }}>
                {["Instagram", "LinkedIn", "Twitter", "Behance"].map(s => (
                  <a key={s} href="#" style={{ color: "rgba(200,169,110,0.35)", textDecoration: "none", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: "clamp(0.7rem, 1vw, 0.9rem)", letterSpacing: "0.15em", textTransform: "uppercase", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = COLORS.creamMuted}
                    onMouseLeave={e => e.target.style.color = "rgba(200,169,110,0.35)"}
                  >{s}</a>
                ))}
              </div>
              <div style={{ color: "rgba(200,169,110,0.25)", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(0.65rem, 0.9vw, 0.8rem)", letterSpacing: "0.1em" }}>
                © 2026 The Media Masters. All rights reserved.
              </div>
            </div>
          </FadeIn>
        </section>

      </div>
    </>
  );
}
