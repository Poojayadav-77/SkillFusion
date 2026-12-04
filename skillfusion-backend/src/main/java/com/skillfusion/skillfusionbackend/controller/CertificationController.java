package com.skillfusion.skillfusionbackend.controller;

import com.skillfusion.skillfusionbackend.model.Certification;
import com.skillfusion.skillfusionbackend.model.User;
import com.skillfusion.skillfusionbackend.service.CertificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certifications")
@RequiredArgsConstructor
public class CertificationController {

    private final CertificationService certificationService;

    @GetMapping
    public ResponseEntity<List<Certification>> getAll(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(certificationService.getAll(user));
    }

    @PostMapping
    public ResponseEntity<Certification> add(
            @AuthenticationPrincipal User user,
            @RequestBody Certification cert) {
        return ResponseEntity.ok(certificationService.add(user, cert));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Certification> update(
            @AuthenticationPrincipal User user,
            @PathVariable Long id,
            @RequestBody Certification cert) {
        return ResponseEntity.ok(certificationService.update(user, id, cert));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal User user,
            @PathVariable Long id) {
        certificationService.delete(user, id);
        return ResponseEntity.noContent().build();
    }
}
