package tn.esprit.gestion_des_candidatures_de_stage.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import tn.esprit.gestion_des_candidatures_de_stage.dto.AffectationUserServiceRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CreateStaffUserRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.UpdateProfileRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.UserDto;
import tn.esprit.gestion_des_candidatures_de_stage.service.UserService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    // Consulter son propre profil
    @GetMapping("/me")
    public ResponseEntity<UserDto> getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userService.getProfile(userDetails.getUsername()));
    }

    // Modifier son profil
    @PutMapping("/me")
    public ResponseEntity<UserDto> updateMyProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateProfile(userDetails.getUsername(), request));
    }

    // Changer son mot de passe
    @PutMapping("/me/password")
    public ResponseEntity<Void> changePassword(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> body) {
        userService.changePassword(
                userDetails.getUsername(),
                body.get("oldPassword"),
                body.get("newPassword")
        );
        return ResponseEntity.noContent().build();
    }

    // RH uniquement - liste tous les utilisateurs
    @GetMapping
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // RH uniquement - activer/désactiver un compte
    @PutMapping("/{id}/toggle-status")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<Void> toggleUserStatus(@PathVariable Long id) {
        userService.toggleUserStatus(id);
        return ResponseEntity.noContent().build();
    }

    // RH uniquement - créer un compte staff (RH / Encadrant / Responsable Service)
    @PostMapping("/staff")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<UserDto> createStaffUser(@Valid @RequestBody CreateStaffUserRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.createStaffUser(request));
    }

    // RH uniquement - rattacher un encadrant à un service
    @PutMapping("/{id}/service")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<UserDto> assignService(@PathVariable Long id, @Valid @RequestBody AffectationUserServiceRequest request) {
        return ResponseEntity.ok(userService.assignService(id, request.getServiceId()));
    }

    // Responsable de service - liste des encadrants de son service
    @GetMapping("/encadrants")
    @PreAuthorize("hasRole('RESPONSABLE_SERVICE')")
    public ResponseEntity<List<UserDto>> getEncadrants(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userService.getEncadrantsForResponsable(userDetails.getUsername()));
    }
}
