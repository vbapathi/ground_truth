import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Groundtruth — AI doesn't fail loud. It fails quiet.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAFAF8",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            color: "#1A1A1A",
            letterSpacing: "-1px",
          }}
        >
          AI doesn&apos;t fail loud.
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            color: "#7A7A7A",
            letterSpacing: "-1px",
            marginTop: 8,
          }}
        >
          It fails quiet.
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#A0A0A0",
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#1D9E75",
            }}
          />
          groundtruth
        </div>
      </div>
    ),
    { ...size }
  );
}
