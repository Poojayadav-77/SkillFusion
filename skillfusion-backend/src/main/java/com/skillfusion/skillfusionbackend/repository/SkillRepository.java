package com.skillfusion.skillfusionbackend.repository;

import com.skillfusion.skillfusionbackend.model.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SkillRepository extends JpaRepository<Skill, Long> {
    List<Skill> findByUserId(Long userId);
    void deleteByIdAndUserId(Long id, Long userId);
}
