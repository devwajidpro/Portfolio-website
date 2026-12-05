import { Code, FileText } from 'lucide-react'
import Link from 'next/link'

const Button = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">

      {/* CV Button — primary */}
      <Link
          href="/Wajid_Ali_CV.pdf"
          download="Wajid-Ali-CV.pdf"
        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-500 sm:text-base"
      >
          Download CV
         <FileText className="h-4 w-4" />
      </Link>

      {/* Project Button — secondary */}
      <Link
        href="#Portfolio"
        className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-900/[0.06] dark:bg-white/[0.06] sm:text-base"
      >
        View Projects
        <Code className="h-4 w-4" />
      </Link>

    </div>
  )
}

export default Button
