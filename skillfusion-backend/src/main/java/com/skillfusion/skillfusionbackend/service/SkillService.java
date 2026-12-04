package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.Skill;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService {

    private final SkillRepository skillRepository;

    public List<Skill> getAllSkills(User user) {
        return skillRepository.findByUserId(user.getId());
    }

    public Skill addSkill(User user, Skill skill) {
        skill.setUser(user);
        return skillRepository.save(skill);
    }

    public Skill updateSkill(User user, Long id, Skill updated) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found."));
        if (!skill.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        skill.setName(updated.getName());
        skill.setCategory(updated.getCategory());
        skill.setLevel(updated.getLevel());
        skill.setProficiency(updated.getProficiency());
        return skillRepository.save(skill);
    }

    @Transactional
    public void deleteSkill(User user, Long id) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found."));
        if (!skill.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        skillRepository.delete(skill);
    }
}
