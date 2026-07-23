package tn.esprit.gestion_des_candidatures_de_stage.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Service;

import java.util.List;
import java.util.Optional;

public interface ServiceRepository extends JpaRepository<Service, Long> {
    boolean existsByNomIgnoreCase(String nom);
    List<Service> findAllByOrderByNomAsc();
    Optional<Service> findByResponsableId(Long responsableId);
}
