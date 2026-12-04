package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.model.CareerGoal;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.CareerGoalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/career-goals")
@RequiredArgsConstructor
public class CareerGoalController {

    private final CareerGoalService careerGoalService;

    @GetMapping
    public ResponseEntity<List<CareerGoal>> getAll(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(careerGoalService.getAll(user));
    }

    @PostMapping
    public ResponseEntity<CareerGoal> add(
            @AuthenticationPrincipal User user,
            @RequestBody CareerGoal goal) {
        return ResponseEntity.ok(careerGoalService.add(user, goal));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CareerGoal> update(
            @AuthenticationPrincipal User user,
            @PathVariable Long id,
            @RequestBody CareerGoal goal) {
        return ResponseEntity.ok(careerGoalService.update(user, id, goal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal User user,
            @PathVariable Long id) {
        careerGoalService.delete(user, id);
        return ResponseEntity.noContent().build();
    }
}
