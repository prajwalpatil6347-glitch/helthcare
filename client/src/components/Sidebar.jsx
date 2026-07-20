const navItems = [
  { id: 'dashboard',    icon: '⚡', label: 'Dashboard',    badge: null },
  { id: 'patients',     icon: '🏥', label: 'Patients',     badge: '248' },
  { id: 'doctors',      icon: '👨‍⚕️', label: 'Medical Staff', badge: null },
  { id: 'appointments', icon: '📅', label: 'Appointments', badge: '12' },
  { id: 'reports',      icon: '📊', label: 'Reports',      badge: null },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <nav className="sidebar" id="sidebar-nav">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🩺</div>
        <div>
          <div className="sidebar-logo-text">
            MediCore
            <span className="sidebar-logo-sub">Healthcare Management</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="sidebar-nav">
        <div className="nav-section-title">Main Menu</div>
        {navItems.map(item => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            className={`nav-item${activePage === item.id ? ' active' : ''}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            <span className="nav-item-label">{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}

        <div className="nav-section-title" style={{ marginTop: 16 }}>System</div>
        <button className="nav-item" id="nav-settings">
          <span className="nav-item-icon">⚙️</span>
          <span className="nav-item-label">Settings</span>
        </button>
        <button className="nav-item" id="nav-help">
          <span className="nav-item-icon">❓</span>
          <span className="nav-item-label">Help & Support</span>
        </button>
      </div>

      {/* Footer user */}
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">DA</div>
          <div>
            <div className="user-name">Dr. Admin</div>
            <div className="user-role">System Administrator</div>
          </div>
        </div>
      </div>
    </nav>
  )
}
