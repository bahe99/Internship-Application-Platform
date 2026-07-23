package tn.esprit.gestion_des_candidatures_de_stage.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ServiceDto {
    private Long id;
    private String nom;
    private String description;
    private Long responsableId;
    private String responsableNom;
}
