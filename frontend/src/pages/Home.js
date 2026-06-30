import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={s.page}>

      {/* Hero Section with football field background */}
      <div style={s.hero}>
        <svg style={s.fieldBg} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
          <rect x="60" y="30" width="1080" height="440" fill="none" stroke="#4f9eff" strokeWidth="2"/>
          <circle cx="600" cy="250" r="80" fill="none" stroke="#4f9eff" strokeWidth="2"/>
          <line x1="600" y1="30" x2="600" y2="470" stroke="#4f9eff" strokeWidth="1.5"/>
          <rect x="60" y="150" width="140" height="200" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
          <rect x="1000" y="150" width="140" height="200" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
          <rect x="60" y="185" width="50" height="130" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
          <rect x="1090" y="185" width="50" height="130" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
          <circle cx="600" cy="250" r="4" fill="#4f9eff"/>
          <circle cx="200" cy="250" r="4" fill="#4f9eff"/>
          <circle cx="1000" cy="250" r="4" fill="#4f9eff"/>
          <ellipse cx="60" cy="250" rx="40" ry="80" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
          <ellipse cx="1140" cy="250" rx="40" ry="80" fill="none" stroke="#4f9eff" strokeWidth="1.5"/>
        </svg>

        <div style={s.heroBadge}>⚽ Live Football Platform</div>
        <h1 style={s.heroTitle}>Your Ultimate <span style={{color:'#4f9eff'}}>Football Hub</span></h1>
        <p style={s.heroSub}>Live scores · League standings · Tournament management — all in one place</p>
        <div style={s.heroBtns}>
          <Link to="/matches" style={s.btnBlue}>📅 View Live Matches</Link>
          <Link to="/tournaments" style={s.btnOutline}>🏆 Create Tournament</Link>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={s.statsBar}>
        {[
          {num:'Top 5', label:'Leagues covered'},
          {num:'Live', label:'Real-time scores'},
          {num:'Free', label:'API powered'},
          {num:'Full', label:'Tournament system'},
        ].map((s2, i) => (
          <div key={i} style={s.stat}>
            <div style={s.statNum}>{s2.num}</div>
            <div style={s.statLabel}>{s2.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div style={s.features}>
        <h2 style={s.featTitle}>Everything you need</h2>
        <div style={s.featGrid}>
          {[
            {icon:'📅', title:'Live Matches', desc:'Real-time scores and fixtures from top leagues worldwide including Premier League, La Liga, and more.', link:'/matches'},
            {icon:'🏆', title:'League Standings', desc:'Full Premier League table with points, wins, draws, losses and goal difference updated live.', link:'/standings'},
            {icon:'👥', title:'Team Management', desc:'Register and manage teams for your local tournaments with coach details and roster tracking.', link:'/teams'},
            {icon:'👟', title:'Player Registry', desc:'Add players with positions, jersey numbers and team formation to keep your squad organized.', link:'/players'},
            {icon:'🗓️', title:'Tournaments', desc:'Create local football tournaments, schedule matches and track results all in one place.', link:'/tournaments'},
            {icon:'📊', title:'Statistics', desc:'Track match results, team performance and standings for your local league competitions.', link:'/standings'},
          ].map((f, i) => (
            <Link to={f.link} key={i} style={s.featCard}>
              <div style={s.featIcon}>{f.icon}</div>
              <h3 style={s.featCardTitle}>{f.title}</h3>
              <p style={s.featDesc}>{f.desc}</p>
              <span style={s.featLink}>Explore →</span>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}

const s = {
  page: {backgroundColor:'#0a0f1e', minHeight:'100vh', color:'#e2e8f0'},
  hero: {padding:'80px 40px', textAlign:'center', borderBottom:'1px solid #1e3a6e', position:'relative', overflow:'hidden', background:'#0a0f1e'},
  fieldBg: {position:'absolute', top:0, left:0, width:'100%', height:'100%', opacity:0.07, pointerEvents:'none'},
  heroBadge: {display:'inline-flex', alignItems:'center', gap:'6px', background:'#1e3a6e', color:'#4f9eff', padding:'6px 18px', borderRadius:'20px', fontSize:'13px', fontWeight:'500', marginBottom:'24px', border:'1px solid #2a4a8e'},
  heroTitle: {fontSize:'48px', fontWeight:'700', color:'#fff', lineHeight:1.2, marginBottom:'16px'},
  heroSub: {color:'#64748b', fontSize:'16px', marginBottom:'36px'},
  heroBtns: {display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap'},
  btnBlue: {background:'#1d4ed8', color:'white', padding:'13px 30px', borderRadius:'8px', fontSize:'15px', fontWeight:'500', textDecoration:'none', display:'inline-block'},
  btnOutline: {background:'none', color:'#4f9eff', border:'1px solid #1e3a6e', padding:'13px 30px', borderRadius:'8px', fontSize:'15px', textDecoration:'none', display:'inline-block'},
  statsBar: {display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'#1e3a6e'},
  stat: {background:'#0d1530', padding:'24px', textAlign:'center'},
  statNum: {fontSize:'26px', fontWeight:'700', color:'#4f9eff'},
  statLabel: {fontSize:'12px', color:'#64748b', marginTop:'4px'},
  features: {padding:'48px 40px', background:'#0a0f1e'},
  featTitle: {fontSize:'22px', fontWeight:'600', color:'#e2e8f0', marginBottom:'28px', textAlign:'center'},
  featGrid: {display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px'},
  featCard: {background:'#0d1530', border:'1px solid #1e3a6e', borderRadius:'12px', padding:'24px', textDecoration:'none', display:'block', transition:'border-color 0.2s'},
  featIcon: {fontSize:'28px', marginBottom:'14px'},
  featCardTitle: {fontSize:'15px', fontWeight:'600', color:'#e2e8f0', marginBottom:'8px'},
  featDesc: {fontSize:'13px', color:'#64748b', lineHeight:'1.6', marginBottom:'16px'},
  featLink: {fontSize:'13px', color:'#4f9eff', fontWeight:'500'},
};

export default Home;