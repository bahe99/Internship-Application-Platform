package tn.esprit.gestion_des_candidatures_de_stage.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.gestion_des_candidatures_de_stage.dto.NotificationDto;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Notification;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.NotificationRepository;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public void notifier(User candidat, String message) {
        Notification notification = Notification.builder()
                .candidat(candidat)
                .message(message)
                .dateCreation(LocalDateTime.now())
                .lu(false)
                .build();
        notificationRepository.save(notification);
    }

    public List<NotificationDto> getMine(String email) {
        User candidat = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return notificationRepository.findTop20ByCandidatIdOrderByDateCreationDesc(candidat.getId()).stream()
                .map(this::toDto)
                .toList();
    }

    public void marquerToutCommeLu(String email) {
        User candidat = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        List<Notification> nonLues = notificationRepository.findByCandidatIdAndLuFalse(candidat.getId());
        nonLues.forEach(n -> n.setLu(true));
        notificationRepository.saveAll(nonLues);
    }

    private NotificationDto toDto(Notification notification) {
        return NotificationDto.builder()
                .id(notification.getId())
                .message(notification.getMessage())
                .dateCreation(notification.getDateCreation())
                .lu(notification.isLu())
                .build();
    }
}
