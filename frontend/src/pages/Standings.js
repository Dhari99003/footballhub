import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
function Standings() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/api/football/standings`)
      .then(res => {
        const table = res.data.response[0].league.standings[0];
        setStandings(table);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div style={s.loadingPage}>
      <div style={s.loadingCard}>
        <div style={s.loadingIcon}>🏆</div>
        <p style={s.loadingText}>Loading standings...</p>
        <div style={s.loadingBar}><div style={s.loadingFill}></div></div>
      </div>
    </div>
  );

  const getRowStyle = (rank) => {
    if (rank <= 4) return {...s.tr, borderLeft:'3px solid #4f9eff'};
    if (rank === 5) return {...s.tr, borderLeft:'3px solid #a78bfa'};
    if (rank >= 18) return {...s.tr, borderLeft:'3px solid #f87171'};
    return {...s.tr, borderLeft:'3px solid transparent'};
  };

  const getZoneBadge = (rank) => {
    if (rank <= 4) return <span style={{...s.zone, background:'#1e3a6e', color:'#4f9eff'}}>UCL</span>;
    if (rank === 5) return <span style={{...s.zone, background:'#2e1e6e', color:'#a78bfa'}}>UEL</span>;
    if (rank >= 18) return <span style={{...s.zone, background:'#2d0f0f', color:'#f87171'}}>REL</span>;
    return null;
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>🏆 Premier League Standings</h1>
          <p style={s.subtitle}>2024/25 Season — Updated live</p>
        </div>
        <div style={s.legend}>
          <div style={s.legendItem}><div style={{...s.dot, background:'#4f9eff'}}></div> Champions League</div>
          <div style={s.legendItem}><div style={{...s.dot, background:'#a78bfa'}}></div> Europa League</div>
          <div style={s.legendItem}><div style={{...s.dot, background:'#f87171'}}></div> Relegation</div>
        </div>
      </div>

      <div style={s.card}>
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>#</th>
                <th style={s.th}>Club</th>
                <th style={s.th}>MP</th>
                <th style={s.th}>W</th>
                <th style={s.th}>D</th>
                <th style={s.th}>L</th>
                <th style={s.th}>GF</th>
                <th style={s.th}>GA</th>
                <th style={s.th}>GD</th>
                <th style={s.th}>Form</th>
                <th style={s.th}>Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((team) => (
                <tr key={team.team.id} style={getRowStyle(team.rank)}>
                  <td style={s.td}>
                    <div style={s.rankCell}>
                      <span style={s.rankNum}>{team.rank}</span>
                      {getZoneBadge(team.rank)}
                    </div>
                  </td>
                  <td style={s.td}>
                    <div style={s.clubCell}>
                      <img src={team.team.logo} alt={team.team.name} width="24" height="24" style={{borderRadius:'4px'}} />
                      <span style={s.clubName}>{team.team.name}</span>
                    </div>
                  </td>
                  <td style={s.td}>{team.all.played}</td>
                  <td style={{...s.td, color:'#4ade80'}}>{team.all.win}</td>
                  <td style={s.td}>{team.all.draw}</td>
                  <td style={{...s.td, color:'#f87171'}}>{team.all.lose}</td>
                  <td style={s.td}>{team.all.goals.for}</td>
                  <td style={s.td}>{team.all.goals.against}</td>
                  <td style={{...s.td, fontWeight:'600', color: team.goalsDiff > 0 ? '#4ade80' : team.goalsDiff < 0 ? '#f87171' : '#e2e8f0'}}>
                    {team.goalsDiff > 0 ? '+' : ''}{team.goalsDiff}
                  </td>
                  <td style={s.td}>
                    <div style={s.form}>
                      {team.form?.split('').slice(-5).map((r, i) => (
                        <span key={i} style={{
                          ...s.formDot,
                          background: r==='W' ? '#4ade80' : r==='D' ? '#fbbf24' : '#f87171'
                        }}>{r}</span>
                      ))}
                    </div>
                  </td>
                  <td style={{...s.td, fontWeight:'700', color:'#4f9eff', fontSize:'15px'}}>{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: {padding:'32px', backgroundColor:'#0a0f1e', minHeight:'100vh', color:'#e2e8f0'},
  header: {display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px', flexWrap:'wrap', gap:'16px'},
  title: {fontSize:'22px', fontWeight:'600', color:'#e2e8f0', marginBottom:'4px'},
  subtitle: {fontSize:'13px', color:'#64748b'},
  legend: {display:'flex', gap:'16px', alignItems:'center', flexWrap:'wrap'},
  legendItem: {display:'flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'#64748b'},
  dot: {width:'10px', height:'10px', borderRadius:'50%'},
  card: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', overflow:'hidden'},
  tableWrap: {overflowX:'auto'},
  table: {width:'100%', borderCollapse:'collapse'},
  thead: {background:'#0a0f1e'},
  th: {padding:'12px 14px', textAlign:'left', fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.5px', color:'#4f9eff', borderBottom:'1px solid #1e3a6e', fontWeight:'500', whiteSpace:'nowrap'},
  td: {padding:'12px 14px', fontSize:'13px', borderBottom:'1px solid #0f1e3a', color:'#cbd5e1', verticalAlign:'middle'},
  tr: {transition:'background 0.15s'},
  rankCell: {display:'flex', alignItems:'center', gap:'6px'},
  rankNum: {fontSize:'13px', fontWeight:'600', color:'#94a3b8', minWidth:'16px'},
  zone: {padding:'2px 6px', borderRadius:'4px', fontSize:'10px', fontWeight:'700'},
  clubCell: {display:'flex', alignItems:'center', gap:'10px'},
  clubName: {fontWeight:'500', color:'#e2e8f0', whiteSpace:'nowrap'},
  form: {display:'flex', gap:'3px'},
  formDot: {width:'18px', height:'18px', borderRadius:'4px', fontSize:'9px', fontWeight:'700', display:'flex', alignItems:'center', justifyContent:'center', color:'#0a0f1e'},
  loadingPage: {backgroundColor:'#0a0f1e', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'},
  loadingCard: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'48px', textAlign:'center'},
  loadingIcon: {fontSize:'48px', marginBottom:'16px'},
  loadingText: {color:'#64748b', marginBottom:'16px', fontSize:'14px'},
  loadingBar: {width:'200px', height:'3px', background:'#1e3a6e', borderRadius:'2px', margin:'0 auto'},
  loadingFill: {width:'60%', height:'100%', background:'#4f9eff', borderRadius:'2px'},
};

export default Standings;