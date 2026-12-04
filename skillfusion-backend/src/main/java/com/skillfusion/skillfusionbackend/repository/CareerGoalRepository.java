package com.skillfusion.skillfusionbackend.repository;

import com.skillfusion.skillfusionbackend.model.CareerGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CareerGoalRepository extends JpaRepository<CareerGoal, Long> {
    List<CareerGoal> findByUserId(Long userId);
}
