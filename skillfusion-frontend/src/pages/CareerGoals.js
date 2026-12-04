import { useState, useEffect } from 'react';
import { getSkills } from '../services/api';
import axios from 'axios';

const BASE_URL = "http://localhost:8080/api";

const goalRoadmaps = {
  "Full Stack Developer": {
    skills: ["Java", "Spring Boot", "React", "SQL", "REST APIs", "Git"],
    timeline: "6-8 months",
    salary: "₹6-18 LPA",
    tips: [
      "Build 2-3 full stack projects",
      "Learn both frontend and backend",
      "Deploy projects on cloud",
      "Contribute to open source"
    ]
  },
  "Data Scientist": {
    skills: ["Python", "Machine Learning", "SQL", "Pandas", "TensorFlow"],
    timeline: "8-12 months",
    salary: "₹7-20 LPA",
    tips: [
      "Complete Kaggle competitions",
      "Build ML projects with real datasets",
      "Learn data visualization",
      "Get AWS ML certification"
    ]
  },
  "Frontend Developer": {
    skills: ["React", "JavaScript", "TypeScript", "CSS", "Tailwind"],
    timeline: "4-6 months",
    salary: "₹5-15 LPA",
    tips: [
      "Build responsive UI projects",
      "Learn React hooks deeply",
      "Create portfolio website",
      "Learn UI/UX basics"
    ]
  },
  "Backend Developer": {
    skills: ["Java", "Spring Boot", "SQL", "REST APIs", "Docker"],
    timeline: "6-8 months",
    salary: "₹6-18 LPA",
    tips: [
      "Build scalable REST APIs",
      "Learn microservices",
      "Learn Docker basics",
      "Practice system design"
    ]
  },
  "DevOps Engineer": {
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
    timeline: "8-10 months",
    salary: "₹8-22 LPA",
    tips: [
      "Get AWS certification",
      "Build CI/CD pipelines",
      "Learn Kubernetes",
      "Practice infrastructure as code"
    ]
  }
};

function CareerGoals() {
  const [goals, setGoals] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [form, setForm] = useState({ goalTitle:'', targetDate:'', status:'pending' });
  const [message, setMessage] = useState('');
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const userId = localStorage.getItem('userId') || 1;

  useEffect(() => {
    axios.get(`${BASE_URL}/career-goals/user/${userId}`)
      .then(res => setGoals(res.data)).catch(() => {});
    getSkills(userId).then(res =>
      setUserSkills(res.data.map(s => s.skillName.toLowerCase())));
  }, []);

  const handleAdd = async () => {
    if (!form.goalTitle) { setMessage('❌ Please enter a goal!'); return; }
    const res = await axios.post(`${BASE_URL}/career-goals/add`,
      { ...form, userId });
    setGoals([...goals, res.data]);
    setForm({ goalTitle:'', targetDate:'', status:'pending' });
    setMessage('✅ Goal added!');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleComplete = async (goal) => {
    const res = await axios.put(`${BASE_URL}/career-goals/${goal.id}`,
      { ...goal, status:'completed' });
    setGoals(goals.map(g => g.id === goal.id ? res.data : g));
  };

  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}/career-goals/${id}`);
    setGoals(goals.filter(g => g.id !== id));
  };

  const getMissingSkills = (roleKey) => {
    const roadmap = goalRoadmaps[roleKey];
    if (!roadmap) return [];
    return roadmap.skills.filter(s => !userSkills.includes(s.toLowerCase()));
  };

  const getMatchScore = (roleKey) => {
    const roadmap = goalRoadmaps[roleKey];
    if (!roadmap) return 0;
    const have = roadmap.skills.filter(s =>
      userSkills.includes(s.toLowerCase())).length;
    return Math.round((have / roadmap.skills.length) * 100);
  };

  const completed = goals.filter(g => g.status === 'completed').length;
  const progress = goals.length > 0
    ? Math.round((completed / goals.length) * 100) : 0;

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>🎯 Career Goals Tracker</h1>
        <p style={styles.heroSub}>
          Set smart goals, get AI guidance and achieve your dream career!
        </p>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { icon:'🎯', num:goals.length, label:'Total Goals', c1:'#6366f1', c2:'#818cf8' },
          { icon:'✅', num:completed, label:'Completed', c1:'#10b981', c2:'#34d399' },
          { icon:'🔄', num:goals.length-completed, label:'In Progress', c1:'#f59e0b', c2:'#fbbf24' },
          { icon:'🏆', num:`${progress}%`, label:'Success Rate', c1:'#ef4444', c2:'#f87171' },
        ].map((s, i) => (
          <div key={i} style={styles.statCard(s.c1, s.c2)}>
            <div style={{fontSize:28, marginBottom:8}}>{s.icon}</div>
            <h2 style={{margin:'0 0 5px', fontSize:28}}>{s.num}</h2>
            <p style={{margin:0, fontSize:13, opacity:0.9}}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* AI Career Roadmaps */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:5}}>
          🤖 AI Career Roadmaps
        </h3>
        <p style={{color:'#64748b', marginBottom:15, fontSize:14}}>
          Click any role to see your readiness and what you need to learn!
        </p>
        <div style={styles.rolesGrid}>
          {Object.keys(goalRoadmaps).map((role, i) => {
            const score = getMatchScore(role);
            return (
              <div key={i}
                style={styles.roleCard(selectedRoadmap === role)}
                onClick={() => setSelectedRoadmap(
                  selectedRoadmap === role ? null : role
                )}>
                <div style={styles.roleHeader}>
                  <b style={{color:'#1a1a2e', fontSize:14}}>{role}</b>
                  <span style={styles.scoreBadge(score)}>{score}% Ready</span>
                </div>
                <div style={{background:'#e2e8f0', borderRadius:6, height:8, marginTop:10}}>
                  <div style={{
                    width:`${score}%`, height:8, borderRadius:6,
                    background: score>=70 ? '#22c55e' :
                                score>=40 ? '#f59e0b' : '#ef4444'
                  }}></div>
                </div>
                <p style={{color:'#64748b', fontSize:12, margin:'8px 0 0'}}>
                  ⏱️ {goalRoadmaps[role].timeline} · 💰 {goalRoadmaps[role].salary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Expanded Roadmap */}
        {selectedRoadmap && (
          <div style={styles.roadmapBox}>
            <h3 style={{color:'#1a1a2e', marginBottom:15}}>
              🗺️ Roadmap for {selectedRoadmap}
            </h3>

            <div style={styles.roadmapGrid}>
              {/* Required Skills */}
              <div style={styles.rmCard('#eff6ff', '#3b82f6')}>
                <h4 style={{color:'#1d4ed8', marginBottom:12}}>
                  📚 Required Skills
                </h4>
                {goalRoadmaps[selectedRoadmap].skills.map((s, i) => (
                  <div key={i} style={styles.rmItem(
                    userSkills.includes(s.toLowerCase())
                  )}>
                    {userSkills.includes(s.toLowerCase()) ? '✅' : '❌'} {s}
                  </div>
                ))}
              </div>

              {/* Missing Skills */}
              <div style={styles.rmCard('#fef2f2', '#ef4444')}>
                <h4 style={{color:'#dc2626', marginBottom:12}}>
                  ⚠️ Skills You Need
                </h4>
                {getMissingSkills(selectedRoadmap).length === 0 ? (
                  <p style={{color:'#15803d', fontWeight:'bold'}}>
                    🎉 You have all skills!
                  </p>
                ) : getMissingSkills(selectedRoadmap).map((s, i) => (
                  <div key={i} style={styles.missingItem}>
                    → Learn {s}
                  </div>
                ))}
              </div>

              {/* Tips */}
              <div style={styles.rmCard('#f0fdf4', '#22c55e')}>
                <h4 style={{color:'#15803d', marginBottom:12}}>
                  💡 Action Tips
                </h4>
                {goalRoadmaps[selectedRoadmap].tips.map((tip, i) => (
                  <div key={i} style={styles.tipItem}>
                    <span style={{color:'#15803d', marginRight:8}}>→</span>{tip}
                  </div>
                ))}
              </div>
            </div>

            {/* Add as Goal Button */}
            <button style={styles.addGoalBtn} onClick={() => {
              setForm({
                goalTitle: `Become a ${selectedRoadmap}`,
                targetDate: '', status: 'pending'
              });
              window.scrollTo(0, document.body.scrollHeight);
            }}>
              🎯 Set This as My Goal
            </button>
          </div>
        )}
      </div>

      {/* Add Goal Form */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:15}}>➕ Add Career Goal</h3>
        <input style={styles.input}
          placeholder="e.g. Become a Full Stack Developer at a Product Company"
          value={form.goalTitle}
          onChange={e => setForm({...form, goalTitle: e.target.value})} />
        <div style={{display:'flex', gap:15, flexWrap:'wrap'}}>
          <div style={{flex:1}}>
            <label style={styles.label}>Target Date</label>
            <input style={styles.input} type="date"
              value={form.targetDate}
              onChange={e => setForm({...form, targetDate: e.target.value})} />
          </div>
          <div style={{flex:1}}>
            <label style={styles.label}>Status</label>
            <select style={styles.input}
              value={form.status}
              onChange={e => setForm({...form, status: e.target.value})}>
              <option value="pending">🔄 In Progress</option>
              <option value="completed">✅ Completed</option>
            </select>
          </div>
        </div>
        <button style={styles.btn} onClick={handleAdd}>🎯 Add Goal</button>
        {message && <p style={{color:'green', marginTop:10}}>{message}</p>}
      </div>

      {/* Goals List */}
      {goals.length === 0 ? (
        <div style={styles.emptyCard}>
          <div style={{fontSize:50}}>🎯</div>
          <h3>No goals yet!</h3>
          <p style={{color:'#64748b'}}>
            Click a career role above and set it as your goal!
          </p>
        </div>
      ) : goals.map(goal => (
        <div key={goal.id} style={styles.goalCard(goal.status)}>
          <div style={styles.goalLeft}>
            <div style={styles.goalIcon(goal.status)}>
              {goal.status === 'completed' ? '✅' : '🎯'}
            </div>
            <div>
              <h4 style={{
                margin:'0 0 5px', color:'#1a1a2e',
                textDecoration: goal.status==='completed' ? 'line-through' : 'none'
              }}>{goal.goalTitle}</h4>
              <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
                {goal.targetDate && (
                  <span style={styles.dateTag}>📅 {goal.targetDate}</span>
                )}
                <span style={styles.statusTag(goal.status)}>
                  {goal.status==='completed' ? '✅ Completed' : '🔄 In Progress'}
                </span>
              </div>
            </div>
          </div>
          <div style={{display:'flex', gap:10}}>
            {goal.status !== 'completed' && (
              <button style={styles.completeBtn}
                onClick={() => handleComplete(goal)}>
                ✅ Mark Done
              </button>
            )}
            <button style={styles.deleteBtn}
              onClick={() => handleDelete(goal.id)}>🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e, #ef4444)',
    borderRadius:16, padding:'35px 40px', marginBottom:25, color:'white'
  },
  heroTitle: { margin:'0 0 8px', fontSize:28 },
  heroSub: { margin:0, color:'#fecaca', fontSize:15 },
  statsRow: { display:'flex', gap:20, marginBottom:25, flexWrap:'wrap' },
  statCard: (c1,c2) => ({
    background:`linear-gradient(135deg,${c1},${c2})`,
    color:'white', padding:'20px', borderRadius:14,
    textAlign:'center', flex:1, minWidth:100
  }),
  card: {
    background:'white', borderRadius:16, padding:25,
    marginBottom:25, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  rolesGrid: { display:'flex', flexWrap:'wrap', gap:15 },
  roleCard: (selected) => ({
    flex:1, minWidth:180, padding:16, borderRadius:12,
    cursor:'pointer', transition:'all 0.2s',
    background: selected ? '#eff6ff' : '#f8fafc',
    border: selected ? '2px solid #4f46e5' : '2px solid #e2e8f0'
  }),
  roleHeader: { display:'flex', justifyContent:'space-between', alignItems:'center' },
  scoreBadge: (score) => ({
    background: score>=70 ? '#dcfce7' : score>=40 ? '#fef9c3' : '#fee2e2',
    color: score>=70 ? '#15803d' : score>=40 ? '#a16207' : '#dc2626',
    padding:'2px 8px', borderRadius:20, fontSize:11, fontWeight:'bold'
  }),
  roadmapBox: {
    background:'#f8fafc', borderRadius:12, padding:20, marginTop:20
  },
  roadmapGrid: { display:'flex', gap:15, flexWrap:'wrap', marginBottom:20 },
  rmCard: (bg, border) => ({
    flex:1, minWidth:180, background:bg,
    borderRadius:12, padding:16, borderLeft:`4px solid ${border}`
  }),
  rmItem: (have) => ({
    padding:'6px 10px', borderRadius:8, marginBottom:6, fontSize:13,
    background: have ? '#dcfce7' : '#fee2e2',
    color: have ? '#15803d' : '#dc2626', fontWeight:'500'
  }),
  missingItem: {
    padding:'6px 10px', background:'#fee2e2', borderRadius:8,
    marginBottom:6, fontSize:13, color:'#dc2626'
  },
  tipItem: {
    padding:'6px 0', fontSize:13, color:'#1a1a2e',
    borderBottom:'1px solid rgba(0,0,0,0.05)'
  },
  addGoalBtn: {
    background:'#4f46e5', color:'white', border:'none',
    borderRadius:10, padding:'12px 24px', fontSize:14,
    fontWeight:'bold', cursor:'pointer'
  },
  label: { display:'block', color:'#64748b', fontSize:13, marginBottom:5 },
  input: {
    width:'100%', padding:11, borderRadius:8, border:'1px solid #e2e8f0',
    fontSize:14, marginBottom:12, boxSizing:'border-box'
  },
  btn: {
    background:'#4f46e5', color:'white', border:'none',
    borderRadius:10, padding:'12px 28px', fontSize:15,
    fontWeight:'bold', cursor:'pointer'
  },
  emptyCard: {
    background:'white', borderRadius:16, padding:60,
    textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  goalCard: (status) => ({
    background: status==='completed' ? '#f0fdf4' : 'white',
    borderRadius:12, padding:20, marginBottom:15,
    boxShadow:'0 2px 10px rgba(0,0,0,0.05)',
    display:'flex', justifyContent:'space-between',
    alignItems:'center', flexWrap:'wrap', gap:15,
    borderLeft: status==='completed' ? '5px solid #22c55e' : '5px solid #4f46e5'
  }),
  goalLeft: { display:'flex', gap:15, alignItems:'center', flex:1 },
  goalIcon: (status) => ({
    width:45, height:45, borderRadius:12, flexShrink:0,
    background: status==='completed' ? '#dcfce7' : '#eff6ff',
    display:'flex', alignItems:'center', justifyContent:'center', fontSize:22
  }),
  dateTag: { color:'#94a3b8', fontSize:12 },
  statusTag: (status) => ({
    background: status==='completed' ? '#dcfce7' : '#fef9c3',
    color: status==='completed' ? '#15803d' : '#a16207',
    padding:'2px 10px', borderRadius:20, fontSize:12, fontWeight:'bold'
  }),
  completeBtn: {
    background:'#dcfce7', color:'#15803d', border:'none',
    borderRadius:8, padding:'8px 14px', cursor:'pointer', fontWeight:'bold'
  },
  deleteBtn: {
    background:'#fee2e2', color:'#dc2626', border:'none',
    borderRadius:8, padding:'8px 10px', cursor:'pointer'
  }
};

export default CareerGoals;