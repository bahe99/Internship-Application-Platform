package tn.esprit.gestion_des_candidatures_de_stage.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AffectationEncadrantRequest {

    @NotNull(message = "L'encadrant est obligatoire")
    private Long encadrantId;
}
