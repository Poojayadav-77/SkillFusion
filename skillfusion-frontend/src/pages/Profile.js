import { useState, useEffect } from 'react';
import { getUser } from '../services/api';
import { getSkills } from '../services/api';

function Profile() {
  const [user, setUser] = useState(null);
  const [skills, setSkills] = useState([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(localStorage.getItem('careerGoal') || '');

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    getUser(userId).then(res => {
      setUser(res.data);
      setName(res.data.name);
    });
    getSkills(userId).then(res => setSkills(res.data));
  }, []);

  const saveGoal = () => {
    localStorage.setItem('careerGoal', goal);
    setEditing(false);
    alert('✅ Profile updated!');
  };

  const getLevel = () => {
    const advanced = skills.filter(s => s.level === 'advanced').length;
    const total = skills.length;
    if (total === 0) return { label: '🌱 Beginner', color: '#ef4444' };
    if (advanced >= 3) return { label: '👑 Expert', color: '#6366f1' };
    if (advanced >= 1) return { label: '⭐ Intermediate', color: '#f59e0b' };
    return { label: '🌱 Beginner', color: '#ef4444' };
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>👤 My Profile</h1>
        <p style={styles.heroSub}>Manage your account and career goals</p>
      </div>

      {user && (
        <div>
          {/* Profile Card */}
          <div style={styles.profileCard}>
            <div style={styles.avatar}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{flex:1}}>
              <h2 style={{margin:'0 0 5px', color:'#1a1a2e'}}>{user.name}</h2>
              <p style={{margin:'0 0 10px', color:'#64748b'}}>{user.email}</p>
              <span style={{
                background: getLevel().color,
                color:'white', padding:'4px 14px',
                borderRadius:20, fontSize:13, fontWeight:'bold'
              }}>{getLevel().label}</span>
            </div>
            <button style={styles.editBtn} onClick={() => setEditing(!editing)}>
              ✏️ Edit Profile
            </button>
          </div>

          {/* Edit Form */}
          {editing && (
            <div style={styles.card}>
              <h3 style={{color:'#1a1a2e', marginBottom:15}}>✏️ Edit Profile</h3>
              <label style={styles.label}>Career Goal</label>
              <input style={styles.input}
                placeholder="e.g. Become a Full Stack Developer"
                value={goal}
                onChange={e => setGoal(e.target.value)} />
              <button style={styles.saveBtn} onClick={saveGoal}>
                💾 Save Changes
              </button>
            </div>
          )}

          {/* Career Goal */}
          <div style={styles.card}>
            <h3 style={{color:'#1a1a2e', marginBottom:15}}>🎯 Career Goal</h3>
            {goal ? (
              <div style={styles.goalBox}>
                <span style={{fontSize:24}}>🎯</span>
                <div>
                  <h4 style={{margin:'0 0 5px', color:'#1a1a2e'}}>{goal}</h4>
                  <p style={{margin:0, color:'#64748b', fontSize:13}}>
                    Keep working towards your goal every day!
                  </p>
                </div>
              </div>
            ) : (
              <p style={{color:'#64748b'}}>
                No career goal set yet.
                <span style={{color:'#4f46e5', cursor:'pointer', marginLeft:8}}
                  onClick={() => setEditing(true)}>Set your goal →</span>
              </p>
            )}
          </div>

          {/* Stats */}
          <div style={styles.statsRow}>
            {[
              { icon:'🧠', num:skills.length, label:'Total Skills', c1:'#6366f1', c2:'#818cf8' },
              { icon:'🎯', num:skills.filter(s=>s.level==='advanced').length, label:'Advanced', c1:'#0ea5e9', c2:'#38bdf8' },
              { icon:'📈', num:skills.filter(s=>s.level==='intermediate').length, label:'Intermediate', c1:'#10b981', c2:'#34d399' },
              { icon:'🌱', num:skills.filter(s=>s.level==='beginner').length, label:'Beginner', c1:'#f59e0b', c2:'#fbbf24' },
            ].map((s, i) => (
              <div key={i} style={styles.statCard(s.c1, s.c2)}>
                <div style={{fontSize:28, marginBottom:8}}>{s.icon}</div>
                <h2 style={{margin:'0 0 5px', fontSize:28}}>{s.num}</h2>
                <p style={{margin:0, fontSize:13, opacity:0.9}}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Skills List */}
          <div style={styles.card}>
            <h3 style={{color:'#1a1a2e', marginBottom:15}}>🧠 My Skills</h3>
            <div style={{display:'flex', flexWrap:'wrap', gap:10}}>
              {skills.map(skill => (
                <div key={skill.id} style={styles.skillChip(skill.level)}>
                  ⚡ {skill.skillName} — {skill.level}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e, #6366f1)',
    borderRadius:16, padding:'35px 40px', marginBottom:25, color:'white'
  },
  heroTitle: { margin:'0 0 8px', fontSize:28 },
  heroSub: { margin:0, color:'#c7d2fe', fontSize:15 },
  profileCard: {
    background:'white', borderRadius:16, padding:30,
    marginBottom:20, boxShadow:'0 4px 20px rgba(0,0,0,0.07)',
    display:'flex', alignItems:'center', gap:20, flexWrap:'wrap'
  },
  avatar: {
    width:80, height:80, borderRadius:'50%',
    background:'linear-gradient(135deg, #4f46e5, #818cf8)',
    color:'white', display:'flex', alignItems:'center',
    justifyContent:'center', fontSize:36, fontWeight:'bold', flexShrink:0
  },
  editBtn: {
    background:'#eff6ff', color:'#4f46e5', border:'1px solid #bfdbfe',
    borderRadius:8, padding:'10px 20px', cursor:'pointer', fontWeight:'bold'
  },
  card: {
    background:'white', borderRadius:16, padding:25,
    marginBottom:20, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  label: { display:'block', color:'#64748b', fontSize:13, marginBottom:6 },
  input: {
    width:'100%', padding:12, borderRadius:8, border:'1px solid #e2e8f0',
    fontSize:15, marginBottom:15, boxSizing:'border-box'
  },
  saveBtn: {
    background:'#4f46e5', color:'white', border:'none',
    borderRadius:8, padding:'12px 24px', cursor:'pointer', fontWeight:'bold'
  },
  goalBox: {
    background:'#eff6ff', borderRadius:12, padding:20,
    display:'flex', gap:15, alignItems:'center'
  },
  statsRow: { display:'flex', gap:20, marginBottom:20, flexWrap:'wrap' },
  statCard: (c1, c2) => ({
    background:`linear-gradient(135deg, ${c1}, ${c2})`,
    color:'white', padding:'20px', borderRadius:14,
    textAlign:'center', flex:1, minWidth:120
  }),
  skillChip: (level) => ({
    background: level==='advanced' ? '#dcfce7' : level==='intermediate' ? '#fef9c3' : '#fee2e2',
    color: level==='advanced' ? '#15803d' : level==='intermediate' ? '#a16207' : '#dc2626',
    padding:'8px 16px', borderRadius:20, fontSize:13, fontWeight:'500'
  })
};

export default Profile;