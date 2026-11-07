import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export const dynamic = "force-static";

/** Home-screen icon: the pixel X from the favicon, rendered as a PNG. */
export default function AppleIcon() {
  const cell = 44;
  const gap = 12;
  const square = (left: number, top: number) => (
    <div style={{ position: "absolute", left, top, width: cell, height: cell, background: "#d4ff3a", borderRadius: 6 }} />
  );
  const a = 22;
  const b = 180 - 22 - cell;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0c0c10" }}>
        {square(a, a)}
        {square(b, a)}
        {square(a, b)}
        {square(b, b)}
        <div
          style={{
            position: "absolute",
            left: a + cell + gap - 6,
            top: a + cell + gap - 6,
            width: 180 - 2 * (a + cell + gap) + 12,
            height: 180 - 2 * (a + cell + gap) + 12,
            background: "#c3aaff",
            borderRadius: 999,
          }}
        />
      </div>
    ),
    size,
  );
}
