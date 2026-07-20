import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar  from './components/Topbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Patients  from './pages/Patients.jsx'
import Doctors   from './pages/Doctors.jsx'
import Appointments from './pages/Appointments.jsx'
import Reports   from './pages/Reports.jsx'
import ToastContainer from './components/Toast.jsx'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [toasts, setToasts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const addToast = (msg, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }

  const pages = {
    dashboard:    <Dashboard    addToast={addToast} />,
    patients:     <Patients     addToast={addToast} searchQuery={searchQuery} />,
    doctors:      <Doctors      addToast={addToast} />,
    appointments: <Appointments addToast={addToast} />,
    reports:      <Reports />,
  }

  const pageTitles = {
    dashboard:    { title: 'Dashboard',    sub: 'Welcome back, Dr. Admin 👋' },
    patients:     { title: 'Patients',     sub: 'Manage and view all patient records' },
    doctors:      { title: 'Medical Staff', sub: 'Doctors and specialists directory' },
    appointments: { title: 'Appointments', sub: 'Schedule and track appointments' },
    reports:      { title: 'Reports & Analytics', sub: 'Insights and performance metrics' },
  }

  return (
    <div className="app-wrapper">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <Topbar
          title={pageTitles[activePage].title}
          subtitle={pageTitles[activePage].sub}
          onSearch={setSearchQuery}
        />
        <div className="page-content">
          {pages[activePage] || pages.dashboard}
        </div>
      </div>
      <ToastContainer toasts={toasts} />
    </div>
  )
}
