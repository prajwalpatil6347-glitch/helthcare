import { useState } from 'react'

const COLORS = ['purple', 'green', 'orange', 'blue', 'pink']

const initialPatients = [
  { id: 1, name: 'Sarah Johnson',   age: 34, gender: 'Female', blood: 'A+',  condition: 'Hypertension',    status: 'Active',     doctor: 'Dr. Patel',   phone: '+1-555-0101', date: '2026-07-15' },
  { id: 2, name: 'Michael Chen',    age: 45, gender: 'Male',   blood: 'O-',  condition: 'Diabetes Type 2', status: 'Active',     doctor: 'Dr. Gupta',   phone: '+1-555-0102', date: '2026-07-18' },
  { id: 3, name: 'Emma Williams',   age: 28, gender: 'Female', blood: 'B+',  condition: 'Asthma',          status: 'Discharged', doctor: 'Dr. Sharma',  phone: '+1-555-0103', date: '2026-07-10' },
  { id: 4, name: 'Robert Garcia',   age: 62, gender: 'Male',   blood: 'AB+', condition: 'Arthritis',       status: 'Active',     doctor: 'Dr. Mehta',   phone: '+1-555-0104', date: '2026-07-19' },
  { id: 5, name: 'Priya Sharma',    age: 8,  gender: 'Female', blood: 'O+',  condition: 'Fever',           status: 'Critical',   doctor: 'Dr. Roy',     phone: '+1-555-0105', date: '2026-07-19' },
  { id: 6, name: 'James Wilson',    age: 53, gender: 'Male',   blood: 'A-',  condition: 'Heart Disease',   status: 'Active',     doctor: 'Dr. Patel',   phone: '+1-555-0106', date: '2026-07-14' },
  { id: 7, name: 'Aisha Khan',      age: 31, gender: 'Female', blood: 'B-',  condition: 'Migraine',        status: 'Active',     doctor: 'Dr. Sharma',  phone: '+1-555-0107', date: '2026-07-17' },
  { id: 8, name: 'David Lee',       age: 47, gender: 'Male',   blood: 'O+',  condition: 'Back Pain',       status: 'Discharged', doctor: 'Dr. Mehta',   phone: '+1-555-0108', date: '2026-07-08' },
]

const statusBadge = (s) => {
  if (s === 'Active')     return 'badge-success'
  if (s === 'Critical')   return 'badge-danger'
  if (s === 'Discharged') return 'badge-info'
  return 'badge-warning'
}

const getInitials = (name) => name.split(' ').map(n => n[0]).join('')

export default function Patients({ addToast, searchQuery }) {
  const [patients, setPatients] = useState(initialPatients)
  const [showModal, setShowModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState('All')
  const [form, setForm] = useState({
    name: '', age: '', gender: 'Male', blood: 'A+',
    condition: '', status: 'Active', doctor: '', phone: '',
  })

  const filtered = patients.filter(p => {
    const matchSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.condition.toLowerCase().includes(searchQuery.toLowerCase())
    const matchStatus = filterStatus === 'All' || p.status === filterStatus
    return matchSearch && matchStatus
  })

  const handleAdd = () => {
    if (!form.name || !form.condition) {
      addToast('Please fill in required fields.', 'error'); return
    }
    const newP = { ...form, id: Date.now(), date: new Date().toISOString().slice(0,10), age: Number(form.age) }
    setPatients(prev => [newP, ...prev])
    addToast(`Patient "${form.name}" added successfully!`, 'success')
    setShowModal(false)
    setForm({ name: '', age: '', gender: 'Male', blood: 'A+', condition: '', status: 'Active', doctor: '', phone: '' })
  }

  const handleDelete = (id, name) => {
    setPatients(prev => prev.filter(p => p.id !== id))
    addToast(`Patient "${name}" removed.`, 'info')
  }

  return (
    <>
      {/* Header controls */}
      <div className="section-header" style={{ marginBottom: 24 }}>
        <div>
          <div className="section-title">
            Patient Records
            <span>{filtered.length} of {patients.length} patients</span>
          </div>
        </div>
        <div className="flex gap-8">
          {['All','Active','Critical','Discharged'].map(s => (
            <button
              key={s}
              id={`filter-${s.toLowerCase()}`}
              className={filterStatus === s ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
              onClick={() => setFilterStatus(s)}
            >
              {s}
            </button>
          ))}
          <button id="add-patient-btn" className="btn-primary" onClick={() => setShowModal(true)}>
            ＋ Add Patient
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
                  <th>Patient</th>
                  <th>Age / Gender</th>
                  <th>Blood</th>
                  <th>Condition</th>
                  <th>Assigned Doctor</th>
                  <th>Admitted</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                      No patients found.
                    </td>
                  </tr>
                )}
                {filtered.map((p, i) => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex gap-12" style={{ alignItems: 'center' }}>
                        <div className={`avatar avatar-sm avatar-${COLORS[i % COLORS.length]}`}>
                          {getInitials(p.name)}
                        </div>
                        <div>
                          <div className="fw-600" style={{ color: 'var(--text-primary)' }}>{p.name}</div>
                          <div className="text-sm text-muted">{p.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.age} / {p.gender}</td>
                    <td><span className="badge badge-info">{p.blood}</span></td>
                    <td>{p.condition}</td>
                    <td>{p.doctor}</td>
                    <td>{p.date}</td>
                    <td><span className={`badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                    <td>
                      <button
                        id={`delete-patient-${p.id}`}
                        className="btn-danger btn-sm"
                        onClick={() => handleDelete(p.id, p.name)}
                      >
                        🗑 Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Patient Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">➕ Add New Patient</div>
              <button className="modal-close" id="modal-close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input id="patient-name-input" className="form-control" placeholder="John Doe"
                    value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input id="patient-age-input" className="form-control" type="number" placeholder="25"
                    value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select id="patient-gender-select" className="form-control"
                    value={form.gender} onChange={e => setForm(f => ({...f, gender: e.target.value}))}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Blood Type</label>
                  <select id="patient-blood-select" className="form-control"
                    value={form.blood} onChange={e => setForm(f => ({...f, blood: e.target.value}))}>
                    {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Condition / Diagnosis *</label>
                <input id="patient-condition-input" className="form-control" placeholder="e.g. Hypertension"
                  value={form.condition} onChange={e => setForm(f => ({...f, condition: e.target.value}))} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Assigned Doctor</label>
                  <input id="patient-doctor-input" className="form-control" placeholder="Dr. Smith"
                    value={form.doctor} onChange={e => setForm(f => ({...f, doctor: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select id="patient-status-select" className="form-control"
                    value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
                    <option>Active</option><option>Critical</option><option>Discharged</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input id="patient-phone-input" className="form-control" placeholder="+1-555-0000"
                  value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
              </div>
              <div className="flex gap-8" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
                <button id="modal-cancel-btn" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button id="modal-save-btn" className="btn-primary" onClick={handleAdd}>Save Patient</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
