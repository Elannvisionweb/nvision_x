import { ImageResponse } from "next/og";
import { xGridSvg } from "@/lib/modules";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.summit} on ${site.theme}, ${site.organiser}, ${site.institutionShort}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PALETTE = ["#d4ff3a", "#7b3df0", "#2a34f5", "#c3aaff", "#f3f2ee"];

export const dynamic = "force-static";

/** Social sharing card, generated at build time from the same X as the hero. */
export default function OpenGraphImage() {
  const x = `data:image/svg+xml;base64,${Buffer.from(xGridSvg(PALETTE, { size: 520 })).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0c0c10",
          color: "#ffffff",
          padding: "64px 72px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", maxWidth: 600 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "rgba(255,255,255,0.75)" }}>
            <div style={{ width: 14, height: 14, background: "#d4ff3a", marginRight: 16, borderRadius: 2 }} />
            {site.organiser} · {site.institutionShort}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 112, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>
              nVision<span style={{ color: "#d4ff3a" }}>X</span>
              <span style={{ marginLeft: 18 }}>’27</span>
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 40, lineHeight: 1.15, letterSpacing: -1 }}>
              {site.summit} on {site.theme}
            </div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={x} width={420} height={420} alt="" />
      </div>
    ),
    size,
  );
}
