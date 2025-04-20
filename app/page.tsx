"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Twitter, Youtube, Github, Mail, Eye, ExternalLink, Share2 } from "lucide-react"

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
          title: "Check out my links",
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
    { title: "My Portfolio", url: "#", description: "Check out my latest work and projects" },
    { title: "Digital Products", url: "#", description: "Templates, plugins, and digital resources" },
    { title: "Latest Blog Post", url: "#", description: "Read my thoughts on design and technology" },
    { title: "Book a Consultation", url: "#", description: "Let's discuss your next project" },
    { title: "Free Resources", url: "#", description: "Helpful tools and guides for creators" },
  ]

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, url: "#", label: "Instagram" },
    { icon: <Twitter className="h-5 w-5" />, url: "#", label: "Twitter" },
    { icon: <Youtube className="h-5 w-5" />, url: "#", label: "YouTube" },
    { icon: <Github className="h-5 w-5" />, url: "#", label: "GitHub" },
    { icon: <Mail className="h-5 w-5" />, url: "#", label: "Email" },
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
                  src="/placeholder.svg?height=96&width=96"
                  alt="Profile"
                  width={96}
                  height={96}
                  className="object-cover"
                />
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-1">Your Name</h1>
            <p className="text-gray-400 mb-4">Digital Creator & Developer</p>
            <p className="text-sm text-gray-500 max-w-md">
              Creating digital experiences and sharing knowledge about design, development, and creativity.
            </p>

            <div className="flex items-center mt-4 text-xs text-gray-500">
              <Eye className="h-4 w-4 mr-1" />
              <span>{viewCount.toLocaleString()} profile views</span>
            </div>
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
          <p>© {new Date().getFullYear()} Your Brand</p>
        </motion.div>
      </div>
    </div>
  )
}
