import React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiUpwork } from 'react-icons/si'
import './../../public/fiverr.svg'
import Image from 'next/image'

const socialLinks = [
  {
    href: "https://github.com/devwajidpro",
    label: "Visit Wajid Ali's GitHub profile",
    icon: <FaGithub aria-hidden="true" className="h-5 w-5" />,
  },
  {
    href: "https://www.linkedin.com/in/devwajidpro/",
    label: "Visit Wajid Ali's LinkedIn profile",
    icon: <FaLinkedinIn aria-hidden="true" className="h-5 w-5" />,
  },
  {
    href: "https://www.fiverr.com/devwajidpro",
    label: "Visit Wajid Ali's Fiverr profile",
    icon: <Image width={20} height={20} src="/fiverr.svg" alt="Fiverr" aria-hidden="true" />,
  },
  {
    href: "https://www.upwork.com/freelancers/~01756bc606e240601e",
    label: "Visit Wajid Ali's Upwork profile",
    icon: <SiUpwork aria-hidden="true" className="h-5 w-5" />,
  },
]

const SocialMediaIcons = () => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks.map((social) => (
        <a
          key={social.href}
          href={social.href}
          aria-label={social.label}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-300 transition-colors duration-200 hover:border-indigo-500/50 hover:text-zinc-900 dark:hover:text-white"
        >
          {social.icon}
        </a>
      ))}
    </div>
  )
}

export default SocialMediaIcons
