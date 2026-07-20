// Monthly data for a visual bar chart
const monthlyData = [
  { m: 'Jan', patients: 180, revenue: 92 },
  { m: 'Feb', patients: 210, revenue: 108 },
  { m: 'Mar', patients: 195, revenue: 100 },
  { m: 'Apr', patients: 240, revenue: 125 },
  { m: 'May', patients: 225, revenue: 115 },
  { m: 'Jun', patients: 260, revenue: 134 },
  { m: 'Jul', patients: 248, revenue: 128 },
]
const maxP = Math.max(...monthlyData.map(d => d.patients))

const topDoctors = [
  { name: 'Dr. Priya Roy',     spec: 'Pediatrics',   patients: 67, rating: 4.9, avatar: 'PR', color: 'pink' },
  { name: 'Dr. Anjali Patel',  spec: 'Cardiology',   patients: 52, rating: 4.9, avatar: 'AP', color: 'purple' },
  { name: 'Dr. Vikram Mehta',  spec: 'Orthopedics',  patients: 45, rating: 4.6, avatar: 'VM', color: 'blue' },
  { name: 'Dr. Rahul Gupta',   spec: 'Endocrinology',patients: 38, rating: 4.7, avatar: 'RG', color: 'green' },
]

const kpiData = [
  { label: 'Patient Satisfaction', val: 94, color: '#00d4aa' },
  { label: 'Bed Occupancy Rate',   val: 78, color: '#6c63ff' },
  { label: 'Staff Utilization',    val: 85, color: '#ffa94d' },
  { label: 'Recovery Rate',        val: 91, color: '#4dabf7' },
]

export default function Reports() {
  return (
    <>
      <div className="section-header" style={{ marginBottom: 24 }}>
        <div className="section-title">
          Analytics & Reports
          <span>Performance metrics for 2026</span>
        </div>
        <button id="export-report-btn" className="btn-primary">⬇ Export Report</button>
      </div>

      {/* KPI row */}
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        {[
          { label: 'Revenue (Jul)',     val: '$128K', icon: '💰', c: 'green'  },
          { label: 'New Patients',      val: '248',   icon: '🏥', c: 'purple' },
          { label: 'Surgeries (Jul)',   val: '34',    icon: '🔬', c: 'orange' },
          { label: 'Avg. Wait Time',    val: '12 min',icon: '⏱️', c: 'blue'   },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.c}`}>
            <div className="stat-header">
              <div className={`stat-icon ${s.c}`}>{s.icon}</div>
              <span className="stat-trend up">▲ 8%</span>
            </div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Monthly Patients Chart */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Monthly Patient Volume
                <span>Jan – Jul 2026</span>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            <div className="chart-container">
              {monthlyData.map((d, i) => (
                <div key={i} className="chart-bar-wrap">
                  <span className="chart-bar-val">{d.patients}</span>
                  <div
                    className="chart-bar"
                    style={{
                      height: `${(d.patients / maxP) * 100}%`,
                      background: i === monthlyData.length - 1
                        ? 'linear-gradient(180deg, #00d4aa, #00a882)'
                        : 'linear-gradient(180deg, #6c63ff80, #4a42dd80)',
                    }}
                  />
                  <span className="chart-bar-label">{d.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KPI Progress */}
        <div className="card">
          <div className="card-header">
            <div className="section-header">
              <div className="section-title">
                Key Performance Indicators
                <span>Current period averages</span>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            {kpiData.map((k, i) => (
              <div key={i} className="prog-bar-wrap">
                <div className="prog-bar-head">
                  <strong>{k.label}</strong>
                  <span style={{ color: k.color, fontWeight: 700 }}>{k.val}%</span>
                </div>
                <div className="prog-bar-track">
                  <div className="prog-bar-fill" style={{ width: `${k.val}%`, background: k.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Doctors Table */}
      <div className="card">
        <div className="card-header">
          <div className="section-header">
            <div className="section-title">
              Top Performing Doctors
              <span>Based on patient volume and rating</span>
            </div>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Patients</th>
                  <th>Rating</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {topDoctors.map((d, i) => (
                  <tr key={i}>
                    <td>
                      <span style={{
                        fontSize: '1rem',
                        fontWeight: 800,
                        color: i === 0 ? '#ffd700' : i === 1 ? '#c0c0c0' : i === 2 ? '#cd7f32' : 'var(--text-muted)'
                      }}>
                        #{i + 1}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-12" style={{ alignItems: 'center' }}>
                        <div className={`avatar avatar-sm avatar-${d.color}`}>{d.avatar}</div>
                        <span className="fw-600" style={{ color: 'var(--text-primary)' }}>{d.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--secondary)' }}>{d.spec}</td>
                    <td><span className="badge badge-purple">{d.patients}</span></td>
                    <td>
                      <span style={{ color: 'var(--warning)', fontWeight: 700 }}>
                        ★ {d.rating}
                      </span>
                    </td>
                    <td>
                      <div className="prog-bar-track" style={{ width: 80, display: 'inline-block' }}>
                        <div className="prog-bar-fill"
                          style={{ width: `${(d.patients / 70) * 100}%`, background: 'var(--grad-primary)' }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
