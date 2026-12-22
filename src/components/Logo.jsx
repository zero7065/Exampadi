// src/components/Logo.jsx — ExamPadi brand mark: "The Intelligent E"
// Heavy implementation: inlined theme-aware SVG (zero fetch flash), magnificent
// entrance rewrite, continuous heartbeat pulse, excited hover reactions, open-book
// motif with the E as the central modern letterform. Reduced-motion safe.
import { useEffect, useState, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const LOGO_VIEW = "0 0 512 512";

// Dark theme — deep midnight, sage E, gold bot-eye
const DARK_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEW}" role="img" aria-label="ExamPadi" className="logo-svg">
  <defs>
    <linearGradient id="epd-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07120C"/>
      <stop offset="0.55" stop-color="#10241A"/>
      <stop offset="1" stop-color="#0A141E"/>
    </linearGradient>
    <linearGradient id="epd-sage" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4E7A4E"/>
      <stop offset="0.55" stop-color="#6A9A6A"/>
      <stop offset="1" stop-color="#8FCE8F"/>
    </linearGradient>
    <linearGradient id="epd-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFE9A8"/>
      <stop offset="1" stop-color="#D4A853"/>
    </linearGradient>
    <radialGradient id="epd-glow" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#6A9A6A" stop-opacity="0.5"/>
      <stop offset="0.6" stop-color="#6A9A6A" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#6A9A6A" stop-opacity="0"/>
    </radialGradient>
    <filter id="epd-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <clipPath id="epd-clip"><rect width="512" height="512" rx="116"/></clipPath>
  </defs>

  <g clip-path="url(#epd-clip)" className="logo-svg-group">
    <rect width="512" height="512" fill="url(#epd-bg)" className="logo-bg"/>
    <rect width="512" height="512" fill="url(#epd-glow)" className="logo-glow"/>

    <!-- circuit traces -->
    <g stroke="#6C3CE9" stroke-opacity="0.4" stroke-width="6" fill="none" stroke-linecap="round" className="logo-trace">
      <path d="M40 120 H96 V168"/>
      <path d="M472 392 H416 V344"/>
      <circle cx="96" cy="176" r="10" fill="#6C3CE9" fill-opacity="0.55" stroke="none"/>
      <circle cx="416" cy="336" r="10" fill="#D4A853" fill-opacity="0.6" stroke="none"/>
    </g>

    <!-- open book base -->
    <path d="M128 368 Q192 344 256 368 Q320 344 384 368 L384 392 Q320 368 256 392 Q192 368 128 392 Z"
          fill="#12261A" stroke="#6A9A6A" stroke-width="8" stroke-linejoin="round" className="logo-book"/>

    <!-- E letterform — structurally central, modern -->
    <g className="logo-e">
      <rect x="148" y="108" width="44" height="212" rx="22" fill="url(#epd-sage)"/>
      <rect x="148" y="108" width="196" height="44" rx="22" fill="url(#epd-sage)"/>
      <rect x="148" y="204" width="232" height="44" rx="22" fill="url(#epd-gold)"/>
      <rect x="148" y="300" width="172" height="20" rx="10" fill="url(#epd-sage)" opacity="0.9"/>
      <rect x="148" y="204" width="232" height="44" rx="22" fill="#FFFFFF" opacity="0.16"/>
    </g>

    <!-- bot eye node -->
    <g className="logo-eye">
      <circle cx="392" cy="130" r="34" fill="#07120C" stroke="url(#epd-gold)" stroke-width="10"/>
      <circle cx="392" cy="130" r="12" fill="url(#epd-gold)"/>
    </g>

    <!-- ripple rings -->
    <g fill="none" stroke="#8FCE8F" stroke-width="7" className="logo-ripple">
      <circle cx="392" cy="130" r="54" opacity="0.55"/>
      <circle cx="392" cy="130" r="78" opacity="0.28"/>
      <circle cx="392" cy="130" r="102" opacity="0.12"/>
    </g>
  </g>
</svg>`;

// Light theme — milky ash, emerald E, warm gold
const LIGHT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEW}" role="img" aria-label="ExamPadi" className="logo-svg">
  <defs>
    <linearGradient id="epdl-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F4F1EA"/>
      <stop offset="0.55" stop-color="#F7F4ED"/>
      <stop offset="1" stop-color="#F4EFE4"/>
    </linearGradient>
    <linearGradient id="epdl-sage" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#126751"/>
      <stop offset="0.55" stop-color="#0F9F7A"/>
      <stop offset="1" stop-color="#4EC48E"/>
    </linearGradient>
    <linearGradient id="epdl-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9A441"/>
      <stop offset="1" stop-color="#B7791F"/>
    </linearGradient>
    <radialGradient id="epdl-glow" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#0F9F7A" stop-opacity="0.25"/>
      <stop offset="0.6" stop-color="#0F9F7A" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#0F9F7A" stop-opacity="0"/>
    </radialGradient>
    <filter id="epdl-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <clipPath id="epdl-clip"><rect width="512" height="512" rx="116"/></clipPath>
  </defs>

  <g clip-path="url(#epdl-clip)" className="logo-svg-group">
    <rect width="512" height="512" fill="url(#epdl-bg)" className="logo-bg"/>
    <rect width="512" height="512" fill="url(#epdl-glow)" className="logo-glow"/>

    <!-- circuit traces -->
    <g stroke="#6C3CE9" stroke-opacity="0.3" stroke-width="6" fill="none" stroke-linecap="round" className="logo-trace">
      <path d="M40 120 H96 V168"/>
      <path d="M472 392 H416 V344"/>
      <circle cx="96" cy="176" r="10" fill="#6C3CE9" fill-opacity="0.45" stroke="none"/>
      <circle cx="416" cy="336" r="10" fill="#D4A853" fill-opacity="0.55" stroke="none"/>
    </g>

    <!-- open book base -->
    <path d="M128 368 Q192 344 256 368 Q320 344 384 368 L384 392 Q320 368 256 392 Q192 368 128 392 Z"
          fill="#EDE4D4" stroke="#0F9F7A" stroke-width="8" stroke-linejoin="round" className="logo-book"/>

    <!-- E letterform — structurally central, modern -->
    <g className="logo-e">
      <rect x="148" y="108" width="44" height="212" rx="22" fill="url(#epdl-sage)"/>
      <rect x="148" y="108" width="196" height="44" rx="22" fill="url(#epdl-sage)"/>
      <rect x="148" y="204" width="232" height="44" rx="22" fill="url(#epdl-gold)"/>
      <rect x="148" y="300" width="172" height="20" rx="10" fill="url(#epdl-sage)" opacity="0.95"/>
      <rect x="148" y="204" width="232" height="44" rx="22" fill="#FFFFFF" opacity="0.35"/>
    </g>

    <!-- bot eye node -->
    <g className="logo-eye">
      <circle cx="392" cy="130" r="34" fill="#0A141E" stroke="url(#epdl-gold)" stroke-width="10"/>
      <circle cx="392" cy="130" r="12" fill="url(#epdl-gold)"/>
    </g>

    <!-- ripple rings -->
    <g fill="none" stroke="#0F9F7A" stroke-width="7" className="logo-ripple">
      <circle cx="392" cy="130" r="54" opacity="0.45"/>
      <circle cx="392" cy="130" r="78" opacity="0.22"/>
      <circle cx="392" cy="130" r="102" opacity="0.1"/>
    </g>
  </g>
</svg>`;

export default function Logo({ size = 36, radius = 12, variant = "default" }) {
  const { theme } = useTheme();
  const [stage, setStage] = useState("entering"); // entering | idle | excited | vanishing
  const [isHovered, setIsHovered] = useState(false);
  const pulseRef = useRef(null);

  // Magnificent entrance: rewrite + settle into the open book
  useEffect(() => {
    const t = setTimeout(() => {
      setStage("idle");
    }, 1100);
    return () => clearTimeout(t);
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setStage("excited");
  };
  const handleMouseLeave = () => {
    setIsHovered(false);
    if (stage !== "entering") setStage("idle");
  };

  const isReduceMotion =
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("reduce-motion"));

  const svg = theme === "light" ? LIGHT_SVG : DARK_SVG;

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: radius,
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg-2)",
    border: "1px solid var(--border)",
    overflow: "hidden",
    boxShadow: "0 0 0 rgba(var(--primary-rgb, 46, 230, 168), 0)",
    transition: isReduceMotion ? "none" : "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    position: "relative",
    animation: isReduceMotion
      ? "none"
      : stage === "entering"
      ? "logoEnter 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
      : stage === "excited"
      ? "logoExcited 0.6s ease-in-out forwards"
      : "logoPulse 4s ease-in-out infinite",
  };

  const innerStyle = {
    width: size * 0.92,
    height: size * 0.92,
    transition: isReduceMotion ? "none" : "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    transform: isReduceMotion
      ? "none"
      : stage === "entering"
      ? "scale(0.45) rotate(-12deg)"
      : stage === "excited"
      ? "scale(1.12) rotate(6deg)"
      : "scale(1) rotate(0deg)",
    opacity: isReduceMotion ? 1 : stage === "entering" ? 0 : 1,
  };

  return (
    <span
      ref={pulseRef}
      style={containerStyle}
      className={[
        "logo-container",
        `logo-${variant}`,
        stage === "excited" ? "logo-excited" : "",
        stage === "entering" ? "logo-entering" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      title="ExamPadi — The Intelligent E"
    >
      <span
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          background: isReduceMotion
            ? "none"
            : `radial-gradient(circle at 50% 50%, rgba(var(--primary-rgb, 46, 230, 168), ${stage === "excited" ? 0.35 : stage === "entering" ? 0 : 0.18}), transparent 70%)`,
          transition: isReduceMotion ? "none" : "all 0.4s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
        className="logo-glow-ring"
      />
      <span style={innerStyle} dangerouslySetInnerHTML={{ __html: svg }} />
      {/* Shimmer accent sweep (future energy) */}
      {!isReduceMotion && stage !== "entering" && (
        <span
          className="logo-shimmer"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: radius,
            background: isReduceMotion
              ? "none"
              : "linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.35) 40%, transparent 80%)",
            animation: "logoShimmer 3s ease-in-out infinite",
            pointerEvents: "none",
            zIndex: 2,
            opacity: isHovered || stage === "excited" ? 0.9 : 0.6,
          }}
        />
      )}
    </span>
  );
}
