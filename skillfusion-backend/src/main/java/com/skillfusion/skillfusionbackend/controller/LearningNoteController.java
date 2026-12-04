package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.model.LearningNote;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.LearningNoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning-notes")
@RequiredArgsConstructor
public class LearningNoteController {

    private final LearningNoteService learningNoteService;

    @GetMapping
    public ResponseEntity<List<LearningNote>> getAll(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(learningNoteService.getAll(user));
    }

    @PostMapping
    public ResponseEntity<LearningNote> add(
            @AuthenticationPrincipal User user,
            @RequestBody LearningNote note) {
        return ResponseEntity.ok(learningNoteService.add(user, note));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LearningNote> update(
            @AuthenticationPrincipal User user,
            @PathVariable Long id,
            @RequestBody LearningNote note) {
        return ResponseEntity.ok(learningNoteService.update(user, id, note));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal User user,
            @PathVariable Long id) {
        learningNoteService.delete(user, id);
        return ResponseEntity.noContent().build();
    }
}
