package tn.esprit.gestion_des_candidatures_de_stage.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureDto;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureRequest;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Candidature;
import tn.esprit.gestion_des_candidatures_de_stage.entity.NiveauEtudes;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Specialite;
import tn.esprit.gestion_des_candidatures_de_stage.entity.StatutCandidature;
import tn.esprit.gestion_des_candidatures_de_stage.entity.TypeStage;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.CandidatureRepository;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CandidatureService {

    private final CandidatureRepository candidatureRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public CandidatureDto submit(String email, CandidatureRequest request, MultipartFile cv, MultipartFile lettreMotivation) {
        User candidat = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        if (candidatureRepository.existsByCandidatId(candidat.getId())) {
            throw new RuntimeException("Vous avez déjà déposé une candidature");
        }

        if (!request.getDateFinSouhaitee().isAfter(request.getDateDebutSouhaitee())) {
            throw new RuntimeException("La date de fin doit être postérieure à la date de début");
        }

        TypeStage typeStage;
        try {
            typeStage = TypeStage.valueOf(request.getTypeStage());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Type de stage invalide");
        }

        NiveauEtudes niveauEtudes;
        try {
            niveauEtudes = NiveauEtudes.valueOf(request.getNiveauEtudes());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Niveau d'études invalide");
        }

        Specialite specialite;
        try {
            specialite = Specialite.valueOf(request.getSpecialite());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Spécialité invalide");
        }

        String cheminCv = fileStorageService.store(cv, "cv");
        String cheminLettreMotivation = null;
        String nomOriginalLettreMotivation = null;
        if (lettreMotivation != null && !lettreMotivation.isEmpty()) {
            cheminLettreMotivation = fileStorageService.store(lettreMotivation, "lettres");
            nomOriginalLettreMotivation = lettreMotivation.getOriginalFilename();
        }

        Candidature candidature = Candidature.builder()
                .candidat(candidat)
                .etablissement(request.getEtablissement())
                .specialite(specialite)
                .niveauEtudes(niveauEtudes)
                .typeStage(typeStage)
                .dateDebutSouhaitee(request.getDateDebutSouhaitee())
                .dateFinSouhaitee(request.getDateFinSouhaitee())
                .cheminCv(cheminCv)
                .nomOriginalCv(cv.getOriginalFilename())
                .cheminLettreMotivation(cheminLettreMotivation)
                .nomOriginalLettreMotivation(nomOriginalLettreMotivation)
                .statut(StatutCandidature.EN_ATTENTE)
                .dateSoumission(LocalDateTime.now())
                .build();

        candidatureRepository.save(candidature);
        return toDto(candidature);
    }

    public Optional<CandidatureDto> getMyCandidature(String email) {
        User candidat = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return candidatureRepository.findByCandidatId(candidat.getId()).map(this::toDto);
    }

    private CandidatureDto toDto(Candidature candidature) {
        return CandidatureDto.builder()
                .id(candidature.getId())
                .etablissement(candidature.getEtablissement())
                .specialite(candidature.getSpecialite().name())
                .niveauEtudes(candidature.getNiveauEtudes().name())
                .typeStage(candidature.getTypeStage().name())
                .dateDebutSouhaitee(candidature.getDateDebutSouhaitee())
                .dateFinSouhaitee(candidature.getDateFinSouhaitee())
                .nomFichierCv(candidature.getNomOriginalCv())
                .nomFichierLettreMotivation(candidature.getNomOriginalLettreMotivation())
                .statut(candidature.getStatut().name())
                .dateSoumission(candidature.getDateSoumission())
                .build();
    }
}
