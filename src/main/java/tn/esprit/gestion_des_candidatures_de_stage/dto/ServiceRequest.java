package tn.esprit.gestion_des_candidatures_de_stage.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ServiceRequest {

    @NotBlank(message = "Le nom du service est obligatoire")
    private String nom;

    private String description;

    private Long responsableId;
}
