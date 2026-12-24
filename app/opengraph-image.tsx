import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { profile } from "@/data/profile"

export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const file = (path: string) => readFile(join(process.cwd(), path))

export default async function OpenGraphImage() {
  const [photo, semibold, heavy] = await Promise.all([
    file("public/email-avatar.png"),
    file("app/fonts/nunito-600.woff"),
    file("app/fonts/nunito-800.woff"),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          background: "radial-gradient(circle at 18% 45%, #1b2a52 0%, #000000 55%)",
          color: "#f4f4f6",
          fontFamily: "Nunito",
          fontWeight: 600,
        }}
      >
        <div style={{ display: "flex", padding: 8, borderRadius: 999, border: "4px solid #9dbcff" }}>
          <img src={`data:image/png;base64,${photo.toString("base64")}`} width={300} height={300} alt="" style={{ borderRadius: 999 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64, width: 660 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 64, fontWeight: 800, whiteSpace: "nowrap" }}>
            {profile.name}
            <svg width="50" height="50" viewBox="0 0 24 24" style={{ marginLeft: 16 }}>
              <circle cx="12" cy="12" r="11" fill="#0ea5e9" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#000" strokeWidth="2.6" />
            </svg>
          </div>
          <div style={{ fontSize: 36, color: "#9dbcff", marginTop: 8 }}>{profile.role}</div>
          <div style={{ fontSize: 28, color: "#b4b4bd", marginTop: 24, lineHeight: 1.45 }}>{profile.bio}</div>
          <div style={{ display: "flex", marginTop: 36 }}>
            {["Ecoglos", "IntroproAI", "Quiesora"].map((name) => (
              <div key={name} style={{ display: "flex", marginRight: 14, padding: "10px 24px", borderRadius: 999, border: "2px solid #33333c", background: "#0c0c0f", fontSize: 24 }}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Nunito", data: semibold, weight: 600 },
        { name: "Nunito", data: heavy, weight: 800 },
      ],
    },
  )
}
