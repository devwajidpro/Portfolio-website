import { ArrowUpRight, Mail } from 'lucide-react'
import Link from 'next/link'

const Button = () => {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* Primary — plain bold text link, not a filled button */}
      <Link
        href="#Portfolio"
        className="inline-flex items-center gap-1 text-sm font-bold text-zinc-900 transition-colors duration-200 hover:text-zinc-500 dark:text-white dark:hover:text-zinc-400"
      >
        View Projects
        <ArrowUpRight className="h-4 w-4" />
      </Link>

      {/* Secondary — muted text link */}
      <Link
        href="#Contact"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      >
        Contact
        <Mail className="h-4 w-4" />
      </Link>
    </div>
  )
}

export default Button
