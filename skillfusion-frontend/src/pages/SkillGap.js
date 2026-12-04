import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://api.anthropic.com/v1/messages";
const USER_ID = 3;

const SUGGESTED_ROLES = [
  "Full Stack Developer", "Backend Developer", "Frontend Developer",
  "Data Scientist", "DevOps Engineer", "Android Developer",
  "iOS Developer", "Machine Learning Engineer", "Cloud Engineer",
  "Cybersecurity Engineer", "UI/UX Designer", "Database Administrator",
  "Game Developer", "Blockchain Developer", "QA Engineer"
];

export default function SkillGap() {
  const [targetRole, setTargetRole]       = useState("");
  const [customRole, setCustomRole]       = useState("");
  const [useCustom, setUseCustom]         = useState(false);
  const [userSkills, setUserSkills]       = useState([]);
  const [extraSkills, setExtraSkills]     = useState("");
  const [analysis, setAnalysis]           = useState(null);
  const [loading, setLoading]             = useState(false);
  const [loadingSkills, setLoadingSkills] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/skills/user/${USER_ID}`);
        const allSkills = [];
        res.data.forEach(skill => {
          allSkills.push(skill.skillName);
          if (skill.subSkills) {
            skill.subSkills.forEach(s => allSkills.push(s.subSkillName));
          }
        });
        setUserSkills(allSkills);
      } catch (e) {
        setUserSkills([]);
      }
      setLoadingSkills(false);
    };
    fetchSkills();
  }, []);

  const analyzeGap = async () => {
    const finalRole = useCustom ? customRole.trim() : targetRole;
    if (!finalRole) return alert("Please enter or select a role!");

    setLoading(true);
    setAnalysis(null);

    const allUserSkills = [
      ...userSkills,
      ...extraSkills.split(",").map(s => s.trim()).filter(Boolean)
    ];

    const prompt = `You are a senior career advisor with deep knowledge of tech job markets.

User wants to become: ${finalRole}
User currently knows: ${allUserSkills.join(", ") || "Nothing yet"}

Do a complete skill gap analysis. Be specific to the EXACT role they want.

Respond ONLY in valid JSON (no markdown, no backticks):
{
  "requiredSkills": ["skill1", "skill2", "skill3", "skill4", "skill5", "skill6", "skill7", "skill8"],
  "matched": ["skills user already has from required list"],
  "missing": ["skills user does not have yet"],
  "readiness": 65,
  "summary": "Honest 2 sentence assessment",
  "nextStep": "Single most important action this week",
  "priority_skills": [
    {
      "skill": "Skill Name",
      "reason": "Why this is critical for this role",
      "timeToLearn": "X weeks",
      "freeResource": "Specific free resource name",
      "paidResource": "Specific paid resource name"
    }
  ],
  "strengths": ["what they are already good at"],
  "salaryImpact": "How learning these skills affects salary",
  "jobTitles": ["Related job title 1", "Related job title 2", "Related job title 3"]
}`;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.REACT_APP_ANTHROPIC_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content[0].text.replace(/```json|```/g, "").trim();
      setAnalysis({ ...JSON.parse(text), role: finalRole });
    } catch (e) {
      setAnalysis({ error: "AI analysis failed. Please try again." });
    }
    setLoading(false);
  };

  const readinessColor = !analysis ? "#6366f1"
    : analysis.readiness >= 70 ? "#10b981"
    : analysis.readiness >= 40 ? "#f59e0b"
    : "#ef4444";

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 820, margin: "0 auto", padding: 24, background: "#f8fafc", minHeight: "100vh" }}>

      <div style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", borderRadius: 16, padding: 28, color: "white", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>🎯 Skill Gap Analyzer</h1>
        <p style={{ margin: "8px 0 0", opacity: 0.85 }}>AI-powered — works for ANY role!</p>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>

        {/* Saved Skills */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: 8 }}>
            📚 Your Saved Skills {loadingSkills ? "(loading...)" : `(${userSkills.length} found)`}
          </label>
          <div style={{ background: "#f0f9ff", border: "2px solid #bae6fd", borderRadius: 8, padding: 12, minHeight: 44 }}>
            {loadingSkills ? (
              <span style={{ color: "#9ca3af" }}>Loading...</span>
            ) : userSkills.length > 0 ? (
              userSkills.map(s => (
                <span key={s} style={{ display: "inline-block", background: "#dbeafe", color: "#1d4ed8", padding: "3px 10px", borderRadius: 20, fontSize: 13, margin: "3px", fontWeight: 500 }}>{s}</span>
              ))
            ) : (
              <span style={{ color: "#9ca3af", fontSize: 13 }}>No saved skills — add on dashboard or type below</span>
            )}
          </div>
        </div>

        {/* Extra Skills */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: 8 }}>
            ➕ Add Extra Skills (optional)
          </label>
          <input
            value={extraSkills}
            onChange={e => setExtraSkills(e.target.value)}
            placeholder="e.g. Python, AWS, Figma, C++... (comma separated)"
            style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }}
          />
        </div>

        {/* Role Toggle */}
        <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: 8 }}>🎯 Target Role</label>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <button onClick={() => setUseCustom(false)}
            style={{ padding: "8px 16px", borderRadius: 8, border: "2px solid", borderColor: !useCustom ? "#6366f1" : "#e5e7eb", background: !useCustom ? "#ede9fe" : "white", color: !useCustom ? "#6366f1" : "#374151", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
            📋 Pick from List
          </button>
          <button onClick={() => setUseCustom(true)}
            style={{ padding: "8px 16px", borderRadius: 8, border: "2px solid", borderColor: useCustom ? "#6366f1" : "#e5e7eb", background: useCustom ? "#ede9fe" : "white", color: useCustom ? "#6366f1" : "#374151", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
            ✏️ Type Any Role
          </button>
        </div>

        {!useCustom ? (
          <select value={targetRole} onChange={e => setTargetRole(e.target.value)}
            style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, background: "white", marginBottom: 16 }}>
            <option value="">-- Select a Role --</option>
            {SUGGESTED_ROLES.map(role => <option key={role} value={role}>{role}</option>)}
          </select>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <input
              value={customRole}
              onChange={e => setCustomRole(e.target.value)}
              placeholder="Type ANY role — e.g. Prompt Engineer, AR Developer, Data Analyst..."
              style={{ width: "100%", padding: "12px", border: "2px solid #6366f1", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }}
            />
            <span style={{ fontSize: 12, color: "#6366f1", fontWeight: 600 }}>✨ AI finds required skills for any role you type!</span>
          </div>
        )}

        <button onClick={analyzeGap} disabled={loading || (!targetRole && !customRole.trim())}
          style={{ width: "100%", padding: "14px", background: loading ? "#9ca3af" : "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "⏳ AI is analyzing..." : "🔍 Analyze My Skill Gap"}
        </button>
      </div>

      {/* Results */}
      {analysis && !analysis.error && (
        <div>

          {/* Score */}
          <div style={{ background: "white", borderRadius: 12, padding: 24, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ fontSize: 13, color: "#9ca3af" }}>Analysis for</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#1f2937", marginBottom: 12 }}>🎯 {analysis.role}</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: readinessColor }}>{analysis.readiness}%</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Role Readiness</div>
            <div style={{ background: "#f3f4f6", borderRadius: 10, height: 14, margin: "0 40px 12px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${analysis.readiness}%`, background: `linear-gradient(90deg, ${readinessColor}, #667eea)`, borderRadius: 10, transition: "width 1s" }} />
            </div>
            <p style={{ color: "#6b7280", margin: "0 0 12px" }}>{analysis.summary}</p>
            <div style={{ background: "#fef3c7", border: "2px solid #fbbf24", borderRadius: 8, padding: "10px 16px", display: "inline-block" }}>
              <span style={{ fontWeight: 600, color: "#92400e" }}>⚡ This Week: {analysis.nextStep}</span>
            </div>
          </div>

          {/* All Required Skills */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>📋 All Required Skills for {analysis.role}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {analysis.requiredSkills?.map(s => {
                const have = analysis.matched?.some(m => m.toLowerCase() === s.toLowerCase());
                return (
                  <span key={s} style={{ background: have ? "#bbf7d0" : "#fee2e2", color: have ? "#166534" : "#991b1b", border: `1px solid ${have ? "#86efac" : "#fca5a5"}`, padding: "5px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                    {have ? "✅" : "❌"} {s}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Matched vs Missing */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: "#f0fdf4", border: "2px solid #86efac", borderRadius: 12, padding: 20 }}>
              <h3 style={{ margin: "0 0 12px", color: "#166534" }}>✅ You Have ({analysis.matched?.length || 0})</h3>
              {analysis.matched?.length > 0
                ? analysis.matched.map(s => <span key={s} style={{ display: "inline-block", background: "#bbf7d0", color: "#166534", padding: "4px 10px", borderRadius: 20, fontSize: 13, margin: "3px", fontWeight: 500 }}>{s}</span>)
                : <p style={{ color: "#9ca3af", fontSize: 13 }}>None yet!</p>}
            </div>
            <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: 20 }}>
              <h3 style={{ margin: "0 0 12px", color: "#991b1b" }}>❌ You Need ({analysis.missing?.length || 0})</h3>
              {analysis.missing?.map(s => <span key={s} style={{ display: "inline-block", background: "#fee2e2", color: "#991b1b", padding: "4px 10px", borderRadius: 20, fontSize: 13, margin: "3px", fontWeight: 500 }}>{s}</span>)}
            </div>
          </div>

          {/* Salary Impact */}
          {analysis.salaryImpact && (
            <div style={{ background: "#f0fdf4", border: "2px solid #86efac", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 8px", color: "#166534" }}>💰 Salary Impact</h3>
              <p style={{ margin: 0, color: "#166534" }}>{analysis.salaryImpact}</p>
            </div>
          )}

          {/* Job Titles */}
          {analysis.jobTitles && (
            <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
              <h3 style={{ margin: "0 0 12px" }}>💼 Related Job Titles You Can Apply For</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {analysis.jobTitles.map(t => (
                  <span key={t} style={{ background: "#ede9fe", color: "#7c3aed", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* Priority Plan */}
          <div style={{ background: "white", borderRadius: 12, padding: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 16px" }}>🚀 AI Priority Learning Plan</h3>
            {analysis.priority_skills?.map((item, i) => (
              <div key={i} style={{ background: "#f8fafc", borderRadius: 10, padding: 16, marginBottom: 12, borderLeft: "4px solid #667eea" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>#{i + 1} {item.skill}</span>
                  <span style={{ background: "#ede9fe", color: "#7c3aed", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>⏱ {item.timeToLearn}</span>
                </div>
                <p style={{ margin: "0 0 10px", fontSize: 14, color: "#6b7280" }}>{item.reason}</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <span style={{ background: "#d1fae5", color: "#065f46", padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>🆓 {item.freeResource}</span>
                  <span style={{ background: "#fef3c7", color: "#92400e", padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>💰 {item.paidResource}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis?.error && (
        <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: 20, color: "#991b1b", textAlign: "center" }}>
          {analysis.error}
        </div>
      )}
    </div>
  );
}