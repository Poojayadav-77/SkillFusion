import { useEffect, useState } from 'react';
import { getSkills, deleteSkill, getRecommendations } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [skills, setSkills] = useState([]);
  const [userName, setUserName] = useState('');
  const [recommendations, setRecommendations] = useState({});
  const [activeTab, setActiveTab] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    const name = localStorage.getItem('userName') || 'User';
    setUserName(name);
    getSkills(userId).then(res => {
      setSkills(res.data);
      res.data.forEach(skill => {
        getRecommendations(skill.skillName).then(r => {
          setRecommendations(prev => ({ ...prev, [skill.skillName]: r.data }));
          setActiveTab(prev => ({ ...prev, [skill.skillName]: 'skills' }));
        });
      });
    });
  }, []);

  const handleDelete = async (id) => {
    await deleteSkill(id);
    setSkills(skills.filter(s => s.id !== id));
  };

  const getProgress = (level) => {
    if (level === 'beginner') return 30;
    if (level === 'intermediate') return 65;
    if (level === 'advanced') return 90;
    return 0;
  };

  const tabs = ['skills', 'projects', 'courses', 'roadmap', 'jobs', 'resume'];
  const tabLabels = {
    skills: '📚 Skills',
    projects: '🛠️ Projects',
    courses: '🎓 Courses',
    roadmap: '🗺️ Roadmap',
    jobs: '💼 Job Market',
    resume: '📝 Resume Tips'
  };

  return (
    <div style={styles.page}>

      {/* Hero */}
      <div style={styles.hero}>
        <div>
          <h1 style={styles.heroTitle}>👋 Welcome back, {userName}!</h1>
          <p style={styles.heroSub}>AI-powered skill planning for your dream career 🚀</p>
        </div>
        <button style={styles.addHeroBtn} onClick={() => navigate('/skills')}>
          ➕ Add New Skill
        </button>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { icon:'🧠', num: skills.length, label:'Total Skills', c1:'#6366f1', c2:'#818cf8' },
          { icon:'🎯', num: skills.filter(s=>s.level==='advanced').length, label:'Advanced', c1:'#0ea5e9', c2:'#38bdf8' },
          { icon:'📈', num: skills.filter(s=>s.level==='intermediate').length, label:'Intermediate', c1:'#10b981', c2:'#34d399' },
          { icon:'🌱', num: skills.filter(s=>s.level==='beginner').length, label:'Beginner', c1:'#f59e0b', c2:'#fbbf24' },
        ].map((s, i) => (
          <div key={i} style={styles.statCard(s.c1, s.c2)}>
            <div style={{fontSize:30, marginBottom:8}}>{s.icon}</div>
            <h2 style={{margin:'0 0 5px', fontSize:32}}>{s.num}</h2>
            <p style={{margin:0, fontSize:13, opacity:0.9}}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Skill Cards */}
      <h2 style={styles.sectionTitle}>🗂️ My Skill Portfolio</h2>

      {skills.length === 0 ? (
        <div style={styles.emptyCard}>
          <div style={{fontSize:60}}>🎯</div>
          <h3>No skills added yet!</h3>
          <p style={{color:'#64748b'}}>Add your first skill to get AI-powered recommendations</p>
          <button style={styles.emptyBtn} onClick={() => navigate('/skills')}>
            ➕ Add Your First Skill
          </button>
        </div>
      ) : skills.map(skill => (
        <div key={skill.id} style={styles.skillCard}>

          {/* Skill Header */}
          <div style={styles.skillTop}>
            <div style={styles.skillLeft}>
              <div style={styles.skillIcon}>💻</div>
              <div>
                <h3 style={styles.skillName}>{skill.skillName.toUpperCase()}</h3>
                <span style={styles.levelBadge(skill.level)}>{skill.level}</span>
              </div>
            </div>
            <button style={styles.deleteBtn} onClick={() => handleDelete(skill.id)}>
              🗑️ Remove
            </button>
          </div>

          {/* Progress Bar */}
          <div style={{marginBottom:20}}>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:6}}>
              <span style={{color:'#64748b', fontSize:13}}>Skill Progress</span>
              <span style={{color:'#4f46e5', fontWeight:'bold', fontSize:13}}>
                {getProgress(skill.level)}%
              </span>
            </div>
            <div style={{background:'#e2e8f0', borderRadius:10, height:10}}>
              <div style={{
                width:`${getProgress(skill.level)}%`, height:10,
                background:'linear-gradient(90deg, #4f46e5, #818cf8)',
                borderRadius:10
              }}></div>
            </div>
          </div>

          {/* Tabs */}
          {recommendations[skill.skillName] && (
            <div>
              <div style={styles.tabRow}>
                {tabs.map(tab => (
                  <button key={tab}
                    style={styles.tab(activeTab[skill.skillName] === tab)}
                    onClick={() => setActiveTab(prev => ({...prev, [skill.skillName]: tab}))}>
                    {tabLabels[tab]}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div style={styles.tabContent}>

                {/* Skills Tab */}
                {activeTab[skill.skillName] === 'skills' && (
                  <div style={styles.gridTwo}>
                    {recommendations[skill.skillName].skills?.map((s, i) => (
                      <div key={i} style={styles.chip('#eff6ff', '#3b82f6')}>
                        ✅ {s}
                      </div>
                    ))}
                  </div>
                )}

                {/* Projects Tab */}
                {activeTab[skill.skillName] === 'projects' && (
                  <div style={styles.gridTwo}>
                    {recommendations[skill.skillName].projects?.map((p, i) => (
                      <div key={i} style={styles.chip('#f0fdf4', '#22c55e')}>
                        🛠️ {p}
                      </div>
                    ))}
                  </div>
                )}

                {/* Courses Tab */}
                {activeTab[skill.skillName] === 'courses' && (
                  <div style={styles.gridTwo}>
                    {recommendations[skill.skillName].courses?.map((c, i) => (
                      <div key={i} style={styles.chip('#fefce8', '#eab308')}>
                        🎓 {c}
                      </div>
                    ))}
                  </div>
                )}

                {/* Roadmap Tab */}
                {activeTab[skill.skillName] === 'roadmap' && (
                  <div style={styles.roadmap}>
                    {recommendations[skill.skillName].roadmap?.map((step, i) => (
                      <div key={i} style={styles.roadmapStep}>
                        <div style={styles.roadmapBadge}>{i + 1}</div>
                        <div style={styles.roadmapLine(
                          i < recommendations[skill.skillName].roadmap.length - 1
                        )}></div>
                        <div style={styles.roadmapText}>{step}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Job Market Tab */}
                {activeTab[skill.skillName] === 'jobs' && (
                  <div>
                    <div style={styles.jobRow}>
                      <div style={styles.jobCard('#eff6ff')}>
                        <h4 style={{color:'#1d4ed8', margin:'0 0 5px'}}>📊 Job Demand</h4>
                        <div style={{background:'#e2e8f0', borderRadius:10, height:14, margin:'10px 0'}}>
                          <div style={{
                            width:`${recommendations[skill.skillName].jobDemand}%`,
                            height:14, borderRadius:10,
                            background:'linear-gradient(90deg, #3b82f6, #6366f1)'
                          }}></div>
                        </div>
                        <b style={{color:'#1d4ed8', fontSize:20}}>
                          {recommendations[skill.skillName].jobDemand}%
                        </b>
                        <p style={{color:'#64748b', fontSize:13}}>Market Demand Score</p>
                      </div>
                      <div style={styles.jobCard('#f0fdf4')}>
                        <h4 style={{color:'#15803d', margin:'0 0 5px'}}>💰 Average Salary</h4>
                        <h2 style={{color:'#15803d', fontSize:28, margin:'15px 0 5px'}}>
                          {recommendations[skill.skillName].avgSalary}
                        </h2>
                        <p style={{color:'#64748b', fontSize:13}}>Expected Package</p>
                      </div>
                    </div>
                    <h4 style={{color:'#1a1a2e', marginTop:20}}>🏢 Top Hiring Companies</h4>
                    <div style={styles.gridTwo}>
                      {recommendations[skill.skillName].topCompanies?.map((c, i) => (
                        <div key={i} style={styles.chip('#f8fafc', '#94a3b8')}>
                          🏢 {c}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resume Tips Tab */}
                {activeTab[skill.skillName] === 'resume' && (
                  <div>
                    {recommendations[skill.skillName].resumeTips?.map((tip, i) => (
                      <div key={i} style={styles.resumeTip}>
                        <div style={styles.resumeNum}>{i + 1}</div>
                        <p style={{margin:0, color:'#1a1a2e', fontSize:14}}>{tip}</p>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          )}
        </div>
      ))}

      {/* Career Tips */}
      <div style={styles.tipsCard}>
        <h3 style={{color:'#1a1a2e', marginBottom:20}}>💡 Quick Career Tips</h3>
        <div style={{display:'flex', gap:20, flexWrap:'wrap'}}>
          {[
            {icon:'🏆', title:'Build Projects', text:'Build 2-3 projects per skill for resume'},
            {icon:'📝', title:'Get Certified', text:'Complete Udemy or Coursera certifications'},
            {icon:'🔗', title:'Update LinkedIn', text:'Add skills and projects to LinkedIn'},
            {icon:'💻', title:'Practice Daily', text:'Solve problems on LeetCode daily'},
          ].map((tip, i) => (
            <div key={i} style={styles.tipItem}>
              <span style={{fontSize:28}}>{tip.icon}</span>
              <div>
                <b style={{color:'#1a1a2e'}}>{tip.title}</b>
                <p style={{color:'#64748b', fontSize:13, margin:'4px 0 0'}}>{tip.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e 0%, #4f46e5 100%)',
    borderRadius:16, padding:'35px 40px', marginBottom:30,
    display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:20
  },
  heroTitle: { color:'white', fontSize:28, margin:'0 0 8px' },
  heroSub: { color:'#c7d2fe', margin:0, fontSize:15 },
  addHeroBtn: {
    background:'white', color:'#4f46e5', border:'none',
    borderRadius:10, padding:'12px 24px', fontSize:15, fontWeight:'bold', cursor:'pointer'
  },
  statsRow: { display:'flex', gap:20, marginBottom:30, flexWrap:'wrap' },
  statCard: (c1, c2) => ({
    background:`linear-gradient(135deg, ${c1}, ${c2})`,
    color:'white', padding:'25px 20px', borderRadius:14,
    textAlign:'center', flex:1, minWidth:130
  }),
  sectionTitle: { color:'#1a1a2e', fontSize:22, marginBottom:20 },
  skillCard: {
    background:'white', borderRadius:16, padding:25,
    marginBottom:25, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  skillTop: {
    display:'flex', justifyContent:'space-between',
    alignItems:'center', marginBottom:15
  },
  skillLeft: { display:'flex', alignItems:'center', gap:15 },
  skillIcon: {
    width:50, height:50, background:'#eff6ff', borderRadius:12,
    display:'flex', alignItems:'center', justifyContent:'center', fontSize:24
  },
  skillName: { margin:'0 0 6px', fontSize:20, color:'#1a1a2e' },
  levelBadge: (level) => ({
    background: level==='advanced' ? '#dcfce7' : level==='intermediate' ? '#fef9c3' : '#fee2e2',
    color: level==='advanced' ? '#15803d' : level==='intermediate' ? '#a16207' : '#dc2626',
    padding:'3px 12px', borderRadius:20, fontSize:12, fontWeight:'bold'
  }),
  deleteBtn: {
    background:'#fee2e2', color:'#dc2626', border:'none',
    borderRadius:8, padding:'8px 16px', cursor:'pointer', fontWeight:'bold'
  },
  tabRow: { display:'flex', gap:8, flexWrap:'wrap', marginBottom:15 },
  tab: (active) => ({
    padding:'8px 14px', borderRadius:8, border:'none', cursor:'pointer', fontSize:13,
    background: active ? '#4f46e5' : '#f1f5f9',
    color: active ? 'white' : '#64748b',
    fontWeight: active ? 'bold' : 'normal'
  }),
  tabContent: {
    background:'#f8fafc', borderRadius:12, padding:20, minHeight:100
  },
  gridTwo: { display:'flex', flexWrap:'wrap', gap:10 },
  chip: (bg, border) => ({
    background:bg, border:`1px solid ${border}33`,
    padding:'8px 14px', borderRadius:8, fontSize:13,
    color:'#1a1a2e', minWidth:150
  }),
  roadmap: { display:'flex', flexWrap:'wrap', gap:15 },
  roadmapStep: { display:'flex', flexDirection:'column', alignItems:'center', width:100 },
  roadmapBadge: {
    width:36, height:36, background:'#4f46e5', color:'white',
    borderRadius:'50%', display:'flex', alignItems:'center',
    justifyContent:'center', fontWeight:'bold', fontSize:14, marginBottom:6
  },
  roadmapLine: (show) => ({
    display: show ? 'none' : 'none'
  }),
  roadmapText: {
    textAlign:'center', fontSize:12, color:'#1a1a2e', fontWeight:'500'
  },
  jobRow: { display:'flex', gap:20, flexWrap:'wrap' },
  jobCard: (bg) => ({
    background:bg, padding:20, borderRadius:12, flex:1, minWidth:180
  }),
  resumeTip: {
    display:'flex', alignItems:'center', gap:15,
    background:'white', padding:'14px 16px', borderRadius:10,
    marginBottom:10, border:'1px solid #e2e8f0'
  },
  resumeNum: {
    width:32, height:32, background:'#4f46e5', color:'white',
    borderRadius:'50%', display:'flex', alignItems:'center',
    justifyContent:'center', fontWeight:'bold', flexShrink:0
  },
  emptyCard: {
    background:'white', padding:60, borderRadius:16,
    textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  emptyBtn: {
    background:'#4f46e5', color:'white', border:'none',
    borderRadius:10, padding:'12px 28px', fontSize:15,
    cursor:'pointer', marginTop:20, fontWeight:'bold'
  },
  tipsCard: {
    background:'white', borderRadius:16, padding:30,
    marginTop:10, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  tipItem: {
    display:'flex', gap:12, alignItems:'flex-start',
    flex:1, minWidth:200, background:'#f8fafc', padding:16, borderRadius:12
  }
};

export default Dashboard;