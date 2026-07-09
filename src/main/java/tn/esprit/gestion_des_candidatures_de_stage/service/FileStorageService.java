package tn.esprit.gestion_des_candidatures_de_stage.service;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@Slf4j
public class FileStorageService {

    @Value("${app.upload.dir}")
    private String uploadDir;

    @PostConstruct
    public void init() {
        try {
            Files.createDirectories(Path.of(uploadDir, "cv"));
            Files.createDirectories(Path.of(uploadDir, "lettres"));
        } catch (IOException e) {
            throw new RuntimeException("Impossible de créer le dossier de stockage des fichiers");
        }
    }

    public String store(MultipartFile file, String sousDossier) {
        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Le fichier est vide");
        }
        String originalFilename = file.getOriginalFilename();
        if (originalFilename == null || !originalFilename.toLowerCase().endsWith(".pdf")
                || !"application/pdf".equals(file.getContentType())) {
            throw new RuntimeException("Seuls les fichiers PDF sont acceptés");
        }

        String filename = UUID.randomUUID() + ".pdf";
        Path targetPath = Path.of(uploadDir, sousDossier, filename);
        try {
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            log.error("Erreur lors de l'enregistrement du fichier", e);
            throw new RuntimeException("Erreur lors de l'enregistrement du fichier");
        }
        return sousDossier + "/" + filename;
    }
}
