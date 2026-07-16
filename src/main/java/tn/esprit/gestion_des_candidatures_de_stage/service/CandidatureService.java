package tn.esprit.gestion_des_candidatures_de_stage.service;

import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureDto;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CandidatureRequest;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Candidature;
import tn.esprit.gestion_des_candidatures_de_stage.entity.NiveauEtudes;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Role;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Specialite;
import tn.esprit.gestion_des_candidatures_de_stage.entity.StatutCandidature;
import tn.esprit.gestion_des_candidatures_de_stage.entity.TypeStage;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.CandidatureRepository;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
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

    public List<CandidatureDto> getAll() {
        return candidatureRepository.findAllByOrderByDateSoumissionDesc().stream()
                .map(this::toDto)
                .toList();
    }

    public CandidatureDto getById(Long id) {
        return toDto(findByIdOrThrow(id));
    }

    public CandidatureDto valider(Long id, String rhEmail) {
        Candidature candidature = findByIdOrThrow(id);
        ensureTraitable(candidature);
        User rh = userRepository.findByEmail(rhEmail)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        candidature.setStatut(StatutCandidature.ACCEPTEE);
        candidature.setMotif(null);
        candidature.setDateTraitement(LocalDateTime.now());
        candidature.setTraitePar(rh);
        candidatureRepository.save(candidature);
        return toDto(candidature);
    }

    public CandidatureDto refuser(Long id, String motif, String rhEmail) {
        if (motif == null || motif.isBlank()) {
            throw new RuntimeException("Le motif de refus est obligatoire");
        }
        Candidature candidature = findByIdOrThrow(id);
        ensureTraitable(candidature);
        User rh = userRepository.findByEmail(rhEmail)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        candidature.setStatut(StatutCandidature.REFUSEE);
        candidature.setMotif(motif);
        candidature.setDateTraitement(LocalDateTime.now());
        candidature.setTraitePar(rh);
        candidatureRepository.save(candidature);
        return toDto(candidature);
    }

    public CandidatureDto annuler(Long id, String motif, String rhEmail) {
        Candidature candidature = findByIdOrThrow(id);
        ensureTraitable(candidature);
        User rh = userRepository.findByEmail(rhEmail)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        candidature.setStatut(StatutCandidature.ANNULEE);
        candidature.setMotif(motif);
        candidature.setDateTraitement(LocalDateTime.now());
        candidature.setTraitePar(rh);
        candidatureRepository.save(candidature);
        return toDto(candidature);
    }

    public Resource loadCv(Long id, String requesterEmail) {
        Candidature candidature = findByIdOrThrow(id);
        ensureAccessAllowed(candidature, requesterEmail);
        return fileStorageService.loadAsResource(candidature.getCheminCv());
    }

    public Resource loadLettreMotivation(Long id, String requesterEmail) {
        Candidature candidature = findByIdOrThrow(id);
        ensureAccessAllowed(candidature, requesterEmail);
        if (candidature.getCheminLettreMotivation() == null) {
            throw new RuntimeException("Aucune lettre de motivation pour cette candidature");
        }
        return fileStorageService.loadAsResource(candidature.getCheminLettreMotivation());
    }

    private Candidature findByIdOrThrow(Long id) {
        return candidatureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Candidature non trouvée"));
    }

    private void ensureTraitable(Candidature candidature) {
        StatutCandidature statut = candidature.getStatut();
        if (statut != StatutCandidature.EN_ATTENTE && statut != StatutCandidature.EN_COURS_TRAITEMENT) {
            throw new RuntimeException("Cette candidature a déjà fait l'objet d'une décision définitive");
        }
    }

    private void ensureAccessAllowed(Candidature candidature, String requesterEmail) {
        User requester = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        boolean isOwner = candidature.getCandidat().getId().equals(requester.getId());
        if (requester.getRole() != Role.RH && !isOwner) {
            throw new RuntimeException("Accès refusé");
        }
    }

    private CandidatureDto toDto(Candidature candidature) {
        return CandidatureDto.builder()
                .id(candidature.getId())
                .candidatNom(candidature.getCandidat().getNom())
                .candidatPrenom(candidature.getCandidat().getPrenom())
                .candidatEmail(candidature.getCandidat().getEmail())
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
                .motif(candidature.getMotif())
                .dateTraitement(candidature.getDateTraitement())
                .traitePar(candidature.getTraitePar() != null
                        ? candidature.getTraitePar().getPrenom() + " " + candidature.getTraitePar().getNom()
                        : null)
                .build();
    }
}
