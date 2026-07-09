package tn.esprit.gestion_des_candidatures_de_stage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

@Data
public class CandidatureRequest {

    @NotBlank(message = "L'établissement est obligatoire")
    private String etablissement;

    @NotBlank(message = "La spécialité est obligatoire")
    private String specialite;

    @NotBlank(message = "Le niveau d'études est obligatoire")
    private String niveauEtudes;

    @NotBlank(message = "Le type de stage est obligatoire")
    private String typeStage;

    @NotNull(message = "La date de début souhaitée est obligatoire")
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate dateDebutSouhaitee;

    @NotNull(message = "La date de fin souhaitée est obligatoire")
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate dateFinSouhaitee;
}
