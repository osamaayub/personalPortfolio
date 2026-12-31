import { ImageResponse } from "next/og";

/** The "</>" brand tile, shared by the favicon and the Apple touch icon. Matches public/logo.svg. */
export async function brandIcon(px: number, radiusRatio: number) {
  const radius = px * radiusRatio;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius,
          background: "#2457d6",
          position: "relative",
        }}
      >
        <svg width={px * 0.78} height={px * 0.78} viewBox="0 0 64 64">
          <path d="M24 18 L14 32 L24 46" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 18 L50 32 L40 46" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="37" y1="22" x2="27" y2="42" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { width: px, height: px },
  );
}
