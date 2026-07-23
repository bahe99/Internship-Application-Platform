package tn.esprit.gestion_des_candidatures_de_stage.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AffectationUserServiceRequest {

    @NotNull(message = "Le service est obligatoire")
    private Long serviceId;
}
