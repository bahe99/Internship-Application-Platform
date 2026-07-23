package tn.esprit.gestion_des_candidatures_de_stage.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Candidature;

import java.util.List;
import java.util.Optional;

public interface CandidatureRepository extends JpaRepository<Candidature, Long> {
    Optional<Candidature> findByCandidatId(Long candidatId);
    boolean existsByCandidatId(Long candidatId);
    boolean existsByServiceId(Long serviceId);
    List<Candidature> findAllByOrderByDateSoumissionDesc();
    List<Candidature> findAllByServiceIdOrderByDateSoumissionDesc(Long serviceId);
    List<Candidature> findAllByEncadrantIdOrderByDateSoumissionDesc(Long encadrantId);
}
