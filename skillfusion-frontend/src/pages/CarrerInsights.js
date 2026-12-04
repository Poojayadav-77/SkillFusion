import { useState } from "react";

const API_URL = "https://api.anthropic.com/v1/messages";

export default function CareerInsights() {
  const [role, setRole]         = useState("");
  const [skills, setSkills]     = useState("");
  const [insights, setInsights] = useState(null);
  const [loading, setLoading]   = useState(false);

  const getInsights = async () => {
    setLoading(true);
    setInsights(null);

    const prompt = `You are a career market analyst. Provide detailed insights for:
Role: ${role}
Skills: ${skills}

Respond ONLY in JSON (no markdown, no backticks):
{
  "demandLevel": "High",
  "demandScore": 85,
  "avgSalary": { "entry": "$60k", "mid": "$95k", "senior": "$140k" },
  "topCompanies": ["Co1", "Co2", "Co3", "Co4", "Co5"],
  "trendingSkills": [{ "skill": "name", "growth": "+35%", "hot": true }],
  "industryTrends": [{ "trend": "title", "impact": "description", "type": "positive" }],
  "interviewTopics": ["Topic1", "Topic2", "Topic3", "Topic4", "Topic5"],
  "outlook": "2 sentence market outlook"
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
          max_tokens: 1200,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content[0].text.replace(/```json|```/g, "").trim();
      setInsights(JSON.parse(text));
    } catch (e) {
      setInsights({ error: "Could not load insights. Please try again." });
    }
    setLoading(false);
  };

  const demandColor = { High: "#10b981", Medium: "#f59e0b", Low: "#ef4444" };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 900, margin: "0 auto", padding: 24, background: "#f8fafc", minHeight: "100vh" }}>

      <div style={{ background: "linear-gradient(135deg, #059669, #0284c7)", borderRadius: 16, padding: 28, color: "white", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>📈 Career Insights & Job Trends</h1>
        <p style={{ margin: "8px 0 0", opacity: 0.85 }}>AI-powered market analysis for your target role</p>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Target Role</label>
            <input value={role} onChange={e => setRole(e.target.value)}
              placeholder="e.g. Full Stack Developer, Data Scientist..."
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Your Skills</label>
            <input value={skills} onChange={e => setSkills(e.target.value)}
              placeholder="e.g. Java, React, SQL..."
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
          </div>
        </div>
        <button onClick={getInsights} disabled={loading || !role.trim()}
          style={{ width: "100%", padding: "14px", background: loading ? "#9ca3af" : "linear-gradient(135deg, #059669, #0284c7)", color: "white", border: "none", borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "⏳ Analyzing market data..." : "🔍 Get Career Insights"}
        </button>
      </div>

      {insights && !insights.error && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", textAlign: "center" }}>
              <div style={{ fontSize: 48, fontWeight: 800, color: demandColor[insights.demandLevel] || "#10b981" }}>{insights.demandScore}</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Demand Score</div>
              <span style={{ background: (demandColor[insights.demandLevel] || "#10b981") + "22", color: demandColor[insights.demandLevel] || "#10b981", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                {insights.demandLevel} Demand
              </span>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "10px 0 0" }}>{insights.outlook}</p>
            </div>
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
              <h3 style={{ margin: "0 0 16px" }}>💰 Salary Range</h3>
              {[["Entry Level", insights.avgSalary?.entry, "#bfdbfe"],
                ["Mid Level",   insights.avgSalary?.mid,   "#bbf7d0"],
                ["Senior",      insights.avgSalary?.senior, "#fde68a"]].map(([label, val, color]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", background: color, borderRadius: 8, marginBottom: 8 }}>
                  <span style={{ fontWeight: 500 }}>{label}</span>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>🔥 Trending Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {insights.trendingSkills?.map(item => (
                <div key={item.skill} style={{ background: item.hot ? "#fef3c7" : "#f3f4f6", border: `2px solid ${item.hot ? "#fbbf24" : "#e5e7eb"}`, borderRadius: 10, padding: "8px 14px", display: "flex", gap: 8 }}>
                  {item.hot && <span>🔥</span>}
                  <span style={{ fontWeight: 600 }}>{item.skill}</span>
                  <span style={{ color: "#10b981", fontWeight: 700 }}>{item.growth}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>📊 Industry Trends</h3>
            {insights.industryTrends?.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: 12, background: "#f8fafc", borderRadius: 8, marginBottom: 8, borderLeft: `4px solid ${t.type === "positive" ? "#10b981" : t.type === "negative" ? "#ef4444" : "#f59e0b"}` }}>
                <span>{t.type === "positive" ? "📈" : t.type === "negative" ? "📉" : "➡️"}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{t.trend}</div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>{t.impact}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
              <h3 style={{ margin: "0 0 12px" }}>🏢 Top Hiring Companies</h3>
              {insights.topCompanies?.map((c, i) => (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < insights.topCompanies.length - 1 ? "1px solid #f3f4f6" : "none" }}>
                  <span style={{ width: 24, height: 24, background: "#ede9fe", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#7c3aed" }}>{i + 1}</span>
                  <span style={{ fontWeight: 500 }}>{c}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
              <h3 style={{ margin: "0 0 12px" }}>🎯 Key Interview Topics</h3>
              {insights.interviewTopics?.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: "#f0f9ff", borderRadius: 8, marginBottom: 6 }}>
                  <span style={{ color: "#0ea5e9", fontWeight: 700 }}>→</span>
                  <span style={{ fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {insights?.error && (
        <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: 20, color: "#991b1b", textAlign: "center" }}>{insights.error}</div>
      )}
    </div>
  );
}