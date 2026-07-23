package tn.esprit.gestion_des_candidatures_de_stage.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Role;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findByServiceIdAndRole(Long serviceId, Role role);
}
