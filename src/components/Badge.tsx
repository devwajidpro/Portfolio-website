
import { Sparkles } from "lucide-react"

export default function Badge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.04] dark:bg-white/[0.04] px-4 py-2">
      <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300 sm:text-sm">
        Ready to Innovate
      </span>
    </div>
  )
}
