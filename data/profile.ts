// Edit this file to change what the page says. No other file needs to change.

export const profile = {
  name: "Chaitanya Pandey",
  role: "Entrepreneur and developer",
  bio: "Student and self-taught developer building AI and education products at Ecoglos.",
  avatar: "/cpecil-img.webp",
  email: "chaitanya@ecoglos.co.in",
  secondaryEmail: "cs@ecoglos.co.in",
}

// A normal link has a "url". When something gets several pages or channels, give it
// "pages" instead and it turns into a collapsible group. Example:
//
//   {
//     title: "Ecoglos social",
//     description: "Follow Ecoglos",
//     pages: [
//       { title: "Instagram", description: "Updates", url: "https://..." },
//       { title: "LinkedIn", description: "Company news", url: "https://..." },
//     ],
//   },

export type PageLink = { title: string; description: string; url: string }
export type LinkEntry = PageLink | { title: string; description: string; pages: PageLink[] }

export const links: LinkEntry[] = [
  { title: "Ecoglos | Website", description: "Check out where I work.", url: "https://ecoglos.co.in" },
  { title: "IntroproAI | Website", description: "Our work in the field of AI", url: "https://introproai.ecoglos.co.in" },
  { title: "Quiesora | Enterprise Blog", description: "Read my thoughts on business and technology", url: "https://quiesora.ecoglos.co.in" },
  { title: "IntroproAI Blog | Enterprise Blog", description: "Read what we are innovating at IntroproAI", url: "https://blog.ia.ecoglos.co.in" },
  { title: "Chaitanya Pandey | Kaggle", description: "Let's dive into AI", url: "https://www.kaggle.com/cpecil" },
  { title: "Ecoglos Education | Youtube", description: "Let's dive into the world of Education", url: "https://www.youtube.com/@ecogloseducation" },
]

export const socials = [
  { label: "YouTube", url: "https://youtube.com/@cpecil" },
  { label: "GitHub", url: "https://github.com/cpecil" },
] as const
