package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.model.Skill;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    @GetMapping
    public ResponseEntity<List<Skill>> getAll(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(skillService.getAllSkills(user));
    }

    @PostMapping
    public ResponseEntity<Skill> add(
            @AuthenticationPrincipal User user,
            @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.addSkill(user, skill));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Skill> update(
            @AuthenticationPrincipal User user,
            @PathVariable Long id,
            @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.updateSkill(user, id, skill));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal User user,
            @PathVariable Long id) {
        skillService.deleteSkill(user, id);
        return ResponseEntity.noContent().build();
    }
}
