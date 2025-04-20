"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Twitter, Youtube, Github, Mail, ExternalLink, Share2, CheckCircle } from "lucide-react"

export default function LinkInBio() {
  const [viewCount, setViewCount] = useState(0)
  const [shareSuccess, setShareSuccess] = useState(false)

  // Simulate view counter
  useEffect(() => {
    const randomViews = Math.floor(Math.random() * 500) + 1000
    setViewCount(randomViews)
  }, [])

  const sharePage = async () => {
    const shareUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Chaitanya Pandey",
          text: "Here are all my important links in one place",
          url: shareUrl,
        })
      } catch (err) {
        console.error("Error sharing:", err)
      }
    } else {
      // Fallback to copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl)
        setShareSuccess(true)
        setTimeout(() => setShareSuccess(false), 2000)
      } catch (err) {
        console.error("Failed to copy:", err)
      }
    }
  }

  const links = [
    { title: "Ecoglos | Website", url: "https://ecoglos.co.in", description: "Check out where I work." },
    { title: "IntroproAI | Website", url: "https://introproai.ecoglos.co.in", description: "Our work in the field of AI" },
    { title: "Quiesora | Enterprise Blog", url: "https://quiesora.ecoglos.co.in", description: "Read my thoughts on business and technology" },
    { title: "IntroproAI Blog | Enterprise Blog", url: "https://blog.ia.ecoglos.co.in", description: "Read what we are innovating at IntroproAI" },
    { title: "Chaitanya Pandey | Kaggle", url: "https://www.kaggle.com/cpecil", description: "Let's dive into AI" },
    { title: "Ecoglos Education | Youtube", url: "https://www.youtube.com/@ecogloseducation", description: "Let's dive into the world of Education" },
  ]

  const socialLinks = [
    { icon: <Youtube className="h-5 w-5" />, url: "https://youtube.com/@cpecil", label: "YouTube" },
    { icon: <Github className="h-5 w-5" />, url: "https://github.com/cpecil", label: "GitHub" },
    { icon: <Mail className="h-5 w-5" />, url: "mailto:chaitanya@ecoglos.co.in", label: "Email" },
    { icon: <Mail className="h-5 w-5" />, url: "mailto:cs@ecoglos.co.in", label: "Email" },
  ]

  return (
    <div className="min-h-screen bg-[#121212] text-white relative">
      <div className="container max-w-2xl mx-auto px-4 py-16 relative z-10">
        {/* Profile section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 mb-8 border border-white/5 shadow-lg"
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-4">
              <div className="rounded-full overflow-hidden h-24 w-24 border border-white/10">
                <Image
                  src="/cpecil-img.webp?height=96&width=96"
                  alt="Profile"
                  width={96}
                  height={96}
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold mb-1">Chaitanya Pandey</h1>
              <CheckCircle className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-gray-400 mb-4">Entrepreneur & Developer</p>
            <p className="text-sm text-gray-500 max-w-md">
              Emerging entrepreneur, A Genz Student. self-taught coder, sparking innovation
            </p>
          </div>
        </motion.div>

        {/* Links section */}
        <div className="space-y-4">
          {links.map((link, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Link href={link.url} target="_blank" rel="noopener noreferrer">
                <div className="group">
                  <div className="backdrop-blur-xl bg-white/5 hover:bg-white/10 rounded-xl p-4 border border-white/5 transition-all duration-300 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="font-semibold text-lg">{link.title}</h2>
                        <p className="text-sm text-gray-400">{link.description}</p>
                      </div>
                      <ExternalLink className="h-5 w-5 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Social links with share button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col items-center mt-8 gap-4"
        >
          <div className="flex justify-center space-x-4">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.url}
                aria-label={social.label}
                className="backdrop-blur-xl bg-white/5 p-3 rounded-full border border-white/5 hover:bg-white/10 transition-all duration-300"
              >
                {social.icon}
              </Link>
            ))}
          </div>

          <button
            onClick={sharePage}
            className="flex items-center gap-2 backdrop-blur-xl bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:bg-white/10 transition-all duration-300"
            aria-label="Share this page"
          >
            <Share2 className="h-4 w-4" />
            <span className="text-sm">{shareSuccess ? "Copied!" : "Share this page"}</span>
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 text-center text-xs text-gray-600"
        >
          <p>© {new Date().getFullYear()} Chaitanya Pandey</p>
        </motion.div>
      </div>
    </div>
  )
}
