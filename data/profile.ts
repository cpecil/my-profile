// Edit this file to change what the page says. No other file needs to change.

export const profile = {
  name: "Chaitanya Pandey",
  role: "Entrepreneur and developer",
  bio: "Tech enthusiast | Emerging entrepreneur | Gen Z coder | Innovating with AI & Web | Dreaming big, coding bigger | Here to redefine technology 🌐",
  avatar: "/cpecil-img.webp",
  email: "chaitanya@ecoglos.in",
  secondaryEmail: "cp.ecil@yahoo.com",
}

export type PageLink = { title: string; description: string; url: string }
export type LinkEntry = PageLink | { title: string; description: string; pages: PageLink[] }

export const primaryLink: PageLink = {
  title: "Visit Ecoglos",
  description: "The Thing brewing up right now",
  url: "https://ecoglos.in",
}

// HOW TO ADD A COLLAPSIBLE GROUP (not used right now)
// When something gets several pages or channels, put an entry like this inside any
// "links" list below. It shows as one row that opens to show its pages.
//
//   {
//     title: "Ecoglos social",
//     description: "Follow Ecoglos",
//     pages: [
//       { title: "Instagram", description: "Updates", url: "https://..." },
//       { title: "LinkedIn", description: "Company news", url: "https://..." },
//     ],
//   },

export const linkGroups: { heading: string; links: LinkEntry[] }[] = [
  {
    heading: "Work",
    links: [
      {
        title: "IntroproAI",
        description: "Honing to bring our work in AI",
        url: "https://introproai.in",
      },
    ],
  },
  {
    heading: "Learn and build",
    links: [
      {
        title: "Kaggle",
        description: "My AI and data work",
        url: "https://www.kaggle.com/cpecil",
      },
      {
        title: "Ecoglos Education",
        description: "Education videos on YouTube",
        url: "https://www.youtube.com/@ecogloseducation",
      },
    ],
  },
  {
    heading: "Connect",
    links: [
      {
        title: "Instagram",
        description: "Find me on Instagram",
        url: "https://www.instagram.com/chaitanyapandey.ecil",
      },
      {
        title: "Facebook",
        description: "Connect with me on Facebook",
        url: "https://www.facebook.com/cpecil",
      },
      {
        title: "LinkedIn",
        description: "My professional network",
        url: "https://www.linkedin.com/in/cpecil",
      },
      {
        title: "X",
        description: "Follow my updates on X",
        url: "https://x.com/cpecoglos",
      },
      {
        title: "Discord",
        description: "Find me on Discord",
        url: "https://discord.gg/cpecil",
      },
      {
        title: "Telegram",
        description: "Connect with me on Telegram",
        url: "https://t.me/cpecil",
      },
      {
        title: "Substack",
        description: "Read my writing and newsletters",
        url: "https://cpecil.substack.com",
      },
    ],
  },
]

export const socials = [
  { label: "YouTube", url: "https://youtube.com/@cpecil" },
  { label: "GitHub", url: "https://github.com/cpecil" },
] as const