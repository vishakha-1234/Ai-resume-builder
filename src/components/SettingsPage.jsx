import { useState } from 'react'
import {
  Settings as GearIcon, FileText, Briefcase, Star, FolderOpen,
  Bold, Italic, Underline, List, AlignLeft, AlignCenter,
  Type, Palette
} from 'lucide-react'

const TEMPLATES = ['Classic', 'Modern', 'Minimal']
const COLORS = [
  { value: '#F59E0B', label: 'Amber' },
  { value: '#3B82F6', label: 'Blue' },
  { value: '#10B981', label: 'Emerald' },
  { value: '#EF4444', label: 'Red' },
  { value: '#8B5CF6', label: 'Violet' },
]

const STATS = [
  { label: 'ATS Score', value: '85/100', icon: FileText },
  { label: 'Experience', value: '0', icon: Briefcase },
  { label: 'Skills', value: '20', icon: Star },
  { label: 'Projects', value: '1', icon: FolderOpen },
]

const TOOLBAR_ICONS = [
  { icon: Bold, label: 'Bold' },
  { icon: Italic, label: 'Italic' },
  { icon: Underline, label: 'Underline' },
  { icon: List, label: 'Bullets' },
  { icon: AlignLeft, label: 'Left' },
  { icon: AlignCenter, label: 'Center' },
]

export default function SettingsPage() {
  const [template, setTemplate] = useState('Classic')
  const [accent, setAccent] = useState('#F59E0B')

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <GearIcon size={20} className="text-amber-500" />
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Preferences</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-1">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your resume preferences and data.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Status Card */}
        <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-1">Resume Status</h3>
          <p className="text-xs text-gray-500 mb-5">Overview of your current resume data.</p>

          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.label}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-amber-400">{s.value}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">{s.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Appearance Card */}
        <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-1">Appearance</h3>
          <p className="text-xs text-gray-500 mb-5">Customize the look of your resume.</p>

          {/* Template selector */}
          <div className="mb-5">
            <label className="block text-xs font-medium text-gray-400 mb-2.5">Template</label>
            <div className="flex gap-1.5 bg-gray-900 rounded-xl p-1.5">
              {TEMPLATES.map((t) => (
                <button
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-150 ${
                    template === t
                      ? 'bg-amber-500 text-gray-950'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Accent color */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2.5">Accent Color</label>
            <div className="flex items-center gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setAccent(c.value)}
                  title={c.label}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-150 hover:scale-110 ${
                    accent === c.value
                      ? 'border-white scale-110 shadow-lg'
                      : 'border-gray-700 hover:border-gray-500'
                  }`}
                  style={{ background: c.value }}
                />
              ))}
              <span className="ml-auto text-xs text-gray-500">
                Selected: <span className="text-amber-400 font-mono">{accent}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Preferences Card */}
        <div className="lg:col-span-2 bg-[#18181b] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-1">Formatting Defaults</h3>
          <p className="text-xs text-gray-500 mb-5">Set the default toolbar options for text editing.</p>

          <div className="flex flex-wrap gap-2">
            {TOOLBAR_ICONS.map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-xs text-gray-400 hover:text-white hover:border-gray-600 hover:bg-gray-800 transition-all duration-150"
              >
                <Icon size={14} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* Additional settings */}
          <div className="mt-6 pt-5 border-t border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-300">Auto-save</p>
                <p className="text-[10px] text-gray-600">Automatically save changes to localStorage</p>
              </div>
              <div className="w-9 h-5 bg-amber-500 rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-all" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-300">Show ATS tips</p>
                <p className="text-[10px] text-gray-600">Display inline ATS optimization hints</p>
              </div>
              <div className="w-9 h-5 bg-amber-500 rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-all" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-300">Spell check</p>
                <p className="text-[10px] text-gray-600">Enable real-time spell checking in editor</p>
              </div>
              <div className="w-9 h-5 bg-gray-700 rounded-full relative cursor-pointer">
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-gray-400 rounded-full transition-all" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
