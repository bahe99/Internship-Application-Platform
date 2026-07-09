package tn.esprit.gestion_des_candidatures_de_stage.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import tn.esprit.gestion_des_candidatures_de_stage.dto.CreateStaffUserRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.UpdateProfileRequest;
import tn.esprit.gestion_des_candidatures_de_stage.dto.UserDto;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Role;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

import java.text.Normalizer;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserDto getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return toDto(user);
    }

    public UserDto updateProfile(String email, UpdateProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setTelephone(request.getTelephone());
        userRepository.save(user);
        return toDto(user);
    }

    public void changePassword(String email, String oldPassword, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Ancien mot de passe incorrect");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    // Admin only - liste tous les utilisateurs
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Admin only - activer/désactiver un compte
    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
    }

    // RH uniquement - créer un compte staff (RH / Encadrant / Responsable Service)
    public UserDto createStaffUser(CreateStaffUserRequest request) {
        if (request.getRole() == Role.CANDIDAT) {
            throw new RuntimeException("Ce endpoint ne crée que des comptes staff");
        }

        String email = generateStaffEmail(request.getPrenom(), request.getRole());

        User user = User.builder()
                .nom(request.getNom())
                .prenom(request.getPrenom())
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .enabled(true)
                .build();

        userRepository.save(user);
        return toDto(user);
    }

    private String generateStaffEmail(String prenom, Role role) {
        String poste = switch (role) {
            case RH -> "rh";
            case ENCADRANT -> "encadrant";
            case RESPONSABLE_SERVICE -> "service";
            case CANDIDAT -> throw new RuntimeException("Rôle invalide pour un compte staff");
        };

        String base = Normalizer.normalize(prenom, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9]", "");
        if (base.isEmpty()) {
            throw new RuntimeException("Prénom invalide");
        }

        String email = base + "." + poste + "@bna.tn";
        int suffix = 2;
        while (userRepository.existsByEmail(email)) {
            email = base + suffix + "." + poste + "@bna.tn";
            suffix++;
        }
        return email;
    }

    private UserDto toDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .nom(user.getNom())
                .prenom(user.getPrenom())
                .email(user.getEmail())
                .telephone(user.getTelephone())
                .role(user.getRole().name())
                .enabled(user.isEnabled())
                .build();
    }
}
