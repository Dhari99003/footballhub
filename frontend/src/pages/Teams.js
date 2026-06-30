import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
function Teams() {
  const [teams, setTeams] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [form, setForm] = useState({ name: '', coach: '', tournament_id: '' });
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchData = () => {
    axios.get(`${API_URL}/api/tournament/teams`).then(res => setTeams(res.data));
    axios.get(`${API_URL}/api/tournament/all`).then(res => setTournaments(res.data));
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = () => {
    axios.post(`${API_URL}/api/tournament/team/add`, form)
      .then(res => {
        setMessage(res.data.message);
        fetchData();
        setForm({ name: '', coach: '', tournament_id: '' });
        setTimeout(() => setMessage(''), 3000);
      });
  };

  const handleEdit = (t) => {
    setForm({ name: t.name, coach: t.coach, tournament_id: t.tournament_id });
    setEditId(t.id);
    window.scrollTo(0, 0);
  };

  const initials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div style={s.page}>
      <h1 style={s.title}>👥 Teams</h1>

      <div style={s.card}>
        <h2 style={s.cardTitle}>{editId ? '✏️ Edit Team' : '➕ Register New Team'}</h2>
        {message && <p style={s.success}>{message}</p>}
        <div style={s.formGrid}>
          <div style={s.formGroup}>
            <label style={s.label}>Team Name</label>
            <input style={s.input} placeholder="e.g. PanthersFC" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Coach Name</label>
            <input style={s.input} placeholder="e.g. Rahul" value={form.coach}
              onChange={e => setForm({...form, coach: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Tournament</label>
            <select style={s.input} value={form.tournament_id}
              onChange={e => setForm({...form, tournament_id: e.target.value})}>
              <option value="">Select tournament</option>
              {tournaments.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        </div>
        <button style={s.btnPrimary} onClick={handleSubmit}>
          {editId ? '💾 Save Changes' : '➕ Register Team'}
        </button>
      </div>

      <div style={s.card}>
        <h2 style={s.cardTitle}>📋 All Teams</h2>
        {teams.length === 0 ? (
          <p style={{color:'#64748b'}}>No teams registered yet!</p>
        ) : (
          <table style={s.table}>
            <thead>
              <tr style={{background:'#0a0f1e'}}>
                <th style={s.th}>#</th>
                <th style={s.th}>Team</th>
                <th style={s.th}>Coach</th>
                <th style={s.th}>Tournament</th>
                <th style={s.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teams.map(t => (
                <tr key={t.id}>
                  <td style={s.td}>{t.id}</td>
                  <td style={s.td}>
                    <div style={s.playerCell}>
                      <div style={s.avatar}>{initials(t.name)}</div>
                      <strong style={{color:'#e2e8f0'}}>{t.name}</strong>
                    </div>
                  </td>
                  <td style={s.td}>{t.coach}</td>
                  <td style={s.td}><span style={s.badge}>{t.tournament_name}</span></td>
                  <td style={s.td}>
                    <div style={s.actions}>
                      <button style={s.btnEdit} onClick={() => handleEdit(t)}>✏️ Edit</button>
                      <button style={s.btnDel}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { padding: '32px', backgroundColor: '#0a0f1e', minHeight: '100vh', color: '#e2e8f0' },
  title: { fontSize: '22px', fontWeight: '500', marginBottom: '28px' },
  card: { background: '#0d1530', border: '1px solid #1e3a6e', borderRadius: '12px', padding: '24px', marginBottom: '20px' },
  cardTitle: { fontSize: '15px', fontWeight: '500', color: '#4f9eff', marginBottom: '18px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { background: '#0a0f1e', border: '1px solid #1e3a6e', borderRadius: '8px', padding: '10px 14px', color: '#e2e8f0', fontSize: '14px', outline: 'none' },
  btnPrimary: { background: 'linear-gradient(135deg,#1d4ed8,#4f9eff)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontWeight: '500' },
  success: { color: '#4ade80', marginBottom: '14px', fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '11px 14px', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#4f9eff', borderBottom: '1px solid #1e3a6e', fontWeight: '500' },
  td: { padding: '13px 14px', fontSize: '14px', borderBottom: '1px solid #0f1e3a', color: '#cbd5e1', verticalAlign: 'middle' },
  playerCell: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: { width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg,#1d4ed8,#4f9eff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '500', color: 'white', flexShrink: 0 },
  badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '12px', background: '#1e3a6e', color: '#4f9eff', fontWeight: '500' },
  actions: { display: 'flex', gap: '6px' },
  btnEdit: { background: '#1e3a6e', color: '#4f9eff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' },
  btnDel: { background: '#2d0f0f', color: '#f87171', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' },
};

export default Teams;