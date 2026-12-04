import { useState } from "react";

const API_URL = "https://api.anthropic.com/v1/messages";

export default function AIAdvisor() {
  const [skills, setSkills]         = useState("");
  const [interests, setInterests]   = useState("");
  const [experience, setExperience] = useState("fresher");
  const [recs, setRecs]             = useState(null);
  const [loading, setLoading]       = useState(false);

  const getRecs = async () => {
    setLoading(true);
    setRecs(null);

    const prompt = `You are an AI career advisor. Based on this profile give smart recommendations:
Skills: ${skills}
Interests: ${interests}
Experience: ${experience}

Respond ONLY in JSON (no markdown, no backticks):
{
  "careerMatches": [{ "role": "Title", "match": 85, "reason": "why they match" }],
  "suggestedSkills": [{ "skill": "name", "why": "reason", "priority": "high" }],
  "recommendedCourses": [{ "title": "name", "platform": "Udemy", "duration": "X hrs", "free": true }],
  "recommendedProjects": [{ "title": "name", "description": "what to build", "skills": ["s1"], "difficulty": "intermediate" }],
  "weeklyPlan": [{ "day": "Monday", "task": "what to do", "duration": "1 hour" }]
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
      setRecs(JSON.parse(text));
    } catch (e) {
      setRecs({ error: "Failed to get recommendations. Try again." });
    }
    setLoading(false);
  };

  const priorityColor = { high: "#ef4444", medium: "#f59e0b", low: "#10b981" };
  const diffColor     = { beginner: "#10b981", intermediate: "#f59e0b", advanced: "#ef4444" };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 900, margin: "0 auto", padding: 24, background: "#f8fafc", minHeight: "100vh" }}>

      <div style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)", borderRadius: 16, padding: 28, color: "white", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>🤖 AI Advisor</h1>
        <p style={{ margin: "8px 0 0", opacity: 0.85 }}>Personalized skills, courses & projects just for you</p>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Your Current Skills</label>
            <textarea value={skills} onChange={e => setSkills(e.target.value)}
              placeholder="e.g. Java, Spring Boot, SQL..."
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, resize: "none", height: 80, boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Interests & Goals</label>
            <textarea value={interests} onChange={e => setInterests(e.target.value)}
              placeholder="e.g. web dev, AI, cloud computing..."
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, resize: "none", height: 80, boxSizing: "border-box" }} />
          </div>
        </div>

        <select value={experience} onChange={e => setExperience(e.target.value)}
          style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, background: "white", marginBottom: 16 }}>
          <option value="student">🎓 Student</option>
          <option value="fresher">🌱 Fresher (0-1 years)</option>
          <option value="junior">💻 Junior (1-3 years)</option>
          <option value="mid">📈 Mid-level (3-5 years)</option>
          <option value="senior">🚀 Senior (5+ years)</option>
        </select>

        <button onClick={getRecs} disabled={loading || !skills.trim()}
          style={{ width: "100%", padding: "14px", background: loading ? "#9ca3af" : "linear-gradient(135deg, #f59e0b, #ef4444)", color: "white", border: "none", borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "⏳ Getting recommendations..." : "✨ Get AI Recommendations"}
        </button>
      </div>

      {recs && !recs.error && (
        <div>
          {/* Career Matches */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 16px" }}>🎯 Best Career Matches</h3>
            {recs.careerMatches?.map((c, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#f8fafc", borderRadius: 8, marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{c.role}</div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>{c.reason}</div>
                </div>
                <div style={{ textAlign: "center", minWidth: 60 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.match >= 80 ? "#10b981" : c.match >= 60 ? "#f59e0b" : "#ef4444" }}>{c.match}%</div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>match</div>
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Skills */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>💡 Skills to Learn Next</h3>
            {recs.suggestedSkills?.map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "#f8fafc", borderRadius: 8, marginBottom: 8, borderLeft: `4px solid ${priorityColor[s.priority] || "#6366f1"}` }}>
                <div>
                  <span style={{ fontWeight: 600 }}>{s.skill}</span>
                  <span style={{ fontSize: 13, color: "#6b7280", marginLeft: 8 }}>{s.why}</span>
                </div>
                <span style={{ background: (priorityColor[s.priority] || "#6366f1") + "22", color: priorityColor[s.priority] || "#6366f1", padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{s.priority}</span>
              </div>
            ))}
          </div>

          {/* Courses */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>📚 Recommended Courses</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {recs.recommendedCourses?.map((c, i) => (
                <div key={i} style={{ padding: 14, background: "#f8fafc", borderRadius: 10, border: "1px solid #e5e7eb" }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{c.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, color: "#6366f1", fontWeight: 500 }}>📍 {c.platform}</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      {c.free && <span style={{ background: "#d1fae5", color: "#065f46", padding: "2px 6px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>FREE</span>}
                      <span style={{ fontSize: 12, color: "#9ca3af" }}>⏱ {c.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>🏗️ Projects to Build</h3>
            {recs.recommendedProjects?.map((p, i) => (
              <div key={i} style={{ padding: 14, background: "#f8fafc", borderRadius: 10, border: "1px solid #e5e7eb", marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{p.title}</span>
                  <span style={{ background: (diffColor[p.difficulty] || "#10b981") + "22", color: diffColor[p.difficulty] || "#10b981", padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{p.difficulty}</span>
                </div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>{p.description}</div>
                {p.skills?.map(s => <span key={s} style={{ display: "inline-block", background: "#ede9fe", color: "#7c3aed", padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600, margin: "2px" }}>{s}</span>)}
              </div>
            ))}
          </div>

          {/* Weekly Plan */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>📅 Weekly Study Plan</h3>
            {recs.weeklyPlan?.map((day, i) => (
              <div key={i} style={{ display: "flex", gap: 16, padding: "10px 14px", background: i % 2 === 0 ? "#f8fafc" : "white", borderRadius: 8, marginBottom: 4, alignItems: "center" }}>
                <span style={{ fontWeight: 700, color: "#6366f1", minWidth: 90 }}>{day.day}</span>
                <span style={{ flex: 1 }}>{day.task}</span>
                <span style={{ fontSize: 13, color: "#9ca3af" }}>⏱ {day.duration}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {recs?.error && (
        <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: 20, color: "#991b1b", textAlign: "center" }}>{recs.error}</div>
      )}
    </div>
  );
}
