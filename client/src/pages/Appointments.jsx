import { useState } from 'react'

const initAppts = [
  { id: 1, patient: 'Sarah Johnson',  doctor: 'Dr. Patel',   date: '2026-07-19', time: '09:00', type: 'Checkup',       status: 'Confirmed' },
  { id: 2, patient: 'Michael Chen',   doctor: 'Dr. Gupta',   date: '2026-07-19', time: '10:30', type: 'Follow-up',     status: 'Pending' },
  { id: 3, patient: 'Emma Williams',  doctor: 'Dr. Sharma',  date: '2026-07-20', time: '11:00', type: 'Lab Review',    status: 'Confirmed' },
  { id: 4, patient: 'Robert Garcia',  doctor: 'Dr. Mehta',   date: '2026-07-20', time: '14:00', type: 'Consultation',  status: 'Pending' },
  { id: 5, patient: 'Priya Sharma',   doctor: 'Dr. Roy',     date: '2026-07-21', time: '09:30', type: 'Pediatrics',    status: 'Confirmed' },
  { id: 6, patient: 'James Wilson',   doctor: 'Dr. Patel',   date: '2026-07-21', time: '15:00', type: 'Cardiology',    status: 'Cancelled' },
  { id: 7, patient: 'Aisha Khan',     doctor: 'Dr. Sharma',  date: '2026-07-22', time: '10:00', type: 'Neurology',     status: 'Confirmed' },
  { id: 8, patient: 'David Lee',      doctor: 'Dr. Mehta',   date: '2026-07-22', time: '13:00', type: 'Orthopedics',   status: 'Pending' },
]

const statusBadge = s => ({
  Confirmed: 'badge-success',
  Pending:   'badge-warning',
  Cancelled: 'badge-danger',
})[s] || 'badge-info'

export default function Appointments({ addToast }) {
  const [appts, setAppts]       = useState(initAppts)
  const [showModal, setShowModal] = useState(false)
  const [filterDate, setFilterDate] = useState('')
  const [form, setForm] = useState({
    patient: '', doctor: '', date: '', time: '', type: 'Checkup', status: 'Pending'
  })

  const filtered = appts.filter(a => !filterDate || a.date === filterDate)

  const handleAdd = () => {
    if (!form.patient || !form.date || !form.time) {
      addToast('Please fill all required fields.', 'error'); return
    }
    setAppts(prev => [...prev, { ...form, id: Date.now() }])
    addToast(`Appointment for "${form.patient}" scheduled!`, 'success')
    setShowModal(false)
    setForm({ patient: '', doctor: '', date: '', time: '', type: 'Checkup', status: 'Pending' })
  }

  const handleCancel = (id, name) => {
    setAppts(prev => prev.map(a => a.id === id ? {...a, status: 'Cancelled'} : a))
    addToast(`Appointment for "${name}" cancelled.`, 'info')
  }

  const stats = {
    total:     appts.length,
    confirmed: appts.filter(a => a.status === 'Confirmed').length,
    pending:   appts.filter(a => a.status === 'Pending').length,
    cancelled: appts.filter(a => a.status === 'Cancelled').length,
  }

  return (
    <>
      {/* Mini stat row */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total',     val: stats.total,     icon: '📅', c: 'purple' },
          { label: 'Confirmed', val: stats.confirmed, icon: '✅', c: 'green' },
          { label: 'Pending',   val: stats.pending,   icon: '⏳', c: 'orange' },
          { label: 'Cancelled', val: stats.cancelled, icon: '❌', c: 'blue' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.c}`}>
            <div className="stat-header">
              <div className={`stat-icon ${s.c}`}>{s.icon}</div>
            </div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label} Appointments</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="section-header" style={{ marginBottom: 20 }}>
        <div className="section-title">
          Appointment Schedule
          <span>{filtered.length} appointments shown</span>
        </div>
        <div className="flex gap-8" style={{ alignItems: 'center' }}>
          <input
            id="appt-date-filter"
            type="date"
            className="form-control"
            style={{ width: 'auto', padding: '8px 12px' }}
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
          />
          {filterDate && (
            <button className="btn-secondary btn-sm" onClick={() => setFilterDate('')}>✕ Clear</button>
          )}
          <button id="new-appt-btn" className="btn-primary" onClick={() => setShowModal(true)}>
            ＋ New Appointment
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                      No appointments found.
                    </td>
                  </tr>
                )}
                {filtered.map((a, i) => (
                  <tr key={a.id}>
                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td><span className="fw-600" style={{ color: 'var(--text-primary)' }}>{a.patient}</span></td>
                    <td style={{ color: 'var(--secondary)' }}>{a.doctor}</td>
                    <td>{a.date}</td>
                    <td><span className="badge badge-purple">{a.time}</span></td>
                    <td>{a.type}</td>
                    <td><span className={`badge ${statusBadge(a.status)}`}>{a.status}</span></td>
                    <td>
                      {a.status !== 'Cancelled' && (
                        <button
                          id={`cancel-appt-${a.id}`}
                          className="btn-danger btn-sm"
                          onClick={() => handleCancel(a.id, a.patient)}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* New Appointment Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">📅 New Appointment</div>
              <button className="modal-close" id="appt-modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Patient Name *</label>
                <input id="appt-patient-input" className="form-control" placeholder="Full name"
                  value={form.patient} onChange={e => setForm(f => ({...f, patient: e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Assigned Doctor</label>
                <input id="appt-doctor-input" className="form-control" placeholder="Dr. Name"
                  value={form.doctor} onChange={e => setForm(f => ({...f, doctor: e.target.value}))} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input id="appt-date-input" className="form-control" type="date"
                    value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Time *</label>
                  <input id="appt-time-input" className="form-control" type="time"
                    value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select id="appt-type-select" className="form-control"
                    value={form.type} onChange={e => setForm(f => ({...f, type: e.target.value}))}>
                    {['Checkup','Follow-up','Consultation','Lab Review','Cardiology','Pediatrics','Neurology','Orthopedics'].map(t => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select id="appt-status-select" className="form-control"
                    value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
                    <option>Pending</option><option>Confirmed</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-8" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
                <button id="appt-cancel-btn" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button id="appt-save-btn" className="btn-primary" onClick={handleAdd}>Schedule</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
