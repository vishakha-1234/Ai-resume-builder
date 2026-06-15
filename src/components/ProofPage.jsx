import {
  Trophy, Share2, Sparkles, Globe, ArrowRight,
  PenTool, Eye, ChevronRight, Circle
} from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Problem Definition', done: false },
  { id: 2, label: 'Market Research', done: false },
  { id: 3, label: 'Architecture', done: false },
  { id: 4, label: 'High-Level Design', done: false },
  { id: 5, label: 'Low-Level Design', done: false },
]

const CARDS = [
  {
    label: 'Resume Builder',
    icon: PenTool,
    desc: 'Fill in your resume details with live preview.',
    page: 'builder',
  },
  {
    label: 'Preview',
    icon: Eye,
    desc: 'Review your formatted resume before exporting.',
    page: 'preview',
  },
]

export default function ProofPage({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Home</span>
          <ChevronRight size={12} />
          <span className="text-amber-400 font-medium">/proof</span>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-700 text-gray-300 text-xs font-semibold hover:bg-gray-800 hover:border-gray-600 transition-all">
            <Share2 size={12} />
            Share
          </button>
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-500 transition-all hover:scale-105">
            <Sparkles size={12} />
            Upgrade
          </button>
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-all hover:scale-105">
            <Globe size={12} />
            Publish
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-8 text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-4">
          <Trophy size={32} className="text-amber-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-2">Proof of Work</h1>
        <p className="text-gray-400 text-sm max-w-md mx-auto">
          Complete all 8 build steps to generate your submission. Each step produces an artifact that strengthens your application.
        </p>
      </div>

      {/* Side-by-side cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {CARDS.map((card) => {
          const Icon = card.icon
          return (
            <button
              key={card.label}
              onClick={() => onNavigate(card.page)}
              className="group bg-[#18181b] border border-gray-800 rounded-2xl p-5 text-left hover:border-amber-500/40 transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/5"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <Icon size={16} className="text-amber-500" />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                  {card.label}
                </h3>
              </div>
              <p className="text-xs text-gray-500">{card.desc}</p>
              <div className="flex items-center gap-1 mt-3 text-amber-400 text-xs font-semibold">
                Open
                <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Build Track Checklist */}
      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-bold text-white">Build Track Artifacts</h3>
            <p className="text-xs text-gray-500">Complete each step to unlock your final proof.</p>
          </div>
          <span className="text-xs text-gray-600">0 / {STEPS.length} complete</span>
        </div>

        <div className="space-y-1.5">
          {STEPS.map((step, idx) => (
            <div
              key={step.id}
              className="flex items-center gap-4 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3.5 hover:border-gray-700 transition-all group"
            >
              {/* Radio / check */}
              <div className="flex items-center justify-center flex-shrink-0">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    step.done
                      ? 'bg-amber-500 border-amber-500'
                      : 'border-gray-600 group-hover:border-amber-500/50'
                  }`}
                >
                  {step.done && (
                    <div className="w-2 h-2 bg-gray-950 rounded-full" />
                  )}
                </div>
              </div>

              {/* Step number + label */}
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-gray-600 font-semibold uppercase tracking-wide">
                  Step {step.id}
                </span>
                <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {step.label}
                </p>
              </div>

              {/* Start link */}
              <button className="flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors opacity-70 group-hover:opacity-100">
                Start
                <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
