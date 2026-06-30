import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';

function Players() {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState({ name: '', position: '', age: '', jersey_number: '', team_id: '' });
  const [formation, setFormation] = useState('4-3-3');
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  const formations = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '5-3-2', '3-4-3'];

  const fetchData = () => {
     axios.get(`${API_URL}/api/tournament/players`).then(res => setPlayers(res.data));
    axios.get(`${API_URL}/api/tournament/teams`).then(res => setTeams(res.data));
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = () => {
    axios.post(`${API_URL}/api/tournament/player/add`, form)
      .then(res => {
        setMessage(res.data.message);
        fetchData();
        setForm({ name: '', position: '', age: '', jersey_number: '', team_id: '' });
        setTimeout(() => setMessage(''), 3000);
      });
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, position: p.position, age: p.age, jersey_number: p.jersey_number, team_id: p.team_id });
    setEditId(p.id);
    window.scrollTo(0, 0);
  };

  const initials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.title}>👟 Players</h1>
      </div>

      {/* Formation Selector */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>⚽ Team Formation</h2>
        <div style={s.formationGrid}>
          {formations.map(f => (
            <button key={f} style={formation === f ? s.formationActive : s.formationBtn}
              onClick={() => setFormation(f)}>{f}</button>
          ))}
        </div>
        <p style={s.hint}>Selected: <span style={{color:'#4f9eff'}}>{formation}</span></p>
      </div>

      {/* Register Form */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>{editId ? '✏️ Edit Player' : '➕ Register New Player'}</h2>
        {message && <p style={s.success}>{message}</p>}
        <div style={s.formGrid}>
          <div style={s.formGroup}>
            <label style={s.label}>Player Name</label>
            <input style={s.input} placeholder="e.g. Arjun Menon" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Position</label>
            <select style={s.input} value={form.position}
              onChange={e => setForm({...form, position: e.target.value})}>
              <option value="">Select position</option>
              <option>Goalkeeper</option><option>Defender</option>
              <option>Midfielder</option><option>Forward</option>
            </select>
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Age</label>
            <input style={s.input} type="number" placeholder="e.g. 22" value={form.age}
              onChange={e => setForm({...form, age: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Jersey Number</label>
            <input style={s.input} type="number" placeholder="e.g. 10" value={form.jersey_number}
              onChange={e => setForm({...form, jersey_number: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Team</label>
            <select style={s.input} value={form.team_id}
              onChange={e => setForm({...form, team_id: e.target.value})}>
              <option value="">Select team</option>
              {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        </div>
        <button style={s.btnPrimary} onClick={handleSubmit}>
          {editId ? '💾 Save Changes' : '➕ Register Player'}
        </button>
      </div>

      {/* Players Table */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>📋 All Players</h2>
        {players.length === 0 ? (
          <p style={{color:'#64748b'}}>No players registered yet!</p>
        ) : (
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>#</th>
                <th style={s.th}>Player</th>
                <th style={s.th}>Jersey</th>
                <th style={s.th}>Position</th>
                <th style={s.th}>Age</th>
                <th style={s.th}>Team</th>
                <th style={s.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {players.map(p => (
                <tr key={p.id} style={s.tr}>
                  <td style={s.td}>{p.id}</td>
                  <td style={s.td}>
                    <div style={s.playerCell}>
                      <div style={s.avatar}>{initials(p.name)}</div>
                      {p.name}
                    </div>
                  </td>
                  <td style={s.td}><div style={s.jersey}>{p.jersey_number}</div></td>
                  <td style={s.td}><span style={s.badge}>{p.position}</span></td>
                  <td style={s.td}>{p.age}</td>
                  <td style={s.td}>{p.team_name}</td>
                  <td style={s.td}>
                    <div style={s.actions}>
                      <button style={s.btnEdit} onClick={() => handleEdit(p)}>✏️ Edit</button>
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' },
  title: { fontSize: '22px', fontWeight: '500', color: '#e2e8f0' },
  card: { background: '#0d1530', border: '1px solid #1e3a6e', borderRadius: '12px', padding: '24px', marginBottom: '20px' },
  cardTitle: { fontSize: '15px', fontWeight: '500', color: '#4f9eff', marginBottom: '18px' },
  formationGrid: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' },
  formationBtn: { padding: '7px 18px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer', border: '1px solid #1e3a6e', color: '#64748b', background: 'none' },
  formationActive: { padding: '7px 18px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer', border: '1px solid #4f9eff', color: '#4f9eff', background: '#1e3a6e' },
  hint: { color: '#64748b', fontSize: '13px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { background: '#0a0f1e', border: '1px solid #1e3a6e', borderRadius: '8px', padding: '10px 14px', color: '#e2e8f0', fontSize: '14px', outline: 'none' },
  btnPrimary: { background: 'linear-gradient(135deg,#1d4ed8,#4f9eff)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontWeight: '500' },
  success: { color: '#4ade80', marginBottom: '14px', fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#0a0f1e' },
  th: { padding: '11px 14px', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#4f9eff', borderBottom: '1px solid #1e3a6e', fontWeight: '500' },
  td: { padding: '13px 14px', fontSize: '14px', borderBottom: '1px solid #0f1e3a', color: '#cbd5e1', verticalAlign: 'middle' },
  tr: { transition: 'background 0.15s' },
  playerCell: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: { width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg,#1d4ed8,#4f9eff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '500', color: 'white', flexShrink: 0 },
  jersey: { width: '28px', height: '28px', borderRadius: '6px', background: '#1e3a6e', color: '#4f9eff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700' },
  badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '12px', background: '#1e3a6e', color: '#4f9eff', fontWeight: '500' },
  actions: { display: 'flex', gap: '6px' },
  btnEdit: { background: '#1e3a6e', color: '#4f9eff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' },
  btnDel: { background: '#2d0f0f', color: '#f87171', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' },
};

export default Players;