package tn.esprit.gestion_des_candidatures_de_stage.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.gestion_des_candidatures_de_stage.dto.AffectationEncadrantRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.AffectationServiceRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureDecisionRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureDto;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureRequest;
import tn.esprit.gestion_des_candidatures_de_stage.service.CandidatureService;

import java.util.List;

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

    @GetMapping
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<List<CandidatureDto>> getAll() {
        return ResponseEntity.ok(candidatureService.getAll());
    }

    @GetMapping("/mon-service")
    @PreAuthorize("hasRole('RESPONSABLE_SERVICE')")
    public ResponseEntity<List<CandidatureDto>> getAllForResponsable(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.getAllForResponsable(userDetails.getUsername()));
    }

    @GetMapping("/mes-stagiaires")
    @PreAuthorize("hasRole('ENCADRANT')")
    public ResponseEntity<List<CandidatureDto>> getAllForEncadrant(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.getAllForEncadrant(userDetails.getUsername()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('RH','RESPONSABLE_SERVICE','ENCADRANT')")
    public ResponseEntity<CandidatureDto> getById(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.getById(id, userDetails.getUsername()));
    }

    @PutMapping("/{id}/valider")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<CandidatureDto> valider(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.valider(id, userDetails.getUsername()));
    }

    @PutMapping("/{id}/refuser")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<CandidatureDto> refuser(
            @PathVariable Long id,
            @RequestBody CandidatureDecisionRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.refuser(id, request.getMotif(), userDetails.getUsername()));
    }

    @PutMapping("/{id}/annuler")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<CandidatureDto> annuler(
            @PathVariable Long id,
            @RequestBody CandidatureDecisionRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.annuler(id, request.getMotif(), userDetails.getUsername()));
    }

    @PutMapping("/{id}/affecter-service")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<CandidatureDto> affecterService(
            @PathVariable Long id,
            @Valid @RequestBody AffectationServiceRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.affecterService(id, request.getServiceId(), userDetails.getUsername()));
    }

    @PutMapping("/{id}/affecter-encadrant")
    @PreAuthorize("hasRole('RESPONSABLE_SERVICE')")
    public ResponseEntity<CandidatureDto> affecterEncadrant(
            @PathVariable Long id,
            @Valid @RequestBody AffectationEncadrantRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.affecterEncadrant(id, request.getEncadrantId(), userDetails.getUsername()));
    }

    @PutMapping("/{id}/annuler-affectation-service")
    @PreAuthorize("hasRole('RH')")
    public ResponseEntity<CandidatureDto> annulerAffectationService(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.annulerAffectationService(id, userDetails.getUsername()));
    }

    @PutMapping("/{id}/annuler-affectation-encadrant")
    @PreAuthorize("hasRole('RESPONSABLE_SERVICE')")
    public ResponseEntity<CandidatureDto> annulerAffectationEncadrant(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(candidatureService.annulerAffectationEncadrant(id, userDetails.getUsername()));
    }

    @GetMapping("/{id}/cv")
    public ResponseEntity<Resource> downloadCv(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        Resource resource = candidatureService.loadCv(id, userDetails.getUsername());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }

    @GetMapping("/{id}/lettre-motivation")
    public ResponseEntity<Resource> downloadLettreMotivation(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        Resource resource = candidatureService.loadLettreMotivation(id, userDetails.getUsername());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }
}
