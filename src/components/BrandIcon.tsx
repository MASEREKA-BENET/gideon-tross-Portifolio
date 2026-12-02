export function BrandIcon({ size }: { size: number }) {
  return <div style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: Math.round(size * 0.2), background: "#14213D", border: `${Math.max(2, Math.round(size * 0.045))}px solid #FCA311`, color: "#FCA311", fontFamily: "Arial, Helvetica, sans-serif", fontSize: Math.round(size * 0.42), fontWeight: 800, letterSpacing: `${-Math.round(size * 0.045)}px`, lineHeight: 1 }}>MG</div>;
}
