import { useState } from 'react'
import { ShieldCheck, FileSearch, AlertTriangle, CheckCircle2 } from 'lucide-react'

const SCORE = 85
const CRITERIA = [
  { label: 'Resume Structure', score: 85, color: 'emerald' },
  { label: 'Keyword Match', score: 72, color: 'amber' },
  { label: 'Contact Info', score: 100, color: 'emerald' },
  { label: 'Formatting', score: 90, color: 'emerald' },
  { label: 'Bullet Quality', score: 68, color: 'amber' },
]

const scoreColor = (s) =>
  s >= 80 ? 'emerald' : s >= 60 ? 'amber' : 'red'

const barColorMap = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
}

const textColorMap = {
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
  red: 'text-red-400',
}

// SVG circular dial
function CircularDial({ score, size = 180, stroke = 12 }) {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#27272a" strokeWidth={stroke}
        />
        {/* Progress arc */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-white">{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
    </div>
  )
}

export default function ATSScorePage() {
  const [jobDesc, setJobDesc] = useState('')
  const [checked, setChecked] = useState(true)

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck size={20} className="text-amber-500" />
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">ATS Checker</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-1">
          Check Your Resume's ATS Compatibility
        </h1>
        <p className="text-gray-400 text-sm">
          Paste a job description below to get a composite ATS score based on structure, keywords, formatting, and more.
        </p>
      </div>

      {/* Input section */}
      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 mb-6">
        <label className="block text-xs font-medium text-gray-400 mb-2">Job Description</label>
        <textarea
          rows={5}
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          placeholder="Paste the full job description here for keyword matching..."
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all resize-none"
        />
        <button
          onClick={() => setChecked(true)}
          className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-semibold text-sm hover:bg-amber-400 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/20"
        >
          <FileSearch size={15} />
          Check Resume Structure
        </button>
      </div>

      {/* Results */}
      {checked && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score dial card */}
          <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center">
            <CircularDial score={SCORE} />
            <div className="mt-4 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <span className="text-sm font-semibold text-emerald-400">Strong Resume</span>
            </div>
            <p className="text-xs text-gray-500 mt-1 text-center">
              Your resume scores well against ATS criteria.
            </p>
          </div>

          {/* Score breakdown */}
          <div className="lg:col-span-2 bg-[#18181b] border border-gray-800 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white mb-1">Score Breakdown</h3>
            <p className="text-xs text-gray-500 mb-5">How your resume performs across 5 key ATS criteria.</p>

            <div className="space-y-4">
              {CRITERIA.map((c) => {
                const color = scoreColor(c.score)
                return (
                  <div key={c.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-medium text-gray-300">{c.label}</span>
                      <span className={`text-xs font-bold ${textColorMap[color]}`}>
                        {c.score}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColorMap[color]} transition-all duration-700`}
                        style={{ width: `${c.score}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Warnings */}
            <div className="mt-6 pt-4 border-t border-gray-800 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle size={13} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-400">
                  <span className="text-amber-400 font-medium">2 keywords missing</span> — consider adding "CI/CD" and "TypeScript" from the job description.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle size={13} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-400">
                  <span className="text-amber-400 font-medium">Bullet impact</span> — some bullet points lack quantifiable results.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
