
'use client'

import Link from "next/link"
import React, { useState } from "react"
import useActiveSection from "@/hooks/useActiveSection"
import ThemeToggle from "@/components/ThemeToggle"

const navLinks = [
    { name: "Home", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Portfolio", href: "#Portfolio" },
    { name: "Contact", href: "#Contact" },
]

const Navbar = () => {
    const [open, setOpen] = useState(false)

    const activeSection = useActiveSection()

    const handleNavigation = () => {
        setOpen(false)
    }

    const linkClasses = (name: string) => `
        text-sm transition-colors duration-200
        ${activeSection === name
            ? "font-semibold text-zinc-900 dark:text-white"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        }
    `

    return (
        <header className="border-b border-zinc-200 dark:border-white/10">
            <nav className="mx-auto flex h-14 w-full max-w-[660px] items-center justify-between px-6">
                {/* Wordmark — lowercase, small */}
                <Link
                    href="#Home"
                    onClick={handleNavigation}
                    className="text-base font-bold lowercase tracking-tight text-zinc-900 dark:text-white"
                >
                    wajid ali
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-6 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={handleNavigation}
                            className={linkClasses(link.name)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Theme toggle + mobile menu button — the toggle is
                    visible on desktop and mobile. */}
                <div className="flex items-center gap-1">
                    <ThemeToggle />

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle Menu"
                        aria-expanded={open}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-300 md:hidden"
                    >
                    {open ? (
                        <svg width="20" height="20" viewBox="0 0 24 24"
                            aria-hidden="true" focusable="false"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24"
                            aria-hidden="true" focusable="false"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round">
                            <path d="M4 6H20M4 12H20M4 18H20" />
                        </svg>
                    )}
                </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`
                ${open ? "flex" : "hidden"}
                flex-col items-start gap-4
                border-t border-zinc-200 dark:border-white/10
                px-6 py-5
                md:hidden
            `}>
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={handleNavigation}
                        className={linkClasses(link.name)}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </header>
    )
}

export default Navbar
