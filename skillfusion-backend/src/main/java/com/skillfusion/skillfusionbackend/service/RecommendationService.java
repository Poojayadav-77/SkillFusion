package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.SkillRepository;
import com.skillfusion.skillfusionbackend.repository.CareerGoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final SkillRepository skillRepository;
    private final CareerGoalRepository careerGoalRepository;

    // ── Learning Path ─────────────────────────────────────────────────────────
    public Map<String, Object> generateLearningPath(String targetRole) {
        String role = targetRole.toLowerCase().trim();

        List<Map<String, Object>> phases = buildPhases(role);

        Map<String, Object> result = new HashMap<>();
        result.put("targetRole",     targetRole);
        result.put("phases",         phases);
        result.put("totalDuration",  estimateDuration(phases.size()));
        return result;
    }

    private List<Map<String, Object>> buildPhases(String role) {
        List<Map<String, Object>> phases = new ArrayList<>();

        if (role.contains("full stack") || role.contains("fullstack")) {
            phases.add(phase("Foundation", "4–6 weeks",
                    item("HTML & CSS Fundamentals", "Course"),
                    item("JavaScript ES6+",          "Course"),
                    item("Git & GitHub",             "Tool")));
            phases.add(phase("Frontend", "6–8 weeks",
                    item("React.js",                 "Framework"),
                    item("React Router & Hooks",     "Course"),
                    item("Build 2 React Projects",   "Project")));
            phases.add(phase("Backend", "6–8 weeks",
                    item("Java & Spring Boot",       "Framework"),
                    item("REST API Design",          "Course"),
                    item("MySQL & JPA",              "Database")));
            phases.add(phase("Integration & Deployment", "4 weeks",
                    item("Docker Basics",            "Tool"),
                    item("Full Stack Project",       "Project"),
                    item("Deploy on Render/Railway", "Deployment")));
        } else if (role.contains("data scientist") || role.contains("ml")) {
            phases.add(phase("Python & Statistics", "4–6 weeks",
                    item("Python for Data Science",  "Course"),
                    item("Statistics & Probability", "Course"),
                    item("Numpy & Pandas",           "Library")));
            phases.add(phase("Machine Learning", "6–8 weeks",
                    item("Scikit-learn Basics",      "Library"),
                    item("Supervised Learning",      "Course"),
                    item("EDA Project",              "Project")));
            phases.add(phase("Deep Learning", "6–8 weeks",
                    item("TensorFlow / PyTorch",     "Framework"),
                    item("Neural Networks",          "Course"),
                    item("DL Project",               "Project")));
            phases.add(phase("Deployment", "3–4 weeks",
                    item("Flask/FastAPI for ML",     "Tool"),
                    item("MLflow Basics",            "Tool"),
                    item("Capstone Project",         "Project")));
        } else if (role.contains("devops") || role.contains("cloud")) {
            phases.add(phase("Linux & Scripting", "3–4 weeks",
                    item("Linux Command Line",       "Course"),
                    item("Bash Scripting",           "Course"),
                    item("Networking Basics",        "Course")));
            phases.add(phase("Containers & CI/CD", "5–6 weeks",
                    item("Docker",                   "Tool"),
                    item("Kubernetes Fundamentals",  "Tool"),
                    item("GitHub Actions / Jenkins", "CI/CD")));
            phases.add(phase("Cloud & IaC", "6–8 weeks",
                    item("AWS Core Services",        "Cloud"),
                    item("Terraform",                "IaC"),
                    item("Deploy Full Pipeline",     "Project")));
        } else if (role.contains("backend")) {
            phases.add(phase("Java Fundamentals", "4–5 weeks",
                    item("Java OOP",                 "Course"),
                    item("Collections & Streams",    "Course"),
                    item("Maven & Git",              "Tool")));
            phases.add(phase("Spring Boot", "5–6 weeks",
                    item("Spring Boot REST API",     "Framework"),
                    item("Spring Security & JWT",    "Course"),
                    item("JPA & MySQL",              "Database")));
            phases.add(phase("Advanced Backend", "4–5 weeks",
                    item("Microservices Architecture","Course"),
                    item("Docker & Docker Compose",  "Tool"),
                    item("Build REST API Project",   "Project")));
        } else {
            // Generic software engineer path
            phases.add(phase("Programming Foundation", "4–5 weeks",
                    item("Data Structures & Algorithms", "Course"),
                    item("Choose: Java or Python",   "Course"),
                    item("Git & Problem Solving",    "Tool")));
            phases.add(phase("Core Development", "6–7 weeks",
                    item("OOP & Design Patterns",    "Course"),
                    item("Database & SQL",           "Course"),
                    item("REST API Basics",          "Course")));
            phases.add(phase("Projects & Portfolio", "4–5 weeks",
                    item("Build 2 Projects",         "Project"),
                    item("GitHub Portfolio",         "Portfolio"),
                    item("System Design Basics",     "Course")));
        }

        return phases;
    }

    private Map<String, Object> phase(String title, String duration, Map<String, String>... items) {
        Map<String, Object> p = new HashMap<>();
        p.put("title",    title);
        p.put("duration", duration);
        p.put("items",    Arrays.asList(items));
        return p;
    }

    private Map<String, String> item(String name, String type) {
        Map<String, String> m = new HashMap<>();
        m.put("name", name);
        m.put("type", type);
        return m;
    }

    private String estimateDuration(int phaseCount) {
        int weeks = phaseCount * 5;
        return weeks + "–" + (weeks + 8) + " weeks";
    }

    // ── Chat / AI Advisor ─────────────────────────────────────────────────────
    public Map<String, Object> chat(User user, String message) {
        String msg = message.toLowerCase();
        String reply;

        // Pull user context
        List<String> skills = skillRepository.findByUserId(user.getId())
                .stream().map(s -> s.getName()).collect(Collectors.toList());
        List<String> goals = careerGoalRepository.findByUserId(user.getId())
                .stream().map(g -> g.getTitle()).collect(Collectors.toList());

        String skillContext = skills.isEmpty() ? "no skills added yet" : String.join(", ", skills.subList(0, Math.min(5, skills.size())));
        String goalContext  = goals.isEmpty()  ? "no goals set yet"    : goals.get(0);

        if (msg.contains("skill") && msg.contains("learn")) {
            reply = "Based on your current skills (" + skillContext + ") and your goal (" + goalContext + "), "
                  + "I recommend focusing on: System Design, DSA, and building at least 2 end-to-end projects. "
                  + "These are the most commonly asked topics in placement interviews. "
                  + "Start with DSA (2 problems/day on LeetCode), then move to System Design once you're comfortable.";
        } else if (msg.contains("interview") || msg.contains("placement")) {
            reply = "For placement preparation, follow this 3-step plan:\n\n"
                  + "1. DSA: Solve 150+ LeetCode problems (focus: Arrays, Trees, DP, Graphs)\n"
                  + "2. Core CS: Revise OS, DBMS, CN, and OOP concepts\n"
                  + "3. Projects: Have 2 strong projects with GitHub links ready\n\n"
                  + "For HR rounds, prepare your introduction, STAR-format stories, and questions for the interviewer. "
                  + "Mock interviews weekly will boost your confidence significantly.";
        } else if (msg.contains("resume") || msg.contains("cv")) {
            reply = "A strong placement resume should have:\n\n"
                  + "• Contact info + LinkedIn + GitHub at the top\n"
                  + "• Skills section: list tech stack clearly\n"
                  + "• Projects (2–3 strong ones with tech stack + GitHub link)\n"
                  + "• Education, internships, certifications\n\n"
                  + "Keep it to 1 page, use action verbs (Built, Designed, Implemented), and quantify impact where possible. "
                  + "Use tools like Overleaf (LaTeX) or Canva for a clean format.";
        } else if (msg.contains("salary") || msg.contains("package")) {
            reply = "Current fresher salary ranges in India (2025):\n\n"
                  + "• Service companies (TCS, Infosys, Wipro): ₹3.5–6 LPA\n"
                  + "• Product startups: ₹8–18 LPA\n"
                  + "• FAANG/top product companies: ₹25–60+ LPA\n\n"
                  + "To get into the higher bracket, focus on strong DSA, system design, and 2+ good projects. "
                  + "Internship experience significantly increases your offer quality.";
        } else if (msg.contains("certif")) {
            reply = "Most valued certifications for placements and career growth:\n\n"
                  + "• Cloud: AWS Solutions Architect, Google Cloud Associate\n"
                  + "• Web Dev: Meta Frontend Certificate (Coursera)\n"
                  + "• Data: IBM Data Science Professional, TensorFlow Developer\n"
                  + "• DevOps: Docker Certified Associate, CKA (Kubernetes)\n\n"
                  + "Add these to your resume and LinkedIn. Free options: Google IT Support, freeCodeCamp.";
        } else if (msg.contains("project")) {
            reply = "Top project ideas that impress interviewers:\n\n"
                  + "1. Full Stack: Job Portal / E-Commerce / Task Manager (React + Spring Boot + MySQL)\n"
                  + "2. AI/ML: Resume Screening Tool / Sentiment Analyser / Image Classifier\n"
                  + "3. DevOps: CI/CD pipeline with Docker + GitHub Actions deployed on AWS\n\n"
                  + "Deploy every project. A live link + clean GitHub repo with a README is a huge plus. "
                  + "One well-documented project beats five half-finished ones.";
        } else if (msg.contains("learning path") || msg.contains("roadmap")) {
            reply = "Head to the Learning Path page to get a personalised AI-generated roadmap for your target role! "
                  + "It breaks your journey into phases with specific skills, resources, and timelines. "
                  + "Based on your current skills (" + skillContext + "), I suggest targeting a " + goalContext + " role. "
                  + "Go to the Skill Gap Analyser first to see exactly what you're missing.";
        } else {
            reply = "Great question! Based on your profile (skills: " + skillContext + ", goal: " + goalContext + "), "
                  + "here's my advice: \n\n"
                  + "Focus on building strong fundamentals first — DSA, system design, and at least 2 real projects. "
                  + "Use the Skill Gap Analyser to find exactly what you're missing for your target role, "
                  + "and the Learning Path Generator for a step-by-step roadmap. "
                  + "Feel free to ask me anything specific — interview prep, projects, certifications, salary negotiation, or career switching!";
        }

        Map<String, Object> response = new HashMap<>();
        response.put("reply", reply);
        return response;
    }

    // ── Career Insights ───────────────────────────────────────────────────────
    public String getInsights(User user) {
        List<String> skills = skillRepository.findByUserId(user.getId())
                .stream().map(s -> s.getName()).collect(Collectors.toList());

        if (skills.isEmpty()) {
            return "Add your skills to get personalised market insights! "
                 + "The current top demand in 2025 is for Full Stack Developers, Data Engineers, and DevOps Engineers. "
                 + "AI/ML skills like LLM integration and MLOps are growing at 100%+ YoY. "
                 + "Cloud skills (AWS, GCP) continue to command premium salaries.";
        }

        String yourSkills = String.join(", ", skills.subList(0, Math.min(4, skills.size())));
        return "Based on your skills (" + yourSkills + "), you're well-positioned for the current job market. "
             + "In 2025, companies are actively hiring for roles that combine software engineering with AI integration. "
             + "Your strongest market advantage: if you add TypeScript and System Design to your existing stack, "
             + "you could target senior roles at product companies offering ₹15–25 LPA. "
             + "The top 3 in-demand additions right now are: Docker/Kubernetes, LLM API integration, and Cloud certifications. "
             + "Use the Skill Gap Analyser regularly to stay ahead of market requirements.";
    }
}
