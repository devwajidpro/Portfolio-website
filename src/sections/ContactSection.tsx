
"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  User,
  Mail,
  MessageSquare,
  Send,
  Share2,
} from "lucide-react";

import {
    SiFiverr,
  SiGithub,
  SiUpwork,
} from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import ScrollReveal from "@/components/ScrollReveal";


const socialLinks = [
  {
    name: "Let's Connect",
    platform: "on LinkedIn",
    username: "Wajid Ali",
    href: "https://linkedin.com/in/devwajidpro",
    icon: SlSocialLinkedin,
    color: "text-zinc-600 dark:text-zinc-300",
    bg: "bg-zinc-900/[0.06] dark:bg-white/[0.06]",
  },
  {
    name: "Github",
    platform: "@devwajidpro",
    username: "@devwajidpro",
    href: "https://github.com/devwajidpro",
    icon: SiGithub,
    color: "text-zinc-600 dark:text-zinc-300",
    bg: "bg-zinc-900/[0.06] dark:bg-white/[0.06]",
  },
  {
    name: "Fiverr",
    platform: "@devwajidpro",
    username: "@devwajidpro",
    href: "https://www.fiverr.com/devwajidpro",
    icon: SiFiverr,
    color: "text-zinc-600 dark:text-zinc-300",
    bg: "bg-zinc-900/[0.06] dark:bg-white/[0.06]",
  },
  {
    name: "Upwork",
    platform: "",
    username: "",
    href: "https://www.upwork.com/freelancers/~01756bc606e240601e",
    icon: SiUpwork,
    color: "text-zinc-600 dark:text-zinc-300",
    bg: "bg-zinc-900/[0.06] dark:bg-white/[0.06]",
  },
];

const inputClassName =
  "w-full rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.04] dark:bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-zinc-900 dark:text-white outline-none transition placeholder:text-zinc-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
    >("idle");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("sending");

    try {
        await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
            from_name: formData.name,
            from_email: formData.email,
            reply_to: formData.email,
            message: formData.message,
        },
        {
            publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
        );

        setStatus("success");

        setFormData({
        name: "",
        email: "",
        message: "",
        });

    } catch (error) {
        console.error("Email sending failed:", error);
        setStatus("error");
    }
    };

  return (
    <section
      id="Contact"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-5xl">

          {/* Heading */}
          <ScrollReveal>
            <div className="mb-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                Contact Me
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mb-10 flex justify-center text-center">
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                Have a project in mind or looking for a Full Stack Developer?
                Contact Wajid Ali to discuss web development projects,
                collaborations, or freelance opportunities.
              </p>
          </ScrollReveal>

          {/* Main Card */}
          <div className="mx-auto max-w-4xl rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.02] dark:bg-white/[0.02] p-4 sm:p-6 md:p-8">

            {/* Card Heading */}
            <div className="mb-6 flex items-center justify-between">
              <ScrollReveal delay={0.2}>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                  Get in Touch
                </h3>

                <p className="mt-2 text-xs leading-6 text-zinc-600 dark:text-zinc-400 sm:text-sm">
                  Have something to discuss? Send me a message and let&apos;s talk.
                </p>
              </ScrollReveal>

              <Share2
                size={28}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <ScrollReveal delay={0.3} className="relative">
                <label htmlFor="name" className="sr-only">
                  Your Name
                </label>
                <User
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  id="name"
                  autoComplete="name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className={inputClassName}
                />
              </ScrollReveal>

              {/* Email */}
              <ScrollReveal delay={0.4} className="relative">
                <label htmlFor="email" className="sr-only">
                  Your Email
                </label>

                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className={inputClassName}
                />
              </ScrollReveal>

              {/* Message */}
              <ScrollReveal delay={0.5} className="relative">
                <label htmlFor="message" className="sr-only">
                  Your Message
                </label>

                <MessageSquare
                  size={17}
                  className="absolute left-3 top-4 text-zinc-500"
                />

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className={`${inputClassName} resize-none`}
                />
              </ScrollReveal>

              {/* Submit Button */}
              <ScrollReveal delay={0.6}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send
                    size={16}
                    className={
                    status === "sending"
                        ? "animate-pulse"
                        : "transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    }
                  />

                  {status === "sending"
                      ? "Sending..."
                      : "Send Message"}
                </button>
              </ScrollReveal>


              {status === "success" && (
                <p
                    role="status"
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-center text-sm text-emerald-600 dark:text-emerald-400"
                >
                    ✓ Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p
                    role="alert"
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-600 dark:text-red-400"
                >
                    Failed to send message. Please try again.
                </p>
              )}
            </form>

            {/* Divider */}
            <div className="my-7 border-t border-zinc-200 dark:border-white/10" />

            {/* Social Links */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-4 sm:p-5">

              <ScrollReveal delay={0.7}>
                <h4 className="mb-5 flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-white">
                  <span className="h-0.5 w-5 bg-indigo-500" />
                  Connect With Me
                </h4>
              </ScrollReveal>

              <ScrollReveal delay={0.8} className="space-y-3">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={`Visit Wajid Ali's ${social.name === "Let's Connect" ? "LinkedIn" : social.name } profile`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-3 transition duration-300 hover:border-indigo-500/40 hover:bg-zinc-900/[0.06] dark:bg-white/[0.06]"
                    >

                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${social.bg} ${social.color}`}>
                        <Icon size={21} aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200 transition group-hover:text-indigo-700 dark:group-hover:text-indigo-700 dark:hover:text-indigo-300">
                          {social.name}
                        </p>

                        <p className="truncate text-xs text-zinc-500">
                          {social.platform}
                        </p>
                      </div>

                    </a>
                  );
                })}

              </ScrollReveal>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
