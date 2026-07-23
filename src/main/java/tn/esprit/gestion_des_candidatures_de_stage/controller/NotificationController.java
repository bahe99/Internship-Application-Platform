package tn.esprit.gestion_des_candidatures_de_stage.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import tn.esprit.gestion_des_candidatures_de_stage.dto.NotificationDto;
import tn.esprit.gestion_des_candidatures_de_stage.service.NotificationService;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/me")
    @PreAuthorize("hasRole('CANDIDAT')")
    public ResponseEntity<List<NotificationDto>> getMine(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(notificationService.getMine(userDetails.getUsername()));
    }

    @PutMapping("/me/lu-tout")
    @PreAuthorize("hasRole('CANDIDAT')")
    public ResponseEntity<Void> marquerToutCommeLu(@AuthenticationPrincipal UserDetails userDetails) {
        notificationService.marquerToutCommeLu(userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }
}
