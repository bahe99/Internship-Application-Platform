package tn.esprit.gestion_des_candidatures_de_stage.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Notification;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findTop20ByCandidatIdOrderByDateCreationDesc(Long candidatId);
    List<Notification> findByCandidatIdAndLuFalse(Long candidatId);
}
