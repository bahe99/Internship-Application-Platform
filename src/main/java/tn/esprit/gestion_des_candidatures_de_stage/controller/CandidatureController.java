package tn.esprit.gestion_des_candidatures_de_stage.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureDto;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureRequest;
import tn.esprit.gestion_des_candidatures_de_stage.service.CandidatureService;

@RestController
@RequestMapping("/api/candidatures")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CandidatureController {

    private final CandidatureService candidatureService;

    @PostMapping(consumes = "multipart/form-data")
    @PreAuthorize("hasRole('CANDIDAT')")
    public ResponseEntity<CandidatureDto> submit(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @ModelAttribute CandidatureRequest request,
            @RequestParam("cv") MultipartFile cv,
            @RequestParam(value = "lettreMotivation", required = false) MultipartFile lettreMotivation) {
        CandidatureDto dto = candidatureService.submit(userDetails.getUsername(), request, cv, lettreMotivation);
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('CANDIDAT')")
    public ResponseEntity<CandidatureDto> getMyCandidature(@AuthenticationPrincipal UserDetails userDetails) {
        return candidatureService.getMyCandidature(userDetails.getUsername())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
