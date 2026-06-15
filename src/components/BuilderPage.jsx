import { useState } from 'react'
import {
  Bold, Italic, List, ChevronDown, Palette
} from 'lucide-react'

const TABS = ['Personal Info', 'Summary', 'Education']
const TEMPLATES = ['Classic', 'Modern', 'Minimal']
const COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#EF4444', '#8B5CF6']

const defaultPersonal = {
  fullName: 'Vishakha',
  email: 'cherry12@gmail.com',
  phone: '+1 (555) 234-5678',
  location: 'San Francisco, CA',
}

const defaultSummary =
  'Computer Science and Engineering student with an expected graduation date of May 2025. Passionate about building scalable web applications and contributing to open-source projects. Seeking a full-time software engineering role where I can apply my skills in React, Node.js, and cloud infrastructure to deliver impactful products.'

const defaultEducation = [
  {
    school: 'University of California, Berkeley',
    degree: 'B.S. Computer Science',
    year: '2021 – 2025',
    gpa: '3.8 / 4.0',
  },
]

export default function BuilderPage() {
  const [tab, setTab] = useState('Personal Info')
  const [template, setTemplate] = useState('Classic')
  const [accent, setAccent] = useState('#F59E0B')
  const [personal, setPersonal] = useState(defaultPersonal)
  const [summary, setSummary] = useState(defaultSummary)
  const [education, setEducation] = useState(defaultEducation)

  const InputField = ({ label, value, onChange, type = 'text', placeholder }) => (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all"
      />
    </div>
  )

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 min-h-[calc(100vh-100px)]">
      {/* LEFT: Forms */}
      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 flex flex-col">
        <h2 className="text-lg font-bold text-white mb-1">Resume Builder</h2>
        <p className="text-xs text-gray-500 mb-5">Fill in your details and watch the preview update live.</p>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-900 rounded-xl p-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-150 ${
                tab === t
                  ? 'bg-amber-500 text-gray-950'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {tab === 'Personal Info' && (
            <>
              <InputField
                label="Full Name"
                value={personal.fullName}
                onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
              />
              <InputField
                label="Email"
                type="email"
                value={personal.email}
                onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
              />
              <InputField
                label="Phone"
                value={personal.phone}
                onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
              />
              <InputField
                label="Location"
                value={personal.location}
                onChange={(e) => setPersonal({ ...personal, location: e.target.value })}
              />
            </>
          )}

          {tab === 'Summary' && (
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Professional Summary</label>
              <textarea
                rows={6}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all resize-none"
              />
              {/* Rich text toolbar */}
              <div className="flex items-center gap-1 mt-2 bg-gray-900 rounded-lg p-1.5 border border-gray-800 w-fit">
                {[Bold, Italic, List].map((Icon, i) => (
                  <button
                    key={i}
                    className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-gray-700 transition-all"
                  >
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'Education' && (
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3">
                  <InputField
                    label="School / University"
                    value={edu.school}
                    onChange={(e) => {
                      const next = [...education]
                      next[idx] = { ...edu, school: e.target.value }
                      setEducation(next)
                    }}
                  />
                  <InputField
                    label="Degree"
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...education]
                      next[idx] = { ...edu, degree: e.target.value }
                      setEducation(next)
                    }}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField
                      label="Year"
                      value={edu.year}
                      onChange={(e) => {
                        const next = [...education]
                        next[idx] = { ...edu, year: e.target.value }
                        setEducation(next)
                      }}
                    />
                    <InputField
                      label="GPA"
                      value={edu.gpa}
                      onChange={(e) => {
                        const next = [...education]
                        next[idx] = { ...edu, gpa: e.target.value }
                        setEducation(next)
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Live Preview */}
      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 flex flex-col">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <h2 className="text-lg font-bold text-white mr-auto">Live Preview</h2>

          {/* Template selector */}
          <div className="relative">
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 pr-8 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {TEMPLATES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Color picker */}
          <div className="flex items-center gap-1.5 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1.5">
            <Palette size={12} className="text-gray-400 mr-1" />
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setAccent(c)}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  accent === c ? 'border-white scale-125' : 'border-transparent hover:scale-110'
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
        </div>

        {/* A4 Paper */}
        <div className="flex-1 overflow-y-auto">
          <div
            className="bg-white rounded-lg shadow-2xl mx-auto"
            style={{ maxWidth: '595px', minHeight: '842px', padding: '48px 44px' }}
          >
            {/* Resume Header */}
            <div className="border-b-2 pb-4 mb-5" style={{ borderColor: accent }}>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                {personal.fullName}
              </h1>
              <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-2 text-xs text-gray-600">
                <span>{personal.email}</span>
                <span>{personal.phone}</span>
                <span>{personal.location}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-5">
              <h2
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: accent }}
              >
                Professional Summary
              </h2>
              <p className="text-xs text-gray-700 leading-relaxed">{summary}</p>
            </div>

            {/* Education */}
            <div>
              <h2
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: accent }}
              >
                Education
              </h2>
              {education.map((edu, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-gray-900">{edu.school}</p>
                      <p className="text-xs text-gray-600">{edu.degree}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">{edu.year}</p>
                      <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
