package com.skillfusion.skillfusionbackend.service;

import com.skillfusion.skillfusionbackend.model.Certification;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.repository.CertificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CertificationService {

    private final CertificationRepository certificationRepository;

    public List<Certification> getAll(User user) {
        return certificationRepository.findByUserId(user.getId());
    }

    public Certification add(User user, Certification cert) {
        cert.setUser(user);
        return certificationRepository.save(cert);
    }

    public Certification update(User user, Long id, Certification updated) {
        Certification cert = certificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Certification not found."));
        if (!cert.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        if (updated.getName()           != null) cert.setName(updated.getName());
        if (updated.getProvider()       != null) cert.setProvider(updated.getProvider());
        if (updated.getStatus()         != null) cert.setStatus(updated.getStatus());
        if (updated.getCompletionDate() != null) cert.setCompletionDate(updated.getCompletionDate());
        if (updated.getCredentialUrl()  != null) cert.setCredentialUrl(updated.getCredentialUrl());
        return certificationRepository.save(cert);
    }

    public void delete(User user, Long id) {
        Certification cert = certificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Certification not found."));
        if (!cert.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized.");
        }
        certificationRepository.delete(cert);
    }
}
