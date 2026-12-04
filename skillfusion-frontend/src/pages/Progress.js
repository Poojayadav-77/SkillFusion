import { useState, useEffect } from 'react';
import { getSkills } from '../services/api';

function Progress() {
  const [skills, setSkills] = useState([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    const name = localStorage.getItem('userName') || 'User';
    setUserName(name);
    getSkills(userId).then(res => setSkills(res.data));
  }, []);

  const getScore = (level) => {
    if (level === 'beginner') return 30;
    if (level === 'intermediate') return 65;
    if (level === 'advanced') return 90;
    return 0;
  };

  const getColor = (level) => {
    if (level === 'advanced') return '#22c55e';
    if (level === 'intermediate') return '#f59e0b';
    return '#ef4444';
  };

  const totalScore = skills.length > 0
    ? Math.round(skills.reduce((sum, s) => sum + getScore(s.level), 0) / skills.length)
    : 0;

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>📈 Progress Tracker</h1>
        <p style={styles.heroSub}>Track your learning journey and celebrate your growth!</p>
      </div>

      {/* Overall Score */}
      <div style={styles.overallCard}>
        <div style={styles.bigCircle}>
          <h1 style={{margin:0, fontSize:48, color:'white'}}>{totalScore}%</h1>
          <p style={{margin:0, color:'rgba(255,255,255,0.8)'}}>Overall Score</p>
        </div>
        <div style={{flex:1}}>
          <h2 style={{color:'#1a1a2e'}}>
            {totalScore >= 80 ? '🏆 Excellent Progress!' :
             totalScore >= 50 ? '💪 Good Progress!' :
             '🚀 Keep Going!'}
          </h2>
          <p style={{color:'#64748b'}}>
            You have {skills.length} skills tracked in SkillFusion
          </p>
          <div style={styles.levelRow}>
            <div style={styles.levelChip('#dcfce7', '#15803d')}>
              🎯 {skills.filter(s=>s.level==='advanced').length} Advanced
            </div>
            <div style={styles.levelChip('#fef9c3', '#a16207')}>
              📈 {skills.filter(s=>s.level==='intermediate').length} Intermediate
            </div>
            <div style={styles.levelChip('#fee2e2', '#dc2626')}>
              🌱 {skills.filter(s=>s.level==='beginner').length} Beginner
            </div>
          </div>
        </div>
      </div>

      {/* Skill Progress Bars */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:20}}>📊 Skill-wise Progress</h3>
        {skills.length === 0 ? (
          <p style={{color:'#64748b', textAlign:'center', padding:30}}>
            No skills added yet. Go to My Skills to add skills!
          </p>
        ) : (
          skills.map(skill => (
            <div key={skill.id} style={styles.skillRow}>
              <div style={styles.skillInfo}>
                <span style={styles.skillName}>{skill.skillName}</span>
                <span style={styles.levelTag(skill.level)}>{skill.level}</span>
              </div>
              <div style={styles.barContainer}>
                <div style={{background:'#e2e8f0', borderRadius:10, height:16, flex:1}}>
                  <div style={{
                    width:`${getScore(skill.level)}%`, height:16,
                    background:`linear-gradient(90deg, ${getColor(skill.level)}, ${getColor(skill.level)}99)`,
                    borderRadius:10, transition:'width 0.5s'
                  }}></div>
                </div>
                <span style={styles.scoreText}>{getScore(skill.level)}%</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Visual Chart */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:20}}>📊 Skill Distribution Chart</h3>
        <div style={styles.chartRow}>
          {skills.map(skill => (
            <div key={skill.id} style={styles.chartBar}>
              <div style={styles.barWrapper}>
                <div style={styles.bar(getScore(skill.level), getColor(skill.level))}>
                  <span style={styles.barLabel}>{getScore(skill.level)}%</span>
                </div>
              </div>
              <p style={styles.barSkill}>{skill.skillName}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:20}}>🏆 Achievements</h3>
        <div style={styles.achieveGrid}>
          <div style={styles.achieve(skills.length >= 1)}>
            <span style={{fontSize:30}}>🥉</span>
            <b>First Skill!</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>Add 1 skill</p>
          </div>
          <div style={styles.achieve(skills.length >= 3)}>
            <span style={{fontSize:30}}>🥈</span>
            <b>Skill Collector</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>Add 3 skills</p>
          </div>
          <div style={styles.achieve(skills.length >= 5)}>
            <span style={{fontSize:30}}>🥇</span>
            <b>Skill Master</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>Add 5 skills</p>
          </div>
          <div style={styles.achieve(skills.filter(s=>s.level==='advanced').length >= 1)}>
            <span style={{fontSize:30}}>⭐</span>
            <b>Advanced Learner</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>1 advanced skill</p>
          </div>
          <div style={styles.achieve(skills.length >= 10)}>
            <span style={{fontSize:30}}>🏆</span>
            <b>Champion</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>Add 10 skills</p>
          </div>
          <div style={styles.achieve(skills.filter(s=>s.level==='advanced').length >= 3)}>
            <span style={{fontSize:30}}>👑</span>
            <b>Expert</b>
            <p style={{margin:0, fontSize:12, color:'#64748b'}}>3 advanced skills</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e, #10b981)',
    borderRadius:16, padding:'35px 40px', marginBottom:25, color:'white'
  },
  heroTitle: { margin:'0 0 8px', fontSize:28 },
  heroSub: { margin:0, color:'#a7f3d0', fontSize:15 },
  overallCard: {
    background:'white', borderRadius:16, padding:30,
    marginBottom:25, boxShadow:'0 4px 20px rgba(0,0,0,0.07)',
    display:'flex', gap:30, alignItems:'center', flexWrap:'wrap'
  },
  bigCircle: {
    width:140, height:140, borderRadius:'50%', flexShrink:0,
    background:'linear-gradient(135deg, #4f46e5, #818cf8)',
    display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center'
  },
  levelRow: { display:'flex', gap:10, marginTop:15, flexWrap:'wrap' },
  levelChip: (bg, color) => ({
    background:bg, color:color, padding:'6px 14px',
    borderRadius:20, fontSize:13, fontWeight:'bold'
  }),
  card: {
    background:'white', borderRadius:16, padding:25,
    marginBottom:25, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  skillRow: { marginBottom:18 },
  skillInfo: { display:'flex', alignItems:'center', gap:10, marginBottom:6 },
  skillName: { fontWeight:'bold', color:'#1a1a2e', fontSize:15 },
  levelTag: (level) => ({
    background: level==='advanced' ? '#dcfce7' : level==='intermediate' ? '#fef9c3' : '#fee2e2',
    color: level==='advanced' ? '#15803d' : level==='intermediate' ? '#a16207' : '#dc2626',
    padding:'2px 10px', borderRadius:20, fontSize:11, fontWeight:'bold'
  }),
  barContainer: { display:'flex', alignItems:'center', gap:10 },
  scoreText: { color:'#4f46e5', fontWeight:'bold', fontSize:14, minWidth:40 },
  chartRow: {
    display:'flex', gap:15, alignItems:'flex-end',
    height:200, flexWrap:'wrap'
  },
  chartBar: { display:'flex', flexDirection:'column', alignItems:'center', flex:1, minWidth:60 },
  barWrapper: { height:160, display:'flex', alignItems:'flex-end', width:'100%' },
  bar: (score, color) => ({
    width:'100%', height:`${score}%`, background:color,
    borderRadius:'8px 8px 0 0', display:'flex',
    alignItems:'flex-start', justifyContent:'center',
    paddingTop:5, transition:'height 0.5s'
  }),
  barLabel: { color:'white', fontSize:11, fontWeight:'bold' },
  barSkill: { margin:'8px 0 0', fontSize:11, color:'#64748b', textAlign:'center' },
  achieveGrid: { display:'flex', gap:15, flexWrap:'wrap' },
  achieve: (unlocked) => ({
    flex:1, minWidth:130, padding:20, borderRadius:12, textAlign:'center',
    background: unlocked ? '#eff6ff' : '#f8fafc',
    border: unlocked ? '2px solid #3b82f6' : '2px solid #e2e8f0',
    opacity: unlocked ? 1 : 0.5
  })
};

export default Progress;