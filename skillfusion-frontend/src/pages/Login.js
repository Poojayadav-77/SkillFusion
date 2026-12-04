import { useState } from 'react';
import { loginUser } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser(email, password);
      if (res.data) {
        localStorage.setItem('userId', res.data.id);
        localStorage.setItem('userName', res.data.name);
        setMessage("✅ Welcome " + res.data.name + "!");
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err) {
      setMessage("❌ Invalid email or password.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔐 SkillFusion Login</h2>

        <input style={styles.input} placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input style={styles.input} placeholder="Password" type="password"
          onChange={e => setPassword(e.target.value)} />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        {message && <p style={styles.message}>{message}</p>}

        <p style={{marginTop:15, textAlign:'center'}}>
          No account?
          <span style={styles.link} onClick={() => navigate('/register')}> Register</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center',
               alignItems:'center', height:'100vh', background:'#f0f4f8' },
  card: { background:'white', padding:40, borderRadius:12,
          boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:350 },
  title: { textAlign:'center', color:'#1a1a2e', marginBottom:25 },
  input: { width:'100%', padding:12, marginBottom:15, borderRadius:8,
           border:'1px solid #ddd', fontSize:14, boxSizing:'border-box' },
  button: { width:'100%', padding:12, background:'#4f46e5', color:'white',
            border:'none', borderRadius:8, fontSize:16, cursor:'pointer' },
  message: { textAlign:'center', marginTop:15, color:'green' },
  link: { color:'#4f46e5', cursor:'pointer', fontWeight:'bold' }
};

export default Login;