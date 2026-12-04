package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.CareerGoal;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.CareerGoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CareerGoalService {

    private final CareerGoalRepository careerGoalRepository;

    public List<CareerGoal> getAll(User user) {
        return careerGoalRepository.findByUserId(user.getId());
    }

    public CareerGoal add(User user, CareerGoal goal) {
        goal.setUser(user);
        return careerGoalRepository.save(goal);
    }

    public CareerGoal update(User user, Long id, CareerGoal updated) {
        CareerGoal goal = careerGoalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found."));
        if (!goal.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        if (updated.getTitle()       != null) goal.setTitle(updated.getTitle());
        if (updated.getDescription() != null) goal.setDescription(updated.getDescription());
        if (updated.getTargetDate()  != null) goal.setTargetDate(updated.getTargetDate());
        if (updated.getProgress()    != null) goal.setProgress(updated.getProgress());
        return careerGoalRepository.save(goal);
    }

    public void delete(User user, Long id) {
        CareerGoal goal = careerGoalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found."));
        if (!goal.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        careerGoalRepository.delete(goal);
    }
}
