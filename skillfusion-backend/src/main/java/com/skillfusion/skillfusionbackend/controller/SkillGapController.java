package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.dto.SkillGapRequest;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.SkillGapService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/skill-gap")
@RequiredArgsConstructor
public class SkillGapController {

    private final SkillGapService skillGapService;

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyze(
            @AuthenticationPrincipal User user,
            @RequestBody SkillGapRequest request) {
        return ResponseEntity.ok(skillGapService.analyzeGap(user, request));
    }
}
