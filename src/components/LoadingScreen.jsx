// LoadingScreen — unique branded loading state (no plain round spinner).
// Deliberately dependency-free: it renders while AuthProvider is still
// mounting, before ThemeProvider exists, so it must not call useTheme().
export default function LoadingScreen({ label = "Loading ExamPadi..." }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg)", gap: 18 }}>
      <div style={{ width: 68, height: 68, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-2)", border: "1px solid var(--border)", animation: "loadPulse 1.6s ease-in-out infinite" }}>
        <span style={{ fontSize: 32, fontWeight: 900, color: "var(--primary)", letterSpacing: "-0.04em" }}>E</span>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: 7, height: 7, borderRadius: 999, background: "var(--primary)", animation: `loadDot 1.2s ease-in-out ${i * 0.2}s infinite` }} />
        ))}
      </div>
      <p style={{ color: "var(--text-muted)", fontFamily: "system-ui, sans-serif", fontSize: 14, margin: 0 }}>{label}</p>
      <style>{`
        @keyframes loadPulse { 0%,100% { transform: scale(1); box-shadow: 0 0 0 rgba(var(--primary-rgb), 0); } 50% { transform: scale(1.06); box-shadow: 0 0 28px rgba(var(--primary-rgb), 0.35); } }
        @keyframes loadDot { 0%,100% { opacity: 0.25; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-4px); } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
      `}</style>
    </div>
  );
}