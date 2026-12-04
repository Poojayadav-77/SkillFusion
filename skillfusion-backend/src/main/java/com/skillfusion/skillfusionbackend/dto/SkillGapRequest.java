package com.skillfusion.skillfusionbackend.dto;

import lombok.Data;
import java.util.List;

@Data
public class SkillGapRequest {
    private String targetRole;
    private List<String> currentSkills;
}
