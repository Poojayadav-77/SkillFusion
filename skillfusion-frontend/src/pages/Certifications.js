import { useState, useEffect } from 'react';
import { addCertification, getCertifications, deleteCertification } from '../services/api';

function Certifications() {
  const [certs, setCerts] = useState([]);
  const [form, setForm] = useState({ certName:'', platform:'', completedDate:'', certificateLink:'' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    getCertifications(userId).then(res => setCerts(res.data));
  }, []);

  const handleAdd = async () => {
    if (!form.certName || !form.platform) {
      setMessage('❌ Please fill name and platform!'); return;
    }
    const userId = localStorage.getItem('userId') || 1;
    const res = await addCertification({ ...form, userId });
    setCerts([...certs, res.data]);
    setForm({ certName:'', platform:'', completedDate:'', certificateLink:'' });
    setMessage('✅ Certificate added!');
  };

  const handleDelete = async (id) => {
    await deleteCertification(id);
    setCerts(certs.filter(c => c.id !== id));
  };

  const platformColor = (platform) => {
    if (platform.toLowerCase().includes('udemy')) return '#a435f0';
    if (platform.toLowerCase().includes('coursera')) return '#0056d2';
    if (platform.toLowerCase().includes('google')) return '#34a853';
    if (platform.toLowerCase().includes('microsoft')) return '#0078d4';
    return '#4f46e5';
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>📜 Certifications Tracker</h1>
        <p style={styles.heroSub}>Track all your certificates and achievements!</p>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        <div style={styles.statCard('#6366f1', '#818cf8')}>
          <h2>{certs.length}</h2><p>Total Certificates</p>
        </div>
        <div style={styles.statCard('#10b981', '#34d399')}>
          <h2>{new Set(certs.map(c => c.platform)).size}</h2><p>Platforms</p>
        </div>
        <div style={styles.statCard('#f59e0b', '#fbbf24')}>
          <h2>{certs.filter(c => c.certificateLink).length}</h2><p>With Links</p>
        </div>
      </div>

      {/* Add Form */}
      <div style={styles.card}>
        <h3 style={{color:'#1a1a2e', marginBottom:20}}>➕ Add New Certificate</h3>
        <div style={styles.formGrid}>
          <div>
            <label style={styles.label}>Certificate Name *</label>
            <input style={styles.input} placeholder="e.g. Java Masterclass"
              value={form.certName}
              onChange={e => setForm({...form, certName: e.target.value})} />
          </div>
          <div>
            <label style={styles.label}>Platform *</label>
            <input style={styles.input} placeholder="e.g. Udemy, Coursera"
              value={form.platform}
              onChange={e => setForm({...form, platform: e.target.value})} />
          </div>
          <div>
            <label style={styles.label}>Completed Date</label>
            <input style={styles.input} type="date"
              value={form.completedDate}
              onChange={e => setForm({...form, completedDate: e.target.value})} />
          </div>
          <div>
            <label style={styles.label}>Certificate Link</label>
            <input style={styles.input} placeholder="https://..."
              value={form.certificateLink}
              onChange={e => setForm({...form, certificateLink: e.target.value})} />
          </div>
        </div>
        <button style={styles.btn} onClick={handleAdd}>➕ Add Certificate</button>
        {message && <p style={{color:'green', marginTop:10}}>{message}</p>}
      </div>

      {/* Certificates Grid */}
      {certs.length === 0 ? (
        <div style={styles.emptyCard}>
          <div style={{fontSize:50}}>📜</div>
          <h3>No certificates yet!</h3>
          <p style={{color:'#64748b'}}>Add your first certificate above</p>
        </div>
      ) : (
        <div style={styles.certsGrid}>
          {certs.map(cert => (
            <div key={cert.id} style={styles.certCard}>
              <div style={styles.certTop(platformColor(cert.platform))}>
                <div style={styles.certIcon}>🏆</div>
                <div style={styles.platformBadge}>{cert.platform}</div>
              </div>
              <div style={styles.certBody}>
                <h4 style={styles.certName}>{cert.certName}</h4>
                {cert.completedDate && (
                  <p style={styles.certDate}>📅 {cert.completedDate}</p>
                )}
                <div style={styles.certActions}>
                  {cert.certificateLink && (
                    <a href={cert.certificateLink} target="_blank"
                      rel="noreferrer" style={styles.viewBtn}>
                      🔗 View Certificate
                    </a>
                  )}
                  <button style={styles.deleteBtn}
                    onClick={() => handleDelete(cert.id)}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e, #f59e0b)',
    borderRadius:16, padding:'35px 40px', marginBottom:25, color:'white'
  },
  heroTitle: { margin:'0 0 8px', fontSize:28 },
  heroSub: { margin:0, color:'#fef3c7', fontSize:15 },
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
  formGrid: { display:'flex', gap:15, flexWrap:'wrap', marginBottom:15 },
  label: { display:'block', color:'#64748b', fontSize:13, marginBottom:5 },
  input: {
    width:'100%', padding:11, borderRadius:8, border:'1px solid #e2e8f0',
    fontSize:14, boxSizing:'border-box'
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
  certsGrid: { display:'flex', flexWrap:'wrap', gap:20 },
  certCard: {
    background:'white', borderRadius:16, flex:1, minWidth:250,
    maxWidth:320, boxShadow:'0 4px 20px rgba(0,0,0,0.07)', overflow:'hidden'
  },
  certTop: (color) => ({
    background:`linear-gradient(135deg, ${color}, ${color}99)`,
    padding:'20px', display:'flex',
    justifyContent:'space-between', alignItems:'center'
  }),
  certIcon: { fontSize:32 },
  platformBadge: {
    background:'rgba(255,255,255,0.3)', color:'white',
    padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:'bold'
  },
  certBody: { padding:20 },
  certName: { margin:'0 0 8px', color:'#1a1a2e', fontSize:16 },
  certDate: { margin:'0 0 12px', color:'#64748b', fontSize:13 },
  certActions: { display:'flex', gap:10, alignItems:'center' },
  viewBtn: {
    background:'#eff6ff', color:'#4f46e5', padding:'6px 12px',
    borderRadius:8, fontSize:12, fontWeight:'bold', textDecoration:'none'
  },
  deleteBtn: {
    background:'#fee2e2', color:'#dc2626', border:'none',
    borderRadius:8, padding:'6px 10px', cursor:'pointer'
  }
};

export default Certifications;