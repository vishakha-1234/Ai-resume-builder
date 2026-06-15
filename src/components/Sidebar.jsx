import {
  LayoutDashboard, Briefcase, BookmarkIcon, BarChart3, FileText,
  Mail, Mic, Target, ShieldCheck, PenTool, Eye, CheckCircle,
  ChevronLeft, Menu, Settings, X
} from 'lucide-react'

const navSections = [
  {
    label: 'Main',
    items: [
      { id: 'home', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'jobs', label: 'Jobs', icon: Briefcase },
      { id: 'saved', label: 'Saved Jobs', icon: BookmarkIcon },
      { id: 'analyze', label: 'Analyze', icon: BarChart3 },
      { id: 'applications', label: 'Applications', icon: FileText },
    ],
  },
  {
    label: 'Tools',
    items: [
      { id: 'cover', label: 'Cover Letter', icon: Mail },
      { id: 'interview', label: 'Interview Prep', icon: Mic },
      { id: 'skillgap', label: 'Skill Gap', icon: Target },
      { id: 'ats', label: 'ATS Checker', icon: ShieldCheck },
    ],
  },
  {
    label: 'Build',
    items: [
      { id: 'builder', label: 'Builder', icon: PenTool },
      { id: 'preview', label: 'Preview', icon: Eye },
      { id: 'proof', label: 'Proof', icon: CheckCircle },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

export default function Sidebar({ activePage, onNavigate, open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen z-40
          w-60 bg-[#0a0a0b] border-r border-gray-800
          flex flex-col transition-transform duration-300
          lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
              <FileText size={16} className="text-gray-950" />
            </div>
            <span className="text-white font-bold text-base tracking-tight">ResumeAI</span>
          </div>
          <button
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-600">
                {section.label}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const active = activePage === item.id
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => { onNavigate(item.id); onClose() }}
                        className={`
                          w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium
                          transition-all duration-150
                          ${active
                            ? 'bg-amber-500/10 text-amber-400 border-l-2 border-amber-500 pl-[10px]'
                            : 'text-gray-400 hover:bg-gray-800/60 hover:text-gray-200 border-l-2 border-transparent pl-[10px]'
                          }
                        `}
                      >
                        <Icon size={16} className={active ? 'text-amber-500' : ''} />
                        {item.label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom badge */}
        <div className="px-4 py-4 border-t border-gray-800">
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
            <p className="text-xs text-gray-500 mb-1">Build Status</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full w-[62%] bg-amber-500 rounded-full" />
              </div>
              <span className="text-xs text-amber-400 font-semibold">62%</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
