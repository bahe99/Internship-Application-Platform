package tn.esprit.gestion_des_candidatures_de_stage.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class CandidatureDto {
    private Long id;
    private String etablissement;
    private String specialite;
    private String niveauEtudes;
    private String typeStage;
    private LocalDate dateDebutSouhaitee;
    private LocalDate dateFinSouhaitee;
    private String nomFichierCv;
    private String nomFichierLettreMotivation;
    private String statut;
    private LocalDateTime dateSoumission;
}
