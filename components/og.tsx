import { ImageResponse } from "next/og";
import { dict, profile, type Lang } from "@/lib/content";

export function ogImage(lang: Lang) {
  const d = dict[lang];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1d23", color: "#e3ecea", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 30, color: "#93a9ad" }}>{d.hero.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 44, marginTop: 8 }}>{d.hero.title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {d.stages.map((s, i) => (
            <div key={s.title} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", padding: "12px 22px", borderRadius: 10, border: "2px solid #22404a", background: "#11272e", fontSize: 28 }}>{s.title}</div>
              {i < d.stages.length - 1 && <div style={{ width: 48, height: 3, background: "#6fc1b8" }} />}
            </div>
          ))}
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#f2b35c", marginLeft: 6 }} />
        </div>
      </div>
    ),
  );
}
