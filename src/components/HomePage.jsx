import { ArrowRight, CheckCircle2, Eye } from 'lucide-react'

const stats = [
  { value: '100pt', label: 'ATS Score' },
  { value: '3', label: 'Templates' },
  { value: '5', label: 'Accent Colors' },
  { value: '11', label: 'Score Criteria' },
]

const features = [
  'Auto-save to localStorage',
  'No account required',
  'Print-ready PDF',
]

export default function HomePage({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center px-4">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <span className="text-xs font-medium text-amber-400 tracking-wide">
          BuildFast Premium Build — Project 2
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight max-w-3xl mb-6">
        Build a Resume{' '}
        <span className="text-amber-400">That Gets Read.</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
        Craft a clean, ATS-optimized resume with live preview, smart bullet guidance,
        and real-time scoring. Built for engineers who want to ship fast and land roles
        that matter.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-2xl mb-12">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center">
            <span className="text-2xl font-bold text-amber-400">{s.value}</span>
            <span className="text-xs text-gray-500 mt-0.5">{s.label}</span>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 mb-12">
        <button
          onClick={() => onNavigate('builder')}
          className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-gray-950 font-semibold text-sm hover:bg-amber-400 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/20"
        >
          Start Building
          <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={() => onNavigate('builder')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-700 text-gray-300 font-semibold text-sm hover:bg-gray-800 hover:border-gray-600 transition-all duration-200"
        >
          <Eye size={15} />
          View Preview
        </button>
      </div>

      {/* Feature checkmarks */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
        {features.map((f) => (
          <div key={f} className="flex items-center gap-2">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs text-gray-500">{f}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
