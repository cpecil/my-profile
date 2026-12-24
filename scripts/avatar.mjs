// Makes the email and preview photo from the one on the page, before every build.
// To change your photo everywhere, replace public/cpecil-img.webp.
import sharp from "sharp"

await sharp("public/cpecil-img.webp").resize(400, 400, { fit: "cover" }).png().toFile("public/email-avatar.png")
