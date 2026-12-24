// src/components/AmbientBackground.jsx — app-wide animated mood backdrop.
// Heavy, visible implementation: drifting mood blobs, a clear pulse grid,
// dozens of twinkling stars, meteor shower, and pointer spotlight.
// Renders at z-index -1 behind all content; body background is transparent so
// it actually shows through. Reduced-motion safe.
import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

export default function AmbientBackground() {
  const { ambient } = useTheme();
  const ref = useRef(null);

  useEffect(() => {
    if (!ambient) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ambient]);

  if (!ambient) return null;

  // Dozens of star positions across the screen (not just 7).
  const stars = [
    { i: 1, top: "4%", left: "10%" },  { i: 2, top: "10%", left: "30%" }, { i: 3, top: "6%", left: "50%" },
    { i: 4, top: "12%", left: "70%" }, { i: 5, top: "18%", left: "88%" }, { i: 6, top: "2%", left: "80%" },
    { i: 7, top: "30%", left: "15%" }, { i: 8, top: "35%", left: "40%" }, { i: 9, top: "28%", left: "65%" },
    { i: 10, top: "40%", left: "8%" }, { i: 11, top: "42%", left: "55%" }, { i: 12, top: "45%", left: "78%" },
    { i: 13, top: "52%", left: "3%" }, { i: 14, top: "55%", left: "30%" }, { i: 15, top: "58%", left: "60%" },
    { i: 16, top: "62%", left: "85%" }, { i: 17, top: "68%", left: "12%" }, { i: 18, top: "72%", left: "45%" },
    { i: 19, top: "78%", left: "70%" }, { i: 20, top: "82%", left: "20%" }, { i: 21, top: "88%", left: "50%" },
    { i: 22, top: "92%", left: "75%" }, { i: 23, top: "95%", left: "35%" }, { i: 24, top: "5%", left: "60%" },
    { i: 25, top: "15%", left: "85%" }, { i: 26, top: "25%", left: "90%" }, { i: 27, top: "55%", left: "90%" },
    { i: 28, top: "75%", left: "90%" }, { i: 29, top: "10%", left: "5%" }, { i: 30, top: "50%", left: "95%" },
    { i: 31, top: "80%", left: "95%" }, { i: 32, top: "5%", left: "95%" }, { i: 33, top: "50%", left: "2%" },
    { i: 34, top: "80%", left: "2%" }, { i: 35, top: "40%", left: "20%" }, { i: 36, top: "60%", left: "80%" },
    { i: 37, top: "20%", left: "50%" }, { i: 38, top: "70%", left: "30%" },
  ];

  const meteors = [
    { m: "m1", top: "-8%", left: "75%" },
    { m: "m2", top: "10%", left: "90%" },
    { m: "m3", top: "-6%", left: "50%" },
    { m: "m4", top: "20%", left: "95%" },
  ];

  return (
    <div ref={ref} className="ambient-bg" aria-hidden="true">
      {/* Drifting mood blobs */}
      <span className="ambient-blob blob-1" />
      <span className="ambient-blob blob-2" />
      <span className="ambient-blob blob-3" />
      {/* Pointer spotlight */}
      <span className="ambient-spot" />
      {/* Pulse grid — visible crosshatch */}
      <span className="ambient-grid" />
      {/* Snow/dust dots layer */}
      <span className="snow-dots" />
      {/* Meteor shower streaks */}
      {meteors.map((mt) => (
        <span key={mt.m} className={`meteor ${mt.m}`} style={{ top: mt.top, left: mt.left }} aria-hidden="true" />
      ))}
      {/* Pulsing star sparkles — dozens across the screen */}
      {stars.map((st) => (
        <span
          key={`spark-${st.i}`}
          className={`star-spark s${st.i % 10}`}
          style={{ top: st.top, left: st.left }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
