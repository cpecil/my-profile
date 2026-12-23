import { ImageResponse } from "next/og"
import { profile } from "@/data/profile"

export const alt = profile.name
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
          padding: 96,
          background: "#000000",
          color: "#f4f4f6",
        }}
      >
        <div style={{ fontSize: 88 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#9dbcff" }}>{profile.role}</div>
      </div>
    ),
    size,
  )
}
