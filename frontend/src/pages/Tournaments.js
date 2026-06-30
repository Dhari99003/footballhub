import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [form, setForm] = useState({ name: '', location: '', start_date: '', end_date: '' });
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchTournaments = () => {
    axios.get(`${API_URL}/api/tournament/all`)
      .then(res => setTournaments(res.data));
  };

  useEffect(() => { fetchTournaments(); }, []);

  const handleSubmit = () => {
    axios.post(`${API_URL}/api/tournament/create`, form)
      .then(res => {
        setMessage(res.data.message);
        fetchTournaments();
        setForm({ name: '', location: '', start_date: '', end_date: '' });
        setEditId(null);
        setTimeout(() => setMessage(''), 3000);
      });
  };

  const handleEdit = (t) => {
    setForm({ name: t.name, location: t.location, start_date: t.start_date?.split('T')[0], end_date: t.end_date?.split('T')[0] });
    setEditId(t.id);
    window.scrollTo(0, 0);
  };

  const initials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div style={s.page}>
      <h1 style={s.title}>🏆 Tournaments</h1>

      {/* Form */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>{editId ? '✏️ Edit Tournament' : '➕ Create New Tournament'}</h2>
        {message && <p style={s.success}>{message}</p>}
        <div style={s.formGrid}>
          <div style={s.formGroup}>
            <label style={s.label}>Tournament Name</label>
            <input style={s.input} placeholder="e.g. Kerala Premier League" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Location</label>
            <input style={s.input} placeholder="e.g. Kochi" value={form.location}
              onChange={e => setForm({...form, location: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Start Date</label>
            <input style={s.input} type="date" value={form.start_date}
              onChange={e => setForm({...form, start_date: e.target.value})} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>End Date</label>
            <input style={s.input} type="date" value={form.end_date}
              onChange={e => setForm({...form, end_date: e.target.value})} />
          </div>
        </div>
        <div style={{display:'flex', gap:'10px'}}>
          <button style={s.btnPrimary} onClick={handleSubmit}>
            {editId ? '💾 Save Changes' : '➕ Create Tournament'}
          </button>
          {editId && <button style={s.btnCancel} onClick={() => { setEditId(null); setForm({name:'',location:'',start_date:'',end_date:''}); }}>Cancel</button>}
        </div>
      </div>

      {/* Tournament Cards */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>📋 All Tournaments</h2>
        {tournaments.length === 0 ? (
          <p style={{color:'#64748b'}}>No tournaments yet. Create one above!</p>
        ) : (
          <div style={s.tourGrid}>
            {tournaments.map(t => (
              <div key={t.id} style={s.tourCard}>
                <div style={s.tourTop}>
                  <div style={s.tourAvatar}>{initials(t.name)}</div>
                  <div style={{flex:1}}>
                    <h3 style={s.tourName}>{t.name}</h3>
                    <p style={s.tourLoc}>📍 {t.location}</p>
                  </div>
                  <button style={s.btnEdit} onClick={() => handleEdit(t)}>✏️ Edit</button>
                </div>
                <div style={s.tourDates}>
                  <span style={s.dateTag}>🗓 {t.start_date?.split('T')[0]}</span>
                  <span style={{color:'#1e3a6e'}}>→</span>
                  <span style={s.dateTag}>{t.end_date?.split('T')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: {padding:'32px', backgroundColor:'#0a0f1e', minHeight:'100vh', color:'#e2e8f0'},
  title: {fontSize:'22px', fontWeight:'600', marginBottom:'28px'},
  card: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'24px', marginBottom:'20px'},
  cardTitle: {fontSize:'15px', fontWeight:'500', color:'#4f9eff', marginBottom:'18px'},
  formGrid: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'18px'},
  formGroup: {display:'flex', flexDirection:'column', gap:'6px'},
  label: {fontSize:'11px', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.5px'},
  input: {background:'#0a0f1e', border:'1px solid #1e3a6e', borderRadius:'8px', padding:'10px 14px', color:'#e2e8f0', fontSize:'14px', outline:'none'},
  btnPrimary: {background:'linear-gradient(135deg,#1d4ed8,#4f9eff)', color:'white', border:'none', padding:'10px 24px', borderRadius:'8px', fontSize:'14px', cursor:'pointer', fontWeight:'500'},
  btnCancel: {background:'#1a1a2e', color:'#64748b', border:'1px solid #1e3a6e', padding:'10px 20px', borderRadius:'8px', fontSize:'14px', cursor:'pointer'},
  success: {color:'#4ade80', marginBottom:'14px', fontSize:'14px'},
  tourGrid: {display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'14px'},
  tourCard: {background:'#0a0f1e', border:'1px solid #1e3a6e', borderRadius:'10px', padding:'18px'},
  tourTop: {display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px'},
  tourAvatar: {width:'44px', height:'44px', borderRadius:'10px', background:'linear-gradient(135deg,#1d4ed8,#4f9eff)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', fontWeight:'700', color:'white', flexShrink:0},
  tourName: {fontSize:'15px', fontWeight:'600', color:'#e2e8f0', marginBottom:'3px'},
  tourLoc: {fontSize:'12px', color:'#64748b'},
  tourDates: {display:'flex', alignItems:'center', gap:'8px'},
  dateTag: {background:'#1e3a6e', color:'#4f9eff', padding:'4px 10px', borderRadius:'6px', fontSize:'12px'},
  btnEdit: {background:'#1e3a6e', color:'#4f9eff', border:'none', padding:'6px 12px', borderRadius:'6px', fontSize:'12px', cursor:'pointer', flexShrink:0},
};

export default Tournaments;