import Link from "next/link";
import { ThemeToggle } from "@/shared/components/ui/theme-toggle";

export default function LandingPage() {
  return (
    <>
      <style>{`
        @keyframes float-card {
          0%,100% { transform: perspective(1200px) rotateX(6deg) rotateY(-14deg) translateY(0px); }
          50%      { transform: perspective(1200px) rotateX(6deg) rotateY(-14deg) translateY(-22px); }
        }
        @keyframes float-a {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-14px); }
        }
        @keyframes float-b {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-10px); }
        }
        @keyframes orb1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(50px,-70px) scale(1.1); }
          66%      { transform: translate(-40px,40px) scale(0.92); }
        }
        @keyframes orb2 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(-60px,50px) scale(0.9); }
          66%      { transform: translate(70px,-40px) scale(1.08); }
        }
        @keyframes orb3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%      { transform: translate(40px,60px) scale(1.12); }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-180%) skewX(-12deg); }
          100% { transform: translateX(400%)  skewX(-12deg); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes ping {
          0%   { transform:scale(1); opacity:0.6; }
          100% { transform:scale(2); opacity:0; }
        }
        @keyframes bar-grow {
          from { width: 0; }
        }
        .fu1 { animation: fadeUp .7s ease-out .05s both; }
        .fu2 { animation: fadeUp .7s ease-out .18s both; }
        .fu3 { animation: fadeUp .7s ease-out .32s both; }
        .fu4 { animation: fadeUp .7s ease-out .46s both; }
        .card-3d  { animation: float-card 6s ease-in-out infinite; }
        .chip-a   { animation: float-a 7s ease-in-out 1s infinite; }
        .chip-b   { animation: float-b 8s ease-in-out 2.5s infinite; }
        .orb1     { animation: orb1 14s ease-in-out infinite; }
        .orb2     { animation: orb2 18s ease-in-out infinite; }
        .orb3     { animation: orb3 11s ease-in-out infinite; }
        .shim     { animation: shimmer 4s ease-in-out 1.5s infinite; }
        .ping-dot { animation: ping 2.2s ease-out infinite; }
        .fcard:hover { transform: translateY(-8px); box-shadow: 0 28px 64px rgba(124,58,237,.14); }
        .fcard { transition: transform .3s ease, box-shadow .3s ease; }
        @media (max-width: 860px) {
          .hero-grid   { grid-template-columns: 1fr !important; }
          .stats-grid  { grid-template-columns: repeat(2,1fr) !important; }
          .feat-grid   { grid-template-columns: 1fr !important; }
          .hero-h1     { font-size: 40px !important; }
          .card-wrap   { display: none !important; }
          .cta-h2      { font-size: 34px !important; }
          .cta-inner   { padding: 48px 28px !important; }
        }
      `}</style>

      <div
        className="bg-background text-foreground"
        style={{ minHeight: "100vh", fontFamily: "var(--font-sans)", overflowX: "hidden" }}
      >
        {/* ─── Background orbs ─────────────────────────────────────────── */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
          <div
            className="orb1"
            style={{
              position: "absolute",
              top: "-8%",
              left: "-4%",
              width: 640,
              height: 640,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(167,139,250,.28) 0%, transparent 68%)",
              filter: "blur(48px)",
            }}
          />
          <div
            className="orb2"
            style={{
              position: "absolute",
              top: "18%",
              right: "-8%",
              width: 720,
              height: 720,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(244,114,182,.22) 0%, transparent 68%)",
              filter: "blur(56px)",
            }}
          />
          <div
            className="orb3"
            style={{
              position: "absolute",
              bottom: "12%",
              left: "28%",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(56,189,248,.18) 0%, transparent 68%)",
              filter: "blur(44px)",
            }}
          />
        </div>

        {/* ─── Nav ─────────────────────────────────────────────────────── */}
        <header className="bg-background/90 sticky top-0 z-50 border-b border-violet-100/60 backdrop-blur-xl dark:border-violet-900/30">
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "0 24px",
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "linear-gradient(135deg,#7C3AED,#EC4899)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
                  <rect x="2" y="2" width="14" height="3" rx="1.5" />
                  <rect x="2" y="7" width="9" height="2" rx="1" />
                  <rect x="2" y="11" width="11" height="2" rx="1" />
                  <rect x="2" y="15" width="7" height="2" rx="1" />
                </svg>
              </div>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#0F0A1E",
                  letterSpacing: "-0.03em",
                }}
              >
                ResumeAI
              </span>
            </div>
            <nav style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ThemeToggle />
              <Link
                href="/login"
                style={{
                  color: "#6B7280",
                  fontSize: 14,
                  fontWeight: 500,
                  padding: "8px 16px",
                  textDecoration: "none",
                  borderRadius: 8,
                }}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "linear-gradient(135deg,#7C3AED,#EC4899)",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 700,
                  padding: "9px 20px",
                  borderRadius: 10,
                  textDecoration: "none",
                  boxShadow: "0 4px 18px rgba(124,58,237,.32)",
                }}
              >
                Get Started Free →
              </Link>
            </nav>
          </div>
        </header>

        <main style={{ position: "relative", zIndex: 1 }}>
          {/* ─── Hero ──────────────────────────────────────────────────── */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px 108px" }}>
            <div
              className="hero-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 64,
                alignItems: "center",
              }}
            >
              {/* Left copy */}
              <div>
                {/* Badge */}
                <div
                  className="fu1"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "linear-gradient(135deg,rgba(124,58,237,.09),rgba(236,72,153,.09))",
                    border: "1px solid rgba(124,58,237,.18)",
                    borderRadius: 100,
                    padding: "6px 14px 6px 8px",
                    marginBottom: 26,
                  }}
                >
                  <div style={{ position: "relative", width: 10, height: 10 }}>
                    <div
                      style={{ width: 10, height: 10, borderRadius: "50%", background: "#7C3AED" }}
                    />
                    <div
                      className="ping-dot"
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "50%",
                        border: "2px solid #7C3AED",
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#7C3AED" }}>
                    AI-Powered · Free to Start
                  </span>
                </div>

                <h1
                  className="fu2 hero-h1"
                  style={{
                    fontSize: 60,
                    fontWeight: 900,
                    lineHeight: 1.08,
                    letterSpacing: "-0.04em",
                    color: "#0F0A1E",
                    marginBottom: 22,
                  }}
                >
                  Your dream job
                  <br />
                  starts with a<br />
                  <span
                    style={{
                      background: "linear-gradient(135deg,#7C3AED 0%,#EC4899 55%,#F59E0B 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    perfect resume
                  </span>
                </h1>

                <p
                  className="fu3"
                  style={{
                    fontSize: 19,
                    color: "#6B7280",
                    lineHeight: 1.72,
                    marginBottom: 40,
                    maxWidth: 440,
                  }}
                >
                  Create stunning, ATS-friendly resumes in minutes. AI writes it, you perfect it —
                  land interviews <strong style={{ color: "#111827" }}>3× faster</strong>.
                </p>

                <div className="fu4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <Link
                    href="/register"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      background: "linear-gradient(135deg,#7C3AED,#EC4899)",
                      color: "white",
                      fontSize: 16,
                      fontWeight: 800,
                      padding: "15px 30px",
                      borderRadius: 14,
                      textDecoration: "none",
                      boxShadow: "0 10px 36px rgba(124,58,237,.38)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Build My Resume
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path
                        d="M3 9h12M10 4l5 5-5 5"
                        stroke="white"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/login"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      background: "white",
                      color: "#374151",
                      fontSize: 16,
                      fontWeight: 600,
                      padding: "15px 28px",
                      borderRadius: 14,
                      textDecoration: "none",
                      border: "1.5px solid #E5E7EB",
                      boxShadow: "0 4px 14px rgba(0,0,0,.06)",
                    }}
                  >
                    Sign In
                  </Link>
                </div>

                {/* Social proof */}
                <div
                  className="fu4"
                  style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 36 }}
                >
                  <div style={{ display: "flex" }}>
                    {(["JD", "AR", "SK", "MK", "PL"] as const).map((init, i) => {
                      const colors = ["#7C3AED", "#EC4899", "#06B6D4", "#10B981", "#F59E0B"];
                      return (
                        <div
                          key={init}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: colors[i],
                            border: "2px solid white",
                            marginLeft: i === 0 ? 0 : -10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 10,
                            color: "white",
                            fontWeight: 800,
                            zIndex: 5 - i,
                            position: "relative",
                          }}
                        >
                          {init}
                        </div>
                      );
                    })}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 2 }}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B">
                          <path d="M7 1l1.8 3.6 3.7.5-2.5 2.5.6 3.5L7 10.4 3.3 12l.6-3.5L1 5.1l3.7-.5z" />
                        </svg>
                      ))}
                      <span
                        style={{ fontSize: 13, fontWeight: 800, color: "#111827", marginLeft: 4 }}
                      >
                        4.9
                      </span>
                    </div>
                    <span style={{ fontSize: 13, color: "#9CA3AF" }}>from 2,400+ reviews</span>
                  </div>
                </div>
              </div>

              {/* Right — 3D floating resume card */}
              <div
                className="card-wrap"
                style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
              >
                <div style={{ position: "relative", perspective: 1200 }}>
                  {/* Glow shadow underneath */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: -50,
                      left: "15%",
                      right: "15%",
                      height: 70,
                      background:
                        "radial-gradient(ellipse,rgba(124,58,237,.35) 0%,transparent 70%)",
                      filter: "blur(24px)",
                      animation: "float-card 6s ease-in-out infinite",
                      animationDelay: "0s",
                    }}
                  />

                  {/* Main resume card */}
                  <div
                    className="card-3d"
                    style={{
                      width: 340,
                      background: "white",
                      borderRadius: 24,
                      boxShadow: "0 32px 88px rgba(124,58,237,.22),0 8px 24px rgba(0,0,0,.08)",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    {/* Shimmer sweep */}
                    <div
                      className="shim"
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(90deg,transparent 0%,rgba(255,255,255,.65) 50%,transparent 100%)",
                        zIndex: 20,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Header */}
                    <div
                      style={{
                        background: "linear-gradient(135deg,#7C3AED,#EC4899)",
                        padding: "26px 24px 22px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div
                          style={{
                            width: 54,
                            height: 54,
                            borderRadius: "50%",
                            background: "rgba(255,255,255,.22)",
                            border: "2.5px solid rgba(255,255,255,.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 17,
                            fontWeight: 900,
                            color: "white",
                            flexShrink: 0,
                          }}
                        >
                          JD
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 16,
                              fontWeight: 900,
                              color: "white",
                              letterSpacing: "-0.025em",
                            }}
                          >
                            Jane Doe
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: "rgba(255,255,255,.85)",
                              marginTop: 2,
                              fontWeight: 500,
                            }}
                          >
                            Senior Product Designer
                          </div>
                          <div
                            style={{ fontSize: 11, color: "rgba(255,255,255,.6)", marginTop: 2 }}
                          >
                            San Francisco, CA · Open to Work
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "20px 24px 22px" }}>
                      {/* Summary skeleton */}
                      <div style={{ marginBottom: 18 }}>
                        <div
                          style={{
                            fontSize: 9,
                            fontWeight: 800,
                            color: "#7C3AED",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 7,
                          }}
                        >
                          Summary
                        </div>
                        {[100, 92, 78].map((w, i) => (
                          <div
                            key={i}
                            style={{
                              height: 6,
                              background: i === 0 ? "#EDE9FE" : "#F3F4F6",
                              borderRadius: 3,
                              marginBottom: 5,
                              width: `${w}%`,
                            }}
                          />
                        ))}
                      </div>

                      {/* Experience */}
                      <div style={{ marginBottom: 18 }}>
                        <div
                          style={{
                            fontSize: 9,
                            fontWeight: 800,
                            color: "#7C3AED",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 9,
                          }}
                        >
                          Experience
                        </div>
                        {[
                          { r: "Lead Designer", c: "Google", d: "2021 – Now", w: "88%" },
                          { r: "Product Designer", c: "Airbnb", d: "2019 – 2021", w: "72%" },
                        ].map((e) => (
                          <div key={e.c} style={{ marginBottom: 11 }}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: 2,
                              }}
                            >
                              <span style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>
                                {e.r}
                              </span>
                              <span style={{ fontSize: 9, color: "#9CA3AF", fontWeight: 500 }}>
                                {e.d}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 10,
                                color: "#EC4899",
                                fontWeight: 700,
                                marginBottom: 5,
                              }}
                            >
                              {e.c}
                            </div>
                            <div
                              style={{
                                height: 5,
                                background: "#F3F4F6",
                                borderRadius: 3,
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  height: "100%",
                                  background: "linear-gradient(90deg,#EDE9FE,#E9D5FF)",
                                  borderRadius: 3,
                                  width: e.w,
                                  animation: "bar-grow 1.2s ease-out both",
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Skills */}
                      <div>
                        <div
                          style={{
                            fontSize: 9,
                            fontWeight: 800,
                            color: "#7C3AED",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 8,
                          }}
                        >
                          Skills
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                          {["Figma", "React", "UX Research", "Prototyping", "SQL"].map((s) => (
                            <span
                              key={s}
                              style={{
                                fontSize: 10,
                                fontWeight: 700,
                                padding: "3px 9px",
                                background:
                                  "linear-gradient(135deg,rgba(124,58,237,.1),rgba(236,72,153,.1))",
                                color: "#7C3AED",
                                borderRadius: 100,
                                border: "1px solid rgba(124,58,237,.15)",
                              }}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* AI badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        right: 14,
                        background: "rgba(255,255,255,.9)",
                        borderRadius: 100,
                        padding: "4px 10px",
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        backdropFilter: "blur(8px)",
                        boxShadow: "0 2px 10px rgba(0,0,0,.1)",
                      }}
                    >
                      <div
                        style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }}
                      />
                      <span style={{ fontSize: 10, fontWeight: 800, color: "#111827" }}>
                        AI Generated
                      </span>
                    </div>
                  </div>

                  {/* Floating chip — ATS Score */}
                  <div
                    className="chip-a"
                    style={{
                      position: "absolute",
                      bottom: 24,
                      right: -52,
                      background: "white",
                      borderRadius: 16,
                      padding: "13px 16px",
                      boxShadow: "0 12px 44px rgba(0,0,0,.12)",
                      width: 142,
                    }}
                  >
                    <div
                      style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500, marginBottom: 3 }}
                    >
                      ATS Score
                    </div>
                    <div
                      style={{
                        fontSize: 26,
                        fontWeight: 900,
                        color: "#10B981",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                      }}
                    >
                      98%
                    </div>
                    <div
                      style={{
                        height: 4,
                        background: "#F0FDF4",
                        borderRadius: 2,
                        marginTop: 8,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: "98%",
                          height: "100%",
                          background: "linear-gradient(90deg,#10B981,#34D399)",
                          borderRadius: 2,
                        }}
                      />
                    </div>
                  </div>

                  {/* Floating chip — Views */}
                  <div
                    className="chip-b"
                    style={{
                      position: "absolute",
                      top: 16,
                      left: -64,
                      background: "white",
                      borderRadius: 16,
                      padding: "13px 16px",
                      boxShadow: "0 12px 44px rgba(0,0,0,.12)",
                      width: 138,
                    }}
                  >
                    <div
                      style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500, marginBottom: 3 }}
                    >
                      Profile views
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 900,
                        color: "#7C3AED",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                      }}
                    >
                      +247
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5 }}>
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path
                          d="M5.5 1.5l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"
                          fill="#10B981"
                        />
                      </svg>
                      <span style={{ fontSize: 10, color: "#10B981", fontWeight: 700 }}>
                        +18% this week
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ─── Stats bar ─────────────────────────────────────────────── */}
          <section
            style={{
              background: "linear-gradient(135deg,#6D28D9 0%,#7C3AED 35%,#A855F7 70%,#EC4899 100%)",
              padding: "36px 24px",
            }}
          >
            <div
              className="stats-grid"
              style={{
                maxWidth: 1100,
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
              }}
            >
              {[
                { n: "120K+", l: "Resumes created" },
                { n: "94%", l: "Interview rate" },
                { n: "3.2×", l: "Faster job search" },
                { n: "4.9 ★", l: "User rating" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  style={{
                    textAlign: "center",
                    padding: "6px 0",
                    borderRight: i < 3 ? "1px solid rgba(255,255,255,.15)" : "none",
                  }}
                >
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 900,
                      color: "white",
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,.7)",
                      marginTop: 7,
                      fontWeight: 500,
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Features ──────────────────────────────────────────────── */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 24px" }}>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#7C3AED",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                Everything you need
              </div>
              <h2
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#0F0A1E",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.15,
                  marginBottom: 0,
                }}
              >
                Built to get you
                <br />
                that interview
              </h2>
            </div>

            <div
              className="feat-grid"
              style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}
            >
              {[
                {
                  g: "linear-gradient(135deg,#7C3AED,#A855F7)",
                  icon: "✦",
                  tag: "Most loved",
                  title: "AI Writing Assistant",
                  desc: "Claude AI crafts powerful bullet points and summaries tailored to your target role. Describe your experience — AI does the rest.",
                },
                {
                  g: "linear-gradient(135deg,#EC4899,#F43F5E)",
                  icon: "◈",
                  tag: "ATS-Friendly",
                  title: "Beautiful Templates",
                  desc: "Classic, Modern, and Minimal — designed to impress. Live preview as you type so you always know exactly how it looks.",
                },
                {
                  g: "linear-gradient(135deg,#06B6D4,#3B82F6)",
                  icon: "⤓",
                  tag: "Pixel-perfect",
                  title: "One-Click PDF Export",
                  desc: "Download a pixel-perfect PDF in seconds for just $1. No subscription. No hidden fees. Your resume, always yours.",
                },
                {
                  g: "linear-gradient(135deg,#10B981,#059669)",
                  icon: "⌘",
                  tag: "98% pass rate",
                  title: "ATS Optimization",
                  desc: "Our AI ensures your resume passes every Applicant Tracking System with the right keywords, formatting, and structure.",
                },
                {
                  g: "linear-gradient(135deg,#F59E0B,#EF4444)",
                  icon: "◎",
                  tag: "3× more interviews",
                  title: "Job Tailoring",
                  desc: "Paste any job description and AI instantly reshapes your resume to match — highlighting what recruiters are looking for.",
                },
                {
                  g: "linear-gradient(135deg,#8B5CF6,#EC4899)",
                  icon: "⊕",
                  tag: "Shareable",
                  title: "Public Share Link",
                  desc: "Share your resume with a beautiful public URL. Toggle visibility anytime. Perfect for portfolios and email applications.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="fcard"
                  style={{
                    background: "white",
                    borderRadius: 20,
                    padding: "26px",
                    border: "1px solid #F3F4F6",
                    boxShadow: "0 4px 20px rgba(0,0,0,.04)",
                    cursor: "default",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: f.g,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 18,
                        color: "white",
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {f.icon}
                    </div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        padding: "4px 10px",
                        background: "rgba(124,58,237,.08)",
                        color: "#7C3AED",
                        borderRadius: 100,
                      }}
                    >
                      {f.tag}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: "#111827",
                      marginBottom: 8,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65, margin: 0 }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Testimonials ──────────────────────────────────────────── */}
          <section
            style={{
              background: "linear-gradient(180deg,#FDFCFF 0%,#F5F0FF 100%)",
              padding: "80px 24px",
            }}
          >
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 56 }}>
                <h2
                  style={{
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#0F0A1E",
                    letterSpacing: "-0.04em",
                  }}
                >
                  Loved by job seekers
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
                {[
                  {
                    name: "Arjun Sharma",
                    role: "Software Engineer @ Meta",
                    text: "I went from zero callbacks to 4 interviews in a week. The AI tailoring feature is insane — it made my resume actually match each job description.",
                    color: "#7C3AED",
                  },
                  {
                    name: "Priya Kapoor",
                    role: "Product Manager @ Stripe",
                    text: "The templates are gorgeous. I got compliments on my resume design in every interview. ResumeAI made me look like I had a personal designer.",
                    color: "#EC4899",
                  },
                  {
                    name: "Marcus Lee",
                    role: "Data Scientist @ Airbnb",
                    text: "The ATS score went from 62% to 98% after AI optimization. I understand now why I was getting ghosted — and it's completely fixed.",
                    color: "#06B6D4",
                  },
                ].map((t) => (
                  <div
                    key={t.name}
                    style={{
                      background: "white",
                      borderRadius: 20,
                      padding: "26px",
                      border: "1px solid #F3F4F6",
                      boxShadow: "0 4px 20px rgba(0,0,0,.04)",
                    }}
                  >
                    <div style={{ display: "flex", marginBottom: 16 }}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B">
                          <path d="M7 1l1.8 3.6 3.7.5-2.5 2.5.6 3.5L7 10.4 3.3 12l.6-3.5L1 5.1l3.7-.5z" />
                        </svg>
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: 14,
                        color: "#374151",
                        lineHeight: 1.7,
                        marginBottom: 20,
                        fontStyle: "italic",
                      }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: "50%",
                          background: t.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          color: "white",
                          fontWeight: 800,
                          flexShrink: 0,
                        }}
                      >
                        {t.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")}
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: "#111827" }}>
                          {t.name}
                        </div>
                        <div style={{ fontSize: 12, color: "#9CA3AF" }}>{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── CTA ───────────────────────────────────────────────────── */}
          <section style={{ padding: "80px 24px" }}>
            <div style={{ maxWidth: 920, margin: "0 auto" }}>
              <div
                className="cta-inner"
                style={{
                  background: "linear-gradient(135deg,#1A0533 0%,#3B0764 55%,#1A0533 100%)",
                  borderRadius: 32,
                  padding: "80px 52px",
                  textAlign: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Decorative orbs inside CTA */}
                <div
                  style={{
                    position: "absolute",
                    top: -80,
                    right: -80,
                    width: 300,
                    height: 300,
                    borderRadius: "50%",
                    background: "radial-gradient(circle,rgba(236,72,153,.35),transparent 70%)",
                    filter: "blur(36px)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: -80,
                    left: -80,
                    width: 320,
                    height: 320,
                    borderRadius: "50%",
                    background: "radial-gradient(circle,rgba(124,58,237,.45),transparent 70%)",
                    filter: "blur(36px)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "40%",
                    right: "20%",
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "radial-gradient(circle,rgba(56,189,248,.2),transparent 70%)",
                    filter: "blur(28px)",
                  }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: "rgba(167,139,250,.9)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: 22,
                    }}
                  >
                    Start free · No credit card required
                  </div>
                  <h2
                    className="cta-h2"
                    style={{
                      fontSize: 50,
                      fontWeight: 900,
                      color: "white",
                      letterSpacing: "-0.04em",
                      lineHeight: 1.12,
                      marginBottom: 18,
                    }}
                  >
                    Your next opportunity
                    <br />
                    is one resume away
                  </h2>
                  <p
                    style={{
                      fontSize: 18,
                      color: "rgba(255,255,255,.58)",
                      marginBottom: 44,
                      maxWidth: 460,
                      margin: "0 auto 44px",
                    }}
                  >
                    Join 120,000+ professionals who landed their dream job with ResumeAI.
                  </p>
                  <Link
                    href="/register"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      background: "white",
                      color: "#7C3AED",
                      fontSize: 17,
                      fontWeight: 900,
                      padding: "17px 40px",
                      borderRadius: 14,
                      textDecoration: "none",
                      letterSpacing: "-0.02em",
                      boxShadow: "0 10px 40px rgba(0,0,0,.3)",
                    }}
                  >
                    Create My Resume — Free
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10h12M11 5l5 5-5 5"
                        stroke="#7C3AED"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ─── Footer ────────────────────────────────────────────────── */}
        <footer
          className="border-t border-violet-100/60 dark:border-violet-900/30"
          style={{ padding: "32px 24px" }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: "linear-gradient(135deg,#7C3AED,#EC4899)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#0F0A1E",
                  letterSpacing: "-0.02em",
                }}
              >
                ResumeAI
              </span>
            </div>
            <span style={{ fontSize: 13, color: "#9CA3AF" }}>
              © {new Date().getFullYear()} ResumeAI. Built to help you get hired.
            </span>
          </div>
        </footer>
      </div>
    </>
  );
}
