package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @PostMapping("/learning-path")
    public ResponseEntity<Map<String, Object>> learningPath(
            @RequestBody Map<String, String> body) {
        String targetRole = body.getOrDefault("targetRole", "Software Engineer");
        return ResponseEntity.ok(recommendationService.generateLearningPath(targetRole));
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, Object>> chat(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, String> body) {
        String message = body.getOrDefault("message", "");
        return ResponseEntity.ok(recommendationService.chat(user, message));
    }

    @GetMapping("/insights")
    public ResponseEntity<String> insights(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(recommendationService.getInsights(user));
    }
}
