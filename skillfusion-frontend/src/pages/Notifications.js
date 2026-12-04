import { useState, useEffect } from 'react';
import { getSkills } from '../services/api';

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || 1;
    getSkills(userId).then(res => {
      setSkills(res.data);
      generateNotifications(res.data);
    });
  }, []);

  const generateNotifications = (skills) => {
    const notifs = [];
    const now = new Date();

    notifs.push({
      id: 1, type: 'welcome', icon: '👋',
      title: 'Welcome to SkillFusion!',
      message: 'Start by adding your skills and get AI recommendations.',
      time: 'Just now', color: '#eff6ff', border: '#3b82f6'
    });

    if (skills.length === 0) {
      notifs.push({
        id: 2, type: 'warning', icon: '⚠️',
        title: 'No Skills Added Yet!',
        message: 'Add your first skill to get personalized recommendations.',
        time: '1 min ago', color: '#fefce8', border: '#eab308'
      });
    }

    skills.forEach((skill, i) => {
      if (skill.level === 'beginner') {
        notifs.push({
          id: 10 + i, type: 'reminder', icon: '🎯',
          title: `Keep Learning ${skill.skillName}!`,
          message: `You are at beginner level in ${skill.skillName}. Practice daily to reach intermediate!`,
          time: `${i + 2} mins ago`, color: '#f0fdf4', border: '#22c55e'
        });
      }
      if (skill.level === 'intermediate') {
        notifs.push({
          id: 20 + i, type: 'tip', icon: '💡',
          title: `Level Up Your ${skill.skillName}!`,
          message: `Great progress in ${skill.skillName}! Build 1-2 more projects to reach advanced level.`,
          time: `${i + 3} mins ago`, color: '#fdf4ff', border: '#a855f7'
        });
      }
      if (skill.level === 'advanced') {
        notifs.push({
          id: 30 + i, type: 'success', icon: '🏆',
          title: `${skill.skillName} - Expert Level!`,
          message: `Amazing! You are at advanced level in ${skill.skillName}. Start mentoring others!`,
          time: `${i + 4} mins ago`, color: '#f0fdf4', border: '#16a34a'
        });
      }
    });

    notifs.push({
      id: 100, type: 'reminder', icon: '📝',
      title: 'Daily Reminder',
      message: 'Practice coding for at least 1 hour today on LeetCode or HackerRank!',
      time: '1 hour ago', color: '#fff7ed', border: '#f97316'
    });

    notifs.push({
      id: 101, type: 'tip', icon: '🚀',
      title: 'Career Tip of the Day',
      message: 'Update your LinkedIn profile with your latest skills and projects to attract recruiters!',
      time: '2 hours ago', color: '#eff6ff', border: '#3b82f6'
    });

    notifs.push({
      id: 102, type: 'reminder', icon: '🎓',
      title: 'Complete a Course Today',
      message: 'Spend 30 minutes on your Udemy or Coursera course today to stay on track!',
      time: '3 hours ago', color: '#fefce8', border: '#eab308'
    });

    setNotifications(notifs);
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>🔔 Notifications & Reminders</h1>
        <p style={styles.heroSub}>Stay on track with your learning journey!</p>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard('#6366f1', '#818cf8')}>
          <h2>{notifications.length}</h2>
          <p>Total Notifications</p>
        </div>
        <div style={styles.statCard('#10b981', '#34d399')}>
          <h2>{notifications.filter(n => n.type === 'success').length}</h2>
          <p>Achievements</p>
        </div>
        <div style={styles.statCard('#f59e0b', '#fbbf24')}>
          <h2>{notifications.filter(n => n.type === 'reminder').length}</h2>
          <p>Reminders</p>
        </div>
        <div style={styles.statCard('#8b5cf6', '#a78bfa')}>
          <h2>{notifications.filter(n => n.type === 'tip').length}</h2>
          <p>Tips</p>
        </div>
      </div>

      <div style={styles.notifList}>
        {notifications.map(notif => (
          <div key={notif.id} style={styles.notifCard(notif.color, notif.border)}>
            <div style={styles.notifIcon}>{notif.icon}</div>
            <div style={{flex:1}}>
              <div style={styles.notifHeader}>
                <h4 style={styles.notifTitle}>{notif.title}</h4>
                <span style={styles.notifTime}>{notif.time}</span>
              </div>
              <p style={styles.notifMsg}>{notif.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { background:'#f1f5f9', minHeight:'100vh', padding:'30px 40px' },
  hero: {
    background:'linear-gradient(135deg, #1a1a2e, #0ea5e9)',
    borderRadius:16, padding:'35px 40px', marginBottom:25, color:'white'
  },
  heroTitle: { margin:'0 0 8px', fontSize:28 },
  heroSub: { margin:0, color:'#bae6fd', fontSize:15 },
  statsRow: { display:'flex', gap:20, marginBottom:25, flexWrap:'wrap' },
  statCard: (c1, c2) => ({
    background:`linear-gradient(135deg, ${c1}, ${c2})`,
    color:'white', padding:'20px', borderRadius:14,
    textAlign:'center', flex:1, minWidth:120
  }),
  notifList: { display:'flex', flexDirection:'column', gap:15 },
  notifCard: (bg, border) => ({
    background:bg, borderLeft:`5px solid ${border}`,
    borderRadius:12, padding:20,
    display:'flex', gap:15, alignItems:'flex-start',
    boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
  }),
  notifIcon: { fontSize:30, flexShrink:0 },
  notifHeader: {
    display:'flex', justifyContent:'space-between',
    alignItems:'center', marginBottom:6
  },
  notifTitle: { margin:0, color:'#1a1a2e', fontSize:15 },
  notifTime: { color:'#94a3b8', fontSize:12, flexShrink:0 },
  notifMsg: { margin:0, color:'#64748b', fontSize:14 }
};

export default Notifications;