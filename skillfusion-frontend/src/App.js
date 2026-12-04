import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Skills from "./pages/Skills";
import SkillGap from "./pages/SkillGap";
import Notifications from "./pages/Notifications";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import Certifications from "./pages/Certifications";
import LearningNotes from "./pages/LearningNotes";
import CareerGoals from "./pages/CareerGoals";

// 🔐 Protected Route
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Login />;
}

// 🚀 Navbar (Improved UI)
function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={navStyle}>
      <h2 style={logoStyle}>🚀 SkillFusion</h2>

      <div style={menuStyle}>
        <Link to="/dashboard" style={linkStyle}>🏠</Link>
        <Link to="/skills" style={linkStyle}>🛠️</Link>
        <Link to="/skillgap" style={linkStyle}>🔍</Link>
        <Link to="/progress" style={linkStyle}>📈</Link>
        <Link to="/goals" style={linkStyle}>🎯</Link>
        <Link to="/certifications" style={linkStyle}>📜</Link>
        <Link to="/notes" style={linkStyle}>📝</Link>
        <Link to="/notifications" style={linkStyle}>🔔</Link>
        <Link to="/profile" style={linkStyle}>👤</Link>

        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

// 🎯 MAIN APP
function App() {
  return (
    <Router>
      <Navbar />

      <div style={container}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/skills" element={<PrivateRoute><Skills /></PrivateRoute>} />
          <Route path="/skillgap" element={<PrivateRoute><SkillGap /></PrivateRoute>} />
          <Route path="/progress" element={<PrivateRoute><Progress /></PrivateRoute>} />
          <Route path="/goals" element={<PrivateRoute><CareerGoals /></PrivateRoute>} />
          <Route path="/certifications" element={<PrivateRoute><Certifications /></PrivateRoute>} />
          <Route path="/notes" element={<PrivateRoute><LearningNotes /></PrivateRoute>} />
          <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


// 🎨 STYLES (Modern Dark UI)

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 25px",
  background: "#0f172a",
  color: "white",
  boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
};

const logoStyle = {
  fontSize: "20px",
  fontWeight: "bold"
};

const menuStyle = {
  display: "flex",
  gap: "10px",
  alignItems: "center",
  flexWrap: "wrap"
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "8px",
  background: "rgba(255,255,255,0.1)",
  transition: "0.3s"
};

const logoutBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "6px 12px",
  cursor: "pointer"
};

const container = {
  padding: "20px",
  background: "#111827",
  minHeight: "100vh",
  color: "white"
};