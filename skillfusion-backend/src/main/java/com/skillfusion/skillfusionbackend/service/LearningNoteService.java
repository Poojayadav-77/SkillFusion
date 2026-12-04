package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.LearningNote;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.LearningNoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LearningNoteService {

    private final LearningNoteRepository learningNoteRepository;

    public List<LearningNote> getAll(User user) {
        return learningNoteRepository.findByUserId(user.getId());
    }

    public LearningNote add(User user, LearningNote note) {
        note.setUser(user);
        return learningNoteRepository.save(note);
    }

    public LearningNote update(User user, Long id, LearningNote updated) {
        LearningNote note = learningNoteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found."));
        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        if (updated.getTitle()   != null) note.setTitle(updated.getTitle());
        if (updated.getContent() != null) note.setContent(updated.getContent());
        if (updated.getTopic()   != null) note.setTopic(updated.getTopic());
        return learningNoteRepository.save(note);
    }

    public void delete(User user, Long id) {
        LearningNote note = learningNoteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found."));
        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        learningNoteRepository.delete(note);
    }
}
