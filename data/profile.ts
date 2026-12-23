// Edit this file to change what the page says. No other file needs to change.

export const profile = {
  name: "Chaitanya Pandey",
  role: "Entrepreneur and developer",
  bio: "Student and self-taught developer building AI and education products at Ecoglos.",
  avatar: "/cpecil-img.webp",
  email: "chaitanya@ecoglos.co.in",
  secondaryEmail: "cs@ecoglos.co.in",
}

export const primaryLink = {
  title: "Visit Ecoglos",
  description: "The company where I work",
  url: "https://ecoglos.co.in",
}

export const linkGroups = [
  {
    heading: "Work",
    links: [
      { title: "IntroproAI", description: "Our work in AI", url: "https://introproai.ecoglos.co.in" },
    ],
  },
  {
    heading: "Writing",
    links: [
      { title: "Quiesora", description: "My thoughts on business and technology", url: "https://quiesora.ecoglos.co.in" },
      { title: "IntroproAI blog", description: "What we are building at IntroproAI", url: "https://blog.ia.ecoglos.co.in" },
    ],
  },
  {
    heading: "Learn and build",
    links: [
      { title: "Kaggle", description: "My AI and data work", url: "https://www.kaggle.com/cpecil" },
      { title: "Ecoglos Education", description: "Education videos on YouTube", url: "https://www.youtube.com/@ecogloseducation" },
    ],
  },
]

export const socials = [
  { label: "YouTube", url: "https://youtube.com/@cpecil" },
  { label: "GitHub", url: "https://github.com/cpecil" },
] as const
