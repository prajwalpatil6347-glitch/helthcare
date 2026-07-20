import { useState } from 'react'

const doctors = [
  { id: 1, name: 'Dr. Anjali Patel',   spec: 'Cardiologist',   patients: 52, exp: 14, rating: 4.9, available: true,  avatar: 'AP', color: 'purple' },
  { id: 2, name: 'Dr. Rahul Gupta',    spec: 'Endocrinologist', patients: 38, exp: 9,  rating: 4.7, available: true,  avatar: 'RG', color: 'green' },
  { id: 3, name: 'Dr. Sanya Sharma',   spec: 'Pulmonologist',  patients: 31, exp: 7,  rating: 4.8, available: false, avatar: 'SS', color: 'orange' },
  { id: 4, name: 'Dr. Vikram Mehta',   spec: 'Orthopedist',   patients: 45, exp: 18, rating: 4.6, available: true,  avatar: 'VM', color: 'blue' },
  { id: 5, name: 'Dr. Priya Roy',      spec: 'Pediatrician',  patients: 67, exp: 11, rating: 4.9, available: true,  avatar: 'PR', color: 'pink' },
  { id: 6, name: 'Dr. Arjun Singh',    spec: 'Neurologist',   patients: 29, exp: 16, rating: 4.7, available: false, avatar: 'AS', color: 'purple' },
]

function Stars({ rating }) {
  return (
    <div className="rating">
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ opacity: s <= Math.round(rating) ? 1 : 0.3 }}>★</span>
      ))}
      <span style={{ color: 'var(--text-muted)', marginLeft: 4 }}>{rating}</span>
    </div>
  )
}

export default function Doctors({ addToast }) {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <div className="section-header" style={{ marginBottom: 24 }}>
        <div className="section-title">
          Medical Staff Directory
          <span>{doctors.length} doctors registered</span>
        </div>
        <div className="flex gap-8">
          <span className="badge badge-success">● {doctors.filter(d => d.available).length} Available</span>
          <span className="badge badge-warning">○ {doctors.filter(d => !d.available).length} Unavailable</span>
        </div>
      </div>

      <div className="grid-3">
        {doctors.map(d => (
          <div key={d.id} className="doctor-card" id={`doctor-card-${d.id}`} onClick={() => setSelected(d)}>
            <div className="doctor-card-header">
              <div className={`avatar avatar-lg avatar-${d.color}`}>{d.avatar}</div>
              <div>
                <div className="doctor-info-name">{d.name}</div>
                <div className="doctor-info-spec">{d.spec}</div>
                <Stars rating={d.rating} />
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <span className={`badge ${d.available ? 'badge-success' : 'badge-warning'}`}>
                  {d.available ? 'Available' : 'Busy'}
                </span>
              </div>
            </div>

            <div className="doctor-stats">
              <div className="doctor-stat">
                <div className="doctor-stat-val">{d.patients}</div>
                <div className="doctor-stat-label">Patients</div>
              </div>
              <div className="doctor-stat">
                <div className="doctor-stat-val">{d.exp}y</div>
                <div className="doctor-stat-label">Experience</div>
              </div>
              <div className="doctor-stat">
                <div className="doctor-stat-val">{d.rating}</div>
                <div className="doctor-stat-label">Rating</div>
              </div>
            </div>

            <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
              <button
                id={`schedule-${d.id}`}
                className="btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={e => { e.stopPropagation(); addToast(`Appointment scheduled with ${d.name}`, 'success') }}
              >
                📅 Schedule
              </button>
              <button
                id={`message-${d.id}`}
                className="btn-secondary btn-sm"
                style={{ flex: 1 }}
                onClick={e => { e.stopPropagation(); addToast(`Message sent to ${d.name}`, 'info') }}
              >
                💬 Message
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Doctor Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">👨‍⚕️ Doctor Profile</div>
              <button className="modal-close" id="doctor-modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="flex gap-16" style={{ alignItems: 'center', marginBottom: 24 }}>
                <div className={`avatar avatar-lg avatar-${selected.color}`} style={{ width: 72, height: 72, fontSize: '1.4rem' }}>
                  {selected.avatar}
                </div>
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{selected.name}</div>
                  <div style={{ color: 'var(--secondary)', fontSize: '0.9rem', margin: '4px 0' }}>{selected.spec}</div>
                  <Stars rating={selected.rating} />
                </div>
              </div>
              <div className="form-row">
                {[
                  ['Patients',   selected.patients],
                  ['Experience', `${selected.exp} years`],
                  ['Rating',     selected.rating + '/5'],
                  ['Status',     selected.available ? 'Available' : 'Busy'],
                ].map(([label, val]) => (
                  <div key={label} style={{ background: 'var(--bg-secondary)', borderRadius: 10, padding: '14px 18px' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 4 }}>{val}</div>
                  </div>
                ))}
              </div>
              <button
                id="doctor-modal-schedule"
                className="btn-primary"
                style={{ width: '100%', marginTop: 20, justifyContent: 'center' }}
                onClick={() => { addToast(`Appointment booked with ${selected.name}!`, 'success'); setSelected(null) }}
              >
                📅 Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
