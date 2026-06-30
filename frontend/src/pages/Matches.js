import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
     axios.get(`${API_URL}/api/football/today`)
      .then(res => {
        setMatches(res.data.response);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const statusColor = (status) => {
    if (status === 'FT' || status === 'AET') return '#4ade80';
    if (status === '1H' || status === '2H' || status === 'ET') return '#fbbf24';
    if (status === 'NS') return '#4f9eff';
    return '#64748b';
  };

  const statusLabel = (match) => {
    const s = match.fixture.status.short;
    if (s === '1H' || s === '2H' || s === 'ET') return `🔴 LIVE ${match.fixture.status.elapsed}'`;
    if (s === 'FT') return 'Full Time';
    if (s === 'NS') return new Date(match.fixture.date).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    return match.fixture.status.long;
  };

  const isLive = (s) => ['1H','2H','ET','HT'].includes(s);

  const filtered = filter === 'all' ? matches
    : filter === 'live' ? matches.filter(m => isLive(m.fixture.status.short))
    : matches.filter(m => m.fixture.status.short === 'FT');

  if (loading) return (
    <div style={s.loadingPage}>
      <div style={s.loadingCard}>
        <div style={{fontSize:'48px', marginBottom:'16px'}}>⚽</div>
        <p style={{color:'#64748b', fontSize:'14px'}}>Loading today's matches...</p>
      </div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>📅 Today's Matches</h1>
          <p style={s.subtitle}>{matches.length} matches scheduled · {new Date().toDateString()}</p>
        </div>
        <div style={s.filters}>
          {['all','live','finished'].map(f => (
            <button key={f} style={filter===f ? s.filterActive : s.filterBtn}
              onClick={() => setFilter(f)}>
              {f === 'live' ? '🔴 ' : ''}{f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={s.empty}>
          <div style={{fontSize:'48px', marginBottom:'16px'}}>⚽</div>
          <p style={{color:'#e2e8f0', fontSize:'16px', fontWeight:'500'}}>No matches found</p>
          <p style={{color:'#64748b', fontSize:'13px', marginTop:'8px'}}>Try changing the filter above</p>
        </div>
      ) : (
        <div style={s.matchGrid}>
          {filtered.map((match) => (
            <div key={match.fixture.id} style={s.matchCard}>
              <div style={s.matchTop}>
                <div style={s.leagueInfo}>
                  <img src={match.league.logo} alt="" width="16" style={{borderRadius:'3px'}} />
                  <span style={s.leagueName}>{match.league.name}</span>
                  <span style={s.leagueCountry}>{match.league.country}</span>
                </div>
                <span style={{...s.statusBadge, color: statusColor(match.fixture.status.short),
                  background: statusColor(match.fixture.status.short) + '22',
                  border:`1px solid ${statusColor(match.fixture.status.short)}44`}}>
                  {statusLabel(match)}
                </span>
              </div>

              <div style={s.teams}>
                <div style={s.team}>
                  <img src={match.teams.home.logo} alt={match.teams.home.name} width="48" height="48" />
                  <p style={{...s.teamName, color: match.teams.home.winner ? '#4f9eff' : '#e2e8f0'}}>{match.teams.home.name}</p>
                  {match.teams.home.winner && <span style={s.winnerTag}>Winner</span>}
                </div>

                <div style={s.scoreBox}>
                  {match.fixture.status.short === 'NS' ? (
                    <div style={s.vsBox}>
                      <span style={s.vsText}>VS</span>
                      <span style={s.kickoff}>{new Date(match.fixture.date).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                    </div>
                  ) : (
                    <div style={s.scoreDisplay}>
                      <span style={s.scoreNum}>{match.goals.home ?? 0}</span>
                      <span style={s.scoreDash}>—</span>
                      <span style={s.scoreNum}>{match.goals.away ?? 0}</span>
                    </div>
                  )}
                </div>

                <div style={{...s.team, alignItems:'flex-end'}}>
                  <img src={match.teams.away.logo} alt={match.teams.away.name} width="48" height="48" />
                  <p style={{...s.teamName, color: match.teams.away.winner ? '#4f9eff' : '#e2e8f0', textAlign:'right'}}>{match.teams.away.name}</p>
                  {match.teams.away.winner && <span style={s.winnerTag}>Winner</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const s = {
  page: {padding:'32px', backgroundColor:'#0a0f1e', minHeight:'100vh', color:'#e2e8f0'},
  header: {display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'28px', flexWrap:'wrap', gap:'16px'},
  title: {fontSize:'22px', fontWeight:'600', color:'#e2e8f0', marginBottom:'4px'},
  subtitle: {fontSize:'13px', color:'#64748b'},
  filters: {display:'flex', gap:'6px', background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'10px', padding:'4px'},
  filterBtn: {padding:'7px 18px', borderRadius:'7px', fontSize:'13px', cursor:'pointer', border:'none', background:'none', color:'#64748b'},
  filterActive: {padding:'7px 18px', borderRadius:'7px', fontSize:'13px', cursor:'pointer', border:'none', background:'#1e3a6e', color:'#4f9eff', fontWeight:'500'},
  matchGrid: {display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'16px'},
  matchCard: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'20px'},
  matchTop: {display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'},
  leagueInfo: {display:'flex', alignItems:'center', gap:'6px'},
  leagueName: {fontSize:'12px', color:'#94a3b8', fontWeight:'500'},
  leagueCountry: {fontSize:'11px', color:'#475569'},
  statusBadge: {padding:'3px 10px', borderRadius:'20px', fontSize:'11px', fontWeight:'600', whiteSpace:'nowrap'},
  teams: {display:'flex', justifyContent:'space-between', alignItems:'center', gap:'12px'},
  team: {display:'flex', flexDirection:'column', alignItems:'flex-start', gap:'8px', flex:1},
  teamName: {fontSize:'13px', fontWeight:'500', lineHeight:1.3},
  winnerTag: {fontSize:'10px', color:'#4f9eff', background:'#1e3a6e', padding:'2px 8px', borderRadius:'4px'},
  scoreBox: {textAlign:'center', flexShrink:0},
  vsBox: {display:'flex', flexDirection:'column', alignItems:'center', gap:'4px'},
  vsText: {fontSize:'20px', fontWeight:'700', color:'#1e3a6e'},
  kickoff: {fontSize:'11px', color:'#4f9eff'},
  scoreDisplay: {display:'flex', alignItems:'center', gap:'8px'},
  scoreNum: {fontSize:'28px', fontWeight:'700', color:'#e2e8f0', minWidth:'24px', textAlign:'center'},
  scoreDash: {fontSize:'20px', color:'#1e3a6e'},
  empty: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'60px', textAlign:'center'},
  loadingPage: {backgroundColor:'#0a0f1e', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'},
  loadingCard: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'48px', textAlign:'center'},
};

export default Matches;