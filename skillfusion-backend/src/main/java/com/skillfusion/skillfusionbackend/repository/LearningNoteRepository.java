package com.skillfusion.skillfusionbackend.repository;

import com.skillfusion.skillfusionbackend.model.LearningNote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LearningNoteRepository extends JpaRepository<LearningNote, Long> {
    List<LearningNote> findByUserId(Long userId);
}
