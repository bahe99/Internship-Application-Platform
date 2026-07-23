package tn.esprit.gestion_des_candidatures_de_stage.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserDto {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String role;
    private boolean enabled;
    private Long serviceId;
    private String serviceNom;
}
