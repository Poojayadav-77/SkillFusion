import { useState, useEffect } from 'react';
import { addNote, getNotes, deleteNote } from '../services/api';
import { getSkills } from '../services/api';

function LearningNotes() {
  const [notes, setNotes] = useState([]);
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({ skillName:'', note:'' });
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    getNotes(userId).then(res => setNotes(res.data));
    getSkills(userId).then(res => setSkills(res.data));
  }, []);

  const handleAdd = async () => {
    if (!form.note) { setMessage('❌ Please write a note!'); return; }
    const userId = localStorage.getItem('userId') || 1;
    const today = new Date().toLocaleDateString('en-IN');
    const res = await addNote({ ...form, userId, date: today });
    setNotes([res.data, ...notes]);
    setForm({ skillName:'', note:'' });
    setMessage('✅ Note saved!');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    setNotes(notes.filter(n => n.id !== id));
  };

  const filtered = filter === 'all' ? notes :
    notes.filter(n => n.skillName === filter);

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>📝 Learning Notes</h1>
        <p style={styles.heroSub}>Write what you learn every day and track your journey!</p>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        <div style={styles.statCard('#6366f1', '#818cf8')}>
          <h2>{notes.length}</h2><p>Total Notes</p>
        </div>
        <div style={styles.statCard('#10b981', '#34d399')}>
          <h2>{new Set(notes.map(n => n.date)).size}</h2><p>Days Logged</p>
        </div>
        <div style={styles.statCard('#f59e0b', '#fbbf24')}>
          <h2>{new Set(notes.map(n => n.skillName).filter(Boolean)).size}</h2>
          <p>Skills Covered</p>
        </div>
      </div>

      {/* Add Note */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:15}}>✍️ Write Today's Learning</h3>
        <select style={styles.input}
          value={form.skillName}
          onChange={e => setForm({...form, skillName: e.target.value})}>
          <option value="">-- Select Skill (Optional) --</option>
          {skills.map(s => (
            <option key={s.id} value={s.skillName}>{s.skillName}</option>
          ))}
        </select>
        <textarea style={styles.textarea}
          placeholder="What did you learn today? Write your notes here..."
          value={form.note}
          rows={4}
          onChange={e => setForm({...form, note: e.target.value})} />
        <button style={styles.btn} onClick={handleAdd}>💾 Save Note</button>
        {message && <p style={{color:'green', marginTop:10}}>{message}</p>}
      </div>

      {/* Filter */}
      <div style={styles.filterRow}>
        <button style={styles.filterBtn(filter === 'all')}
          onClick={() => setFilter('all')}>All Notes</button>
        {skills.map(s => (
          <button key={s.id}
            style={styles.filterBtn(filter === s.skillName)}
            onClick={() => setFilter(s.skillName)}>
            {s.skillName}
          </button>
        ))}
      </div>

      {/* Notes List */}
      {filtered.length === 0 ? (
        <div style={styles.emptyCard}>
          <div style={{fontSize:50}}>📝</div>
          <h3>No notes yet!</h3>
          <p style={{color:'#64748b'}}>Start writing your daily learning notes above</p>
        </div>
      ) : (
        filtered.map(note => (
          <div key={note.id} style={styles.noteCard}>
            <div style={styles.noteHeader}>
              <div style={styles.noteLeft}>
                {note.skillName && (
                  <span style={styles.skillTag}>{note.skillName}</span>
                )}
                <span style={styles.dateTag}>📅 {note.date}</span>
              </div>
              <button style={styles.deleteBtn}
                onClick={() => handleDelete(note.id)}>🗑️</button>
            </div>
            <p style={styles.noteText}>{note.note}</p>
          </div>
        ))
      )}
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
  statsRow: { display:'flex', gap:20, marginBottom:25, flexWrap:'wrap' },
  statCard: (c1, c2) => ({
    background:`linear-gradient(135deg, ${c1}, ${c2})`,
    color:'white', padding:'20px', borderRadius:14,
    textAlign:'center', flex:1, minWidth:120
  }),
  card: {
    background:'white', borderRadius:16, padding:25,
    marginBottom:25, boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  input: {
    width:'100%', padding:11, borderRadius:8, border:'1px solid #e2e8f0',
    fontSize:14, marginBottom:12, boxSizing:'border-box'
  },
  textarea: {
    width:'100%', padding:12, borderRadius:8, border:'1px solid #e2e8f0',
    fontSize:14, marginBottom:12, boxSizing:'border-box', resize:'vertical'
  },
  btn: {
    background:'#4f46e5', color:'white', border:'none',
    borderRadius:10, padding:'12px 28px', fontSize:15,
    fontWeight:'bold', cursor:'pointer'
  },
  filterRow: { display:'flex', gap:10, flexWrap:'wrap', marginBottom:20 },
  filterBtn: (active) => ({
    padding:'8px 16px', borderRadius:20, border:'none', cursor:'pointer',
    background: active ? '#4f46e5' : 'white',
    color: active ? 'white' : '#64748b',
    fontWeight: active ? 'bold' : 'normal',
    boxShadow:'0 2px 8px rgba(0,0,0,0.06)'
  }),
  emptyCard: {
    background:'white', borderRadius:16, padding:60,
    textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.07)'
  },
  noteCard: {
    background:'white', borderRadius:12, padding:20,
    marginBottom:15, boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
  },
  noteHeader: {
    display:'flex', justifyContent:'space-between',
    alignItems:'center', marginBottom:10
  },
  noteLeft: { display:'flex', gap:10, alignItems:'center' },
  skillTag: {
    background:'#eff6ff', color:'#4f46e5', padding:'4px 12px',
    borderRadius:20, fontSize:12, fontWeight:'bold'
  },
  dateTag: { color:'#94a3b8', fontSize:12 },
  noteText: { margin:0, color:'#1a1a2e', fontSize:14, lineHeight:1.6 },
  deleteBtn: {
    background:'#fee2e2', color:'#dc2626', border:'none',
    borderRadius:8, padding:'6px 10px', cursor:'pointer'
  }
};

export default LearningNotes;