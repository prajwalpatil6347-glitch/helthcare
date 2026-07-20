import { useEffect, useRef } from 'react'

// ---- Stat Card ----
function StatCard({ icon, iconColor, title, value, trend, trendDir, topColor }) {
  return (
    <div className={`stat-card ${topColor}`}>
      <div className="stat-header">
        <div className={`stat-icon ${iconColor}`}>{icon}</div>
        <span className={`stat-trend ${trendDir}`}>
          {trendDir === 'up' ? '▲' : '▼'} {trend}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{title}</div>
    </div>
  )
}

// ---- Bar Chart ----
const chartData = [
  { label: 'Mon', patients: 42, color: '#6c63ff' },
  { label: 'Tue', patients: 68, color: '#6c63ff' },
  { label: 'Wed', patients: 55, color: '#6c63ff' },
  { label: 'Thu', patients: 80, color: '#00d4aa' },
  { label: 'Fri', patients: 73, color: '#6c63ff' },
  { label: 'Sat', patients: 38, color: '#6c63ff' },
  { label: 'Sun', patients: 25, color: '#6c63ff' },
]
const maxVal = Math.max(...chartData.map(d => d.patients))

function BarChart() {
  return (
    <div className="chart-container">
      {chartData.map((d, i) => (
        <div key={i} className="chart-bar-wrap">
          <span className="chart-bar-val">{d.patients}</span>
          <div
            className="chart-bar"
            style={{
              height: `${(d.patients / maxVal) * 100}%`,
              background: d.color === '#00d4aa'
                ? 'linear-gradient(180deg, #00d4aa, #00a882)'
                : 'linear-gradient(180deg, #6c63ff, #4a42dd)',
              opacity: d.color === '#00d4aa' ? 1 : 0.7,
            }}
          />
          <span className="chart-bar-label">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

// ---- Recent Appointments ----
const recentAppts = [
  { time: '09:00 AM', patient: 'Sarah Johnson',   type: 'General Checkup',  status: 'confirmed' },
  { time: '10:30 AM', patient: 'Michael Chen',    type: 'Cardiology Consult', status: 'pending' },
  { time: '11:15 AM', patient: 'Emma Williams',   type: 'Lab Results Review', status: 'confirmed' },
  { time: '02:00 PM', patient: 'Robert Garcia',   type: 'Orthopedic Follow-up', status: 'pending' },
  { time: '03:45 PM', patient: 'Priya Sharma',    type: 'Pediatrics',       status: 'confirmed' },
]

// ---- Activity Feed ----
const activities = [
  { dot: 'purple', text: <><strong>Dr. Patel</strong> admitted a new patient</>,      time: '2 min ago' },
  { dot: 'green',  text: <><strong>Lab results</strong> ready for Emma Williams</>,    time: '15 min ago' },
  { dot: 'orange', text: <><strong>Appointment rescheduled</strong> – Robert Garcia</>, time: '32 min ago' },
  { dot: 'red',    text: <><strong>Critical alert:</strong> ICU Bed 3 — patient stable</>, time: '1 hr ago' },
  { dot: 'purple', text: <><strong>New patient</strong> Michael Chen registered</>,    time: '2 hr ago' },
]

// ---- Dept Usage ----
const departments = [
  { name: 'Cardiology',  count: 48, pct: 75, color: '#6c63ff' },
  { name: 'Orthopedics', count: 35, pct: 55, color: '#00d4aa' },
  { name: 'Pediatrics',  count: 62, pct: 90, color: '#ffa94d' },
  { name: 'Neurology',   count: 29, pct: 45, color: '#4dabf7' },
  { name: 'Oncology',    count: 21, pct: 33, color: '#ff6b6b' },
]

export default function Dashboard({ addToast }) {
  return (
    <>
      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="🏥" iconColor="purple" topColor="purple"
          title="Total Patients"   value="1,248" trend="12%" trendDir="up" />
        <StatCard icon="👨‍⚕️" iconColor="green"  topColor="green"
          title="Active Doctors"   value="86"    trend="3%"  trendDir="up" />
        <StatCard icon="📅" iconColor="orange" topColor="orange"
          title="Today's Appointments" value="34" trend="5%" trendDir="down" />
        <StatCard icon="🛏️" iconColor="blue"   topColor="blue"
          title="Occupied Beds"    value="128"   trend="8%"  trendDir="up" />
      </div>

      {/* Row 1 */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Bar chart */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Weekly Patient Admissions
                <span>Admissions per day this week</span>
              </div>
              <button className="btn-secondary btn-sm" id="chart-filter-btn">This Week</button>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            <BarChart />
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Today's Appointments
                <span>July 19, 2026</span>
              </div>
              <span className="badge badge-purple">{recentAppts.length} Total</span>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            {recentAppts.map((a, i) => (
              <div key={i} className="appt-card">
                <div className="appt-time">{a.time}</div>
                <div className="appt-info">
                  <div className="appt-patient">{a.patient}</div>
                  <div className="appt-type">{a.type}</div>
                </div>
                <span className={`badge ${a.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid-2">
        {/* Department Occupancy */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Department Occupancy
                <span>Bed utilization by department</span>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            {departments.map((d, i) => (
              <div key={i} className="prog-bar-wrap">
                <div className="prog-bar-head">
                  <strong>{d.name}</strong>
                  <span>{d.count} patients</span>
                </div>
                <div className="prog-bar-track">
                  <div
                    className="prog-bar-fill"
                    style={{ width: `${d.pct}%`, background: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Recent Activity
                <span>Live system events</span>
              </div>
              <span className="pulse" style={{ color: 'var(--secondary)', fontSize: '0.75rem' }}>● Live</span>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            {activities.map((a, i) => (
              <div key={i} className="activity-item">
                <div className={`activity-dot ${a.dot}`} />
                <div>
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
