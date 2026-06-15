import { useState } from 'react'
import {
  Search, MapPin, Wifi, DollarSign, Clock, Bookmark, Share2,
  Briefcase, Building2
} from 'lucide-react'

const FILTERS = ['All', 'Remote', 'Full-time', 'Hybrid', 'Contract']

const JOBS = [
  {
    id: 1,
    title: 'Frontend Engineer',
    company: 'Stripe',
    logo: 'S',
    logoColor: '#6366F1',
    location: 'San Francisco, CA',
    type: 'Remote',
    salary: '$140k – $200k',
    posted: '2d ago',
    match: 82,
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Vercel',
    logo: 'V',
    logoColor: '#000000',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130k – $180k',
    posted: '3d ago',
    match: 78,
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 3,
    title: 'Senior React Developer',
    company: 'Linear',
    logo: 'L',
    logoColor: '#5E6AD2',
    location: 'New York, NY',
    type: 'Hybrid',
    salary: '$160k – $220k',
    posted: '5d ago',
    match: 74,
    tags: ['React', 'GraphQL', 'AWS'],
  },
  {
    id: 4,
    title: 'UI Engineer',
    company: 'Figma',
    logo: 'F',
    logoColor: '#A259FF',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k – $210k',
    posted: '1w ago',
    match: 71,
    tags: ['TypeScript', 'WebGL', 'CSS'],
  },
  {
    id: 5,
    title: 'Software Engineer II',
    company: 'Notion',
    logo: 'N',
    logoColor: '#000000',
    location: 'Remote',
    type: 'Remote',
    salary: '$145k – $195k',
    posted: '4d ago',
    match: 68,
    tags: ['React', 'Kotlin', 'Redis'],
  },
]

export default function JobBoardPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = JOBS.filter((j) => {
    const matchesFilter =
      activeFilter === 'All' || j.type === activeFilter
    const matchesSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase size={20} className="text-amber-500" />
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Job Board</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-1">Job Board</h1>
        <p className="text-gray-400 text-sm">
          {filtered.length} matching roles — sorted by resume match
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles or companies..."
            className="w-full bg-[#18181b] border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-all"
          />
        </div>

        {/* Filter pills */}
        <div className="flex gap-1.5 bg-[#18181b] border border-gray-800 rounded-xl p-1.5 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                activeFilter === f
                  ? 'bg-amber-500 text-gray-950'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-3">
        {filtered.map((job) => (
          <div
            key={job.id}
            className="group bg-[#18181b] border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-all duration-200 hover:shadow-lg hover:shadow-black/20"
          >
            <div className="flex gap-4 items-start">
              {/* Logo */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-white text-base flex-shrink-0 border border-gray-700"
                style={{ background: job.logoColor + '33', color: job.logoColor }}
              >
                {job.logo}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Building2 size={11} className="text-gray-500" />
                      <span className="text-xs text-gray-400">{job.company}</span>
                    </div>
                  </div>

                  {/* Right side: match + apply + icons */}
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    {/* Match badge */}
                    <div
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        job.match >= 75
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      }`}
                    >
                      {job.match}% match
                    </div>
                    <button className="px-4 py-1.5 rounded-lg bg-amber-500 text-gray-950 text-xs font-semibold hover:bg-amber-400 transition-all duration-150 hover:scale-105">
                      Apply
                    </button>
                    <button className="p-1.5 rounded-lg text-gray-500 hover:text-amber-400 hover:bg-gray-800 transition-all">
                      <Bookmark size={14} />
                    </button>
                    <button className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-all">
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={10} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Wifi size={10} /> {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={10} /> {job.salary}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} /> {job.posted}
                  </span>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-gray-800 text-gray-400 text-[10px] font-medium border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Briefcase size={32} className="text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No jobs match your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
