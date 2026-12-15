import { ImageResponse } from "next/og"

export const alt = "The Carrillo Agency — life insurance for your family and your future"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#12273a",
          color: "#fbfaf6",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#e0c879" }}>
          LIFE INSURANCE
        </div>
        <div style={{ display: "flex", fontSize: 74, marginTop: 18, lineHeight: 1.05 }}>
          The Carrillo Agency
        </div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 24, color: "#d7e0e6" }}>
          Protect your family. Build for the future.
        </div>
        <div style={{ display: "flex", fontSize: 22, marginTop: 40, color: "#e0c879" }}>
          Licensed agent · NPN 20849355
        </div>
      </div>
    ),
    { ...size },
  )
}
