import { useState } from 'react'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import HomePage from './components/HomePage.jsx'
import BuilderPage from './components/BuilderPage.jsx'
import ATSScorePage from './components/ATSScorePage.jsx'
import JobBoardPage from './components/JobBoardPage.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import ProofPage from './components/ProofPage.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (page) {
      case 'home':        return <HomePage onNavigate={setPage} />
      case 'builder':     return <BuilderPage />
      case 'ats':         return <ATSScorePage />
      case 'jobs':        return <JobBoardPage />
      case 'settings':    return <SettingsPage />
      case 'proof':       return <ProofPage onNavigate={setPage} />
      case 'preview':     return <BuilderPage />
      default:            return <HomePage onNavigate={setPage} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="lg:ml-60 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-gray-950/80 backdrop-blur-md border-b border-gray-800 px-6 py-3 flex items-center gap-4">
          <button
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">Build v1.0</span>
            <div className="w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center text-[11px] font-bold text-gray-950">
              VS
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
