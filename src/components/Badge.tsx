
import { Sparkles } from "lucide-react"

export default function Badge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
      <Sparkles className="h-4 w-4 text-indigo-400" />
      <span className="text-xs font-medium text-zinc-300 sm:text-sm">
        Ready to Innovate
      </span>
    </div>
  )
}
