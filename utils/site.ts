import type { NavItem, SocialLink } from "@/types";

const name = "Wajid Ali";
const handle = "devwajidpro";
const email = "devwajidpro@gmail.com";
const jobTitle = "Full Stack Developer";
const city = "Sheikhupura";
const country = "Pakistan";

export const siteConfig = {
  name,
  fullName: name,
  handle,
  title: `${name} | ${jobTitle} | ${handle}`,
  description: `Full Stack Developer and Computer Science student from ${city}, ${country}, building modern web applications and AI-powered solutions with Next.js, React, TypeScript, and Node.js.`,
  url: "https://www.devwajidpro.com",
  blogUrl: "https://devwajidpro.hashnode.dev/",
  ogImage: "/og-image.png",
  email,
  jobTitle,
  location: `${city}, ${country}`,
  address: { city, countryCode: "PK" },
  socialProfiles: {
    github: `https://github.com/${handle}`,
    linkedin: `https://linkedin.com/in/${handle}`,
    x: `https://x.com/${handle}`,
    instagram: `https://www.instagram.com/${handle}/`,
    upwork: `https://www.upwork.com/freelancers/~01756bc606e240601e`,
    fiverr: `https://www.fiverr.com/${handle}`,
    email: `mailto:${email}`,
  },
};

export const navItems: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: siteConfig.socialProfiles.github },
  { name: "LinkedIn", url: siteConfig.socialProfiles.linkedin },
  { name: "X", url: siteConfig.socialProfiles.x },
  { name: "Hashnode", url: siteConfig.blogUrl },
  { name: "Email", url: siteConfig.socialProfiles.email },
  { name: "Fiverr", url: siteConfig.socialProfiles.fiverr },
  { name: "Upwork", url: siteConfig.socialProfiles.upwork },
  { name: "CV", url: "/Wajid_Ali_CV.pdf" },
];
