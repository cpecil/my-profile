// Both emails are dark, to match the page. Email apps need tables and inline styles.
import { profile } from "@/data/profile"

export type Message = { name: string; email: string; message: string; sentAt: string }

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string)

const font = "Nunito, 'Trebuchet MS', Arial, sans-serif"

function layout(preview: string, body: string) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
</head>
<body style="margin:0;padding:0;background:#000000;">
<div style="display:none;max-height:0;overflow:hidden;">${escape(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0c0c0f" style="max-width:520px;border:1px solid #26262c;border-radius:18px;">
<tr><td style="padding:32px 28px;font-family:${font};color:#f4f4f6;font-size:16px;line-height:1.6;">
${body}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}

const button = (href: string, label: string) =>
  `<a href="${escape(href)}" style="display:inline-block;background:#9dbcff;color:#000000;font-weight:bold;text-decoration:none;padding:14px 26px;border-radius:999px;">${escape(label)}</a>`

// Sent to the visitor. It deliberately leaves out their message, so the form
// cannot be used to send someone else's text to a stranger from your domain.
export function confirmationEmail({ name }: Message, siteUrl: string) {
  const first = name.split(" ")[0]
  const base = siteUrl.replace(/\/$/, "")
  const paragraphs = [
    "Welcome, and thank you for taking the time to write to me. I'm really glad you stopped by.",
    "Your message has landed safely in my inbox. I'll read it myself and reply as soon as I can.",
    "I'm building AI and education products at Ecoglos, and every note, idea or question helps me learn and do better. Meanwhile, have a look around at what I'm working on.",
    "Thanks again for reaching out. I appreciate it.",
  ]
  const notice = "This is a computer-generated email, sent once to confirm your message. You have not been added to any mailing list."
  const privacy = "Your details are used only to respond to you, as our Privacy Policy explains with reference to India's Digital Personal Data Protection (DPDP) Act, 2023."
  const ignore = "Didn't write to me? You can safely ignore this email."
  const small = "margin:0 0 10px;color:#a1a1ab;font-size:12px;line-height:1.6;"
  const link = "color:#9dbcff;text-decoration:underline;"

  return {
    subject: "Welcome, and thank you for saying hello",
    text: [
      `Hi ${first},`,
      ...paragraphs,
      `Warm regards,\n${profile.name}\n${base}`,
      `${notice}\n${privacy}\n${ignore}`,
      `Terms: ${base}/terms\nPrivacy: ${base}/privacy`,
    ].join("\n\n"),
    html: layout(
      "Welcome, and thank you for writing to me.",
      `<div style="text-align:center;">
<img src="${escape(base)}/email-avatar.png" width="96" height="96" alt="${escape(profile.name)}" style="border-radius:50%;border:1px solid #26262c;">
<p style="margin:10px 0 0;font-weight:bold;font-size:18px;">${escape(profile.name)}</p>
<p style="margin:0 0 24px;color:#9dbcff;font-size:14px;">${escape(profile.role)}</p>
</div>
<h1 style="margin:0 0 16px;font-size:24px;">Hi ${escape(first)}, thanks for saying hello</h1>
${paragraphs.map((text) => `<p style="margin:0 0 16px;">${escape(text)}</p>`).join("\n")}
<p style="margin:0 0 24px;">Warm regards,<br><strong>${escape(profile.name)}</strong></p>
${button(base, "See what I'm working on")}
<div style="border-top:1px solid #26262c;margin-top:28px;padding-top:18px;text-align:center;">
<p style="${small}">${escape(notice)}</p>
<p style="${small}">${escape(privacy)}</p>
<p style="${small}">${escape(ignore)}</p>
<p style="${small}"><a href="${escape(base)}/terms" style="${link}">Terms of Use</a> &nbsp;|&nbsp; <a href="${escape(base)}/privacy" style="${link}">Privacy Policy</a></p>
</div>`,
    ),
  }
}

// Sent to you.
export function notificationEmail({ name, email, message, sentAt }: Message) {
  const subjectLine = `Re: your message to ${profile.name}`
  const mailto = `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(subjectLine)}`
  const label = "color:#a1a1ab;font-size:13px;margin:0;"
  return {
    subject: `New message from ${name}`,
    text: `New message from your page\n\nName: ${name}\nEmail: ${email}\nSent: ${sentAt}\n\n${message}`,
    html: layout(
      `${name}: ${message.slice(0, 90)}`,
      `<h1 style="margin:0 0 20px;font-size:22px;">New message from your page</h1>
<p style="${label}">Name</p><p style="margin:0 0 12px;font-weight:bold;">${escape(name)}</p>
<p style="${label}">Email</p><p style="margin:0 0 12px;color:#9dbcff;">${escape(email)}</p>
<p style="${label}">Sent</p><p style="margin:0 0 20px;">${escape(sentAt)}</p>
<div style="background:#000000;border:1px solid #26262c;border-radius:12px;padding:16px;word-break:break-word;">${escape(message).replace(/\n/g, "<br>")}</div>
<p style="margin:24px 0 0;">${button(mailto, "Reply")}</p>`,
    ),
  }
}
