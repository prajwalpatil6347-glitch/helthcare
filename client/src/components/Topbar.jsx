export default function Topbar({ title, subtitle, onSearch }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-title">{title}</div>
        <div className="topbar-subtitle">{subtitle}</div>
      </div>

      <div className="topbar-right">
        {/* Search */}
        <div className="topbar-search">
          <span className="topbar-search-icon">🔍</span>
          <input
            id="topbar-search-input"
            type="text"
            placeholder="Search patients, doctors..."
            onChange={e => onSearch(e.target.value)}
          />
        </div>

        {/* Notification bell */}
        <button className="topbar-btn" id="topbar-notif-btn" title="Notifications">
          🔔
          <span className="notif-dot"></span>
        </button>

        {/* Calendar */}
        <button className="topbar-btn" id="topbar-calendar-btn" title="Calendar">
          📅
        </button>
      </div>
    </header>
  )
}
