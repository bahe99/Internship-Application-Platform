package tn.esprit.gestion_des_candidatures_de_stage.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.gestion_des_candidatures_de_stage.dto.AuthResponse;
import tn.esprit.gestion_des_candidatures_de_stage.dto.LoginRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.RegisterRequest;
import tn.esprit.gestion_des_candidatures_de_stage.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
