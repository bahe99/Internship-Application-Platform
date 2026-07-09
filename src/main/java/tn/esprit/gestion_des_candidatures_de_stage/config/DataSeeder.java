package tn.esprit.gestion_des_candidatures_de_stage.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Role;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        createUserIfNotExists("kamel.rh@bna.tn",         "Trabelsi", "Kamel",   Role.RH);
        createUserIfNotExists("ali.service@bna.tn",      "Bouazizi", "Ali",     Role.RESPONSABLE_SERVICE);
        createUserIfNotExists("mohamed.encadrant@bna.tn","Gharbi",   "Mohamed", Role.ENCADRANT);
        log.info("✅ Données de test initialisées");
    }

    private void createUserIfNotExists(String email, String nom, String prenom, Role role) {
        if (!userRepository.existsByEmail(email)) {
            User user = User.builder()
                    .email(email)
                    .nom(nom)
                    .prenom(prenom)
                    .password(passwordEncoder.encode("123456"))
                    .role(role)
                    .enabled(true)
                    .build();
            userRepository.save(user);
            log.info("Créé : {} ({})", email, role);
        }
    }
}
