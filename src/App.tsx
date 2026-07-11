import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Overview from './components/Overview'
import Commits from './components/Commits'
import PRBoard from './components/PRBoard'
import Team from './components/Team'
import MemberDetail from './components/MemberDetail'

type Page = 'overview' | 'commits' | 'prboard' | 'team' | 'member'

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [currentPage, setCurrentPage] = useState<Page>('overview')

  useEffect(() => {
    if (location.pathname === '/dashboard' || location.pathname === '/') {
      setCurrentPage('overview')
    } else if (location.pathname === '/dashboard/commits') {
      setCurrentPage('commits')
    } else if (location.pathname === '/dashboard/prboard') {
      setCurrentPage('prboard')
    } else if (location.pathname === '/dashboard/members') {
      setCurrentPage('team')
    } else if (location.pathname.startsWith('/dashboard/members/')) {
      setCurrentPage('member')
    }
  }, [location.pathname])

  const getPageTitle = () => {
    switch (currentPage) {
      case 'overview':
        return '总览'
      case 'commits':
        return '提交记录'
      case 'prboard':
        return 'PR 看板'
      case 'team':
        return '团队成员'
      case 'member':
        return '成员详情'
      default:
        return '总览'
    }
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-title">Smart Git</h1>
        </div>
        <nav className="sidebar-nav">
          <div
            className={`nav-item ${currentPage === 'overview' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard')}
          >
            📊 总览
          </div>
          <div
            className={`nav-item ${currentPage === 'commits' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard/commits')}
          >
            📝 提交记录
          </div>
          <div
            className={`nav-item ${currentPage === 'prboard' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard/prboard')}
          >
            🔀 PR 看板
          </div>
          <div
            className={`nav-item ${currentPage === 'team' || currentPage === 'member' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard/members')}
          >
            👥 团队成员
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <div className="main-header">
          <h2 className="main-title">{getPageTitle()}</h2>
        </div>
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/dashboard" element={<Overview />} />
            <Route path="/dashboard/commits" element={<Commits />} />
            <Route path="/dashboard/prboard" element={<PRBoard />} />
            <Route path="/dashboard/members" element={<Team />} />
            <Route path="/dashboard/members/:id" element={<MemberDetail />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Dashboard />
    </BrowserRouter>
  )
}

export default App