
'use client'

import Link from "next/link"
import React, { useState } from "react"
import useActiveSection from "@/hooks/useActiveSection"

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
        relative font-medium transition-colors duration-200
        ${activeSection === name
            ? "text-indigo-400"
            : "text-zinc-400 hover:text-white"
        }
    `

    const underlineClasses = (name: string) => `
        absolute -bottom-1 left-0 h-0.5 w-full
        origin-left bg-indigo-500
        transition-transform duration-200
        ${activeSection === name
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100"
        }
    `

    return (
        <nav className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#09090b]/90 px-6 backdrop-blur sm:px-8 lg:px-12">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
                {/* Logo */}
                <Link
                    href="#Home"
                    onClick={handleNavigation}
                    className="text-xl font-bold tracking-tight text-white"
                >
                    Wajid Ali
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={handleNavigation}
                            className={`group ${linkClasses(link.name)}`}
                        >
                            {link.name}

                            <span className={underlineClasses(link.name)} />
                        </Link>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle Menu"
                    aria-expanded={open}
                    className="text-zinc-300 md:hidden"
                >
                    {open ? (
                        <svg width="22" height="22" viewBox="0 0 24 24"
                            aria-hidden="true" focusable="false"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg width="22" height="22" viewBox="0 0 24 24"
                            aria-hidden="true" focusable="false"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round">
                            <path d="M4 6H20M4 12H20M4 18H20" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`
                ${open ? "flex" : "hidden"}
                absolute top-full left-0 w-full
                flex-col items-start gap-6
                border-b border-white/10 bg-[#09090b]
                px-6 py-6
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

        </nav>
    )
}

export default Navbar
