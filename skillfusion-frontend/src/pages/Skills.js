import { useState } from 'react';
import { addSkill, getRecommendations } from '../services/api';

function Skills() {
  const [skillName, setSkillName] = useState('');
  const [level, setLevel] = useState('beginner');
  const [recommendations, setRecommendations] = useState(null);
  const [message, setMessage] = useState('');

  const handleAdd = async () => {
    if (!skillName) { setMessage("❌ Please enter a skill"); return; }
    try {
      const userId = localStorage.getItem('userId') || 1;
      await addSkill({ userId, skillName, level });
      const res = await getRecommendations(skillName);
      setRecommendations(res.data);
      setMessage("✅ Skill added!");
    } catch (err) {
      setMessage("❌ Error adding skill.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🛠️ Add Your Skills</h2>

      <div style={styles.card}>
        <input style={styles.input}
          placeholder="Enter skill (e.g. java, python, react)"
          onChange={e => setSkillName(e.target.value)} />

        <select style={styles.input} onChange={e => setLevel(e.target.value)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <button style={styles.button} onClick={handleAdd}>
          ➕ Add Skill & Get Recommendations
        </button>

        {message && <p style={{color:'green', marginTop:10}}>{message}</p>}
      </div>

      {recommendations && (
        <div style={styles.recBox}>
          <div style={styles.recCard}>
            <h3>📚 Skills to Learn</h3>
            <ul>{recommendations.skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div style={styles.recCard}>
            <h3>🛠️ Projects to Build</h3>
            <ul>{recommendations.projects?.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </div>
          <div style={styles.recCard}>
            <h3>🎓 Courses</h3>
            <ul>{recommendations.courses?.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding:40, background:'#f0f4f8', minHeight:'100vh' },
  title: { color:'#1a1a2e', marginBottom:20 },
  card: { background:'white', padding:30, borderRadius:12,
          boxShadow:'0 4px 15px rgba(0,0,0,0.08)', maxWidth:500 },
  input: { width:'100%', padding:12, marginBottom:15, borderRadius:8,
           border:'1px solid #ddd', fontSize:14, boxSizing:'border-box' },
  button: { width:'100%', padding:12, background:'#4f46e5', color:'white',
            border:'none', borderRadius:8, fontSize:15, cursor:'pointer' },
  recBox: { display:'flex', gap:20, marginTop:30, flexWrap:'wrap' },
  recCard: { background:'white', padding:25, borderRadius:12, flex:1,
             minWidth:200, boxShadow:'0 4px 15px rgba(0,0,0,0.08)' }
};

export default Skills;