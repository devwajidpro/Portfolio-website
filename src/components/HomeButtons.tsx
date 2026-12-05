import { ExternalLink, Mail } from 'lucide-react'
import Link from 'next/link'

const Button = () => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Projects Button — primary */}
      <Link
        href="#Portfolio"
        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-500 sm:text-base"
      >
        Projects
        <ExternalLink className="h-4 w-4" />
      </Link>

      {/* Contact Button — secondary */}
      <Link
        href="#Contact"
        className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-900/[0.06] dark:bg-white/[0.06] sm:text-base"
      >
        Contact
        <Mail className="h-4 w-4" />
      </Link>
    </div>
  )
}

export default Button
