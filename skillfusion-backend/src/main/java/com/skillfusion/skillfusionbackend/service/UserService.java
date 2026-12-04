package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User getProfile(User currentUser) {
        return userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new RuntimeException("User not found."));
    }

    public User updateProfile(User currentUser, User updatedData) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new RuntimeException("User not found."));

        if (updatedData.getName()        != null) user.setName(updatedData.getName());
        if (updatedData.getBio()         != null) user.setBio(updatedData.getBio());
        if (updatedData.getLinkedinUrl() != null) user.setLinkedinUrl(updatedData.getLinkedinUrl());
        if (updatedData.getGithubUrl()   != null) user.setGithubUrl(updatedData.getGithubUrl());

        return userRepository.save(user);
    }
}
