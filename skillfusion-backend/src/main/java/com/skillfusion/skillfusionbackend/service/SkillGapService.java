package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.dto.SkillGapRequest;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SkillGapService {

    private final SkillRepository skillRepository;

    // Role → required skills mapping
    private static final Map<String, List<String>> ROLE_SKILLS = new HashMap<>() {{
        put("full stack developer",     List.of("React", "Node.js", "JavaScript", "HTML", "CSS", "REST API", "SQL", "Git", "Spring Boot", "Docker"));
        put("backend developer",        List.of("Java", "Spring Boot", "REST API", "SQL", "MySQL", "Docker", "Git", "Microservices", "JPA", "Security"));
        put("frontend developer",       List.of("React", "JavaScript", "HTML", "CSS", "TypeScript", "Redux", "Git", "Responsive Design", "REST API", "Testing"));
        put("data scientist",           List.of("Python", "Machine Learning", "Pandas", "NumPy", "SQL", "Statistics", "TensorFlow", "Data Visualization", "Jupyter", "Scikit-learn"));
        put("data engineer",            List.of("Python", "SQL", "Apache Spark", "Kafka", "Airflow", "AWS", "ETL", "Data Warehousing", "Docker", "Hadoop"));
        put("devops engineer",          List.of("Docker", "Kubernetes", "Jenkins", "AWS", "Linux", "Terraform", "Git", "CI/CD", "Ansible", "Monitoring"));
        put("cloud architect",          List.of("AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "Networking", "Security", "Microservices", "Cost Optimization"));
        put("ml engineer",              List.of("Python", "TensorFlow", "PyTorch", "Machine Learning", "Docker", "MLOps", "SQL", "REST API", "Statistics", "Cloud"));
        put("android developer",        List.of("Kotlin", "Java", "Android SDK", "REST API", "Firebase", "Git", "MVVM", "Jetpack Compose", "SQL", "Testing"));
        put("react native developer",   List.of("React Native", "JavaScript", "TypeScript", "REST API", "Redux", "Firebase", "Git", "Native Modules", "Testing", "UI/UX"));
        put("software engineer",        List.of("Data Structures", "Algorithms", "Java", "Python", "SQL", "Git", "OOP", "System Design", "REST API", "Testing"));
        put("system design",            List.of("Microservices", "Load Balancing", "Caching", "Database Design", "Message Queues", "API Gateway", "Scalability", "Docker", "Cloud", "Monitoring"));
    }};

    public Map<String, Object> analyzeGap(User user, SkillGapRequest request) {
        String role = request.getTargetRole().toLowerCase().trim();

        // Find best matching role
        String matchedRole = ROLE_SKILLS.keySet().stream()
                .filter(r -> role.contains(r) || r.contains(role.split(" ")[0]))
                .findFirst()
                .orElse("software engineer");

        List<String> requiredSkills = ROLE_SKILLS.getOrDefault(matchedRole, ROLE_SKILLS.get("software engineer"));

        // Get user's current skills from DB + request
        List<String> userSkills = skillRepository.findByUserId(user.getId())
                .stream().map(s -> s.getName().toLowerCase()).collect(Collectors.toList());

        // Merge with request skills
        if (request.getCurrentSkills() != null) {
            request.getCurrentSkills().stream()
                    .map(String::toLowerCase)
                    .forEach(userSkills::add);
        }

        // Calculate matched and missing
        List<Map<String, String>> matched = new ArrayList<>();
        List<Map<String, String>> missing = new ArrayList<>();

        for (String req : requiredSkills) {
            String reqLower = req.toLowerCase();
            boolean has = userSkills.stream().anyMatch(u ->
                    u.contains(reqLower) || reqLower.contains(u.replace(".","").replace(" ","")));

            Map<String, String> item = new HashMap<>();
            item.put("name", req);
            if (has) {
                matched.add(item);
            } else {
                item.put("priority", missing.size() < 3 ? "High" : missing.size() < 6 ? "Medium" : "Low");
                missing.add(item);
            }
        }

        int matchPct = (int) Math.round((matched.size() * 100.0) / requiredSkills.size());

        String recommendation = buildRecommendation(request.getTargetRole(), missing, matchPct);

        Map<String, Object> result = new HashMap<>();
        result.put("targetRole",       request.getTargetRole());
        result.put("matchedSkills",    matched);
        result.put("missingSkills",    missing);
        result.put("matchPercentage",  matchPct);
        result.put("recommendations",  recommendation);
        return result;
    }

    private String buildRecommendation(String role, List<Map<String, String>> missing, int matchPct) {
        if (missing.isEmpty()) {
            return "Excellent! You already have all the key skills for " + role +
                   ". Focus on building real-world projects, contributing to open source, and preparing for system design interviews.";
        }
        String topSkills = missing.stream().limit(3).map(m -> m.get("name")).collect(Collectors.joining(", "));
        String advice = matchPct >= 70
                ? "You're close! Focus on " + topSkills + " to become fully ready for the " + role + " role. Build 1–2 projects using these skills."
                : "Start with " + topSkills + " as your priority skills for " + role +
                  ". Follow a structured learning path: pick one resource per skill, build a project, then move on.";
        return advice + " Track your progress weekly and revisit this analysis monthly to see your improvement.";
    }
}
