package tn.esprit.gestion_des_candidatures_de_stage.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class NotificationDto {
    private Long id;
    private String message;
    private LocalDateTime dateCreation;
    private boolean lu;
}
