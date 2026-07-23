package tn.esprit.gestion_des_candidatures_de_stage.service;

import lombok.RequiredArgsConstructor;
import tn.esprit.gestion_des_candidatures_de_stage.dto.ServiceDto;
import tn.esprit.gestion_des_candidatures_de_stage.dto.ServiceRequest;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Role;
import tn.esprit.gestion_des_candidatures_de_stage.entity.Service;
import tn.esprit.gestion_des_candidatures_de_stage.entity.User;
import tn.esprit.gestion_des_candidatures_de_stage.repository.CandidatureRepository;
import tn.esprit.gestion_des_candidatures_de_stage.repository.ServiceRepository;
import tn.esprit.gestion_des_candidatures_de_stage.repository.UserRepository;

import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class ServiceService {

    private final ServiceRepository serviceRepository;
    private final UserRepository userRepository;
    private final CandidatureRepository candidatureRepository;

    public ServiceDto create(ServiceRequest request) {
        if (serviceRepository.existsByNomIgnoreCase(request.getNom())) {
            throw new RuntimeException("Un service portant ce nom existe déjà");
        }
        Service service = Service.builder()
                .nom(request.getNom())
                .description(request.getDescription())
                .responsable(resolveResponsable(request.getResponsableId()))
                .build();
        serviceRepository.save(service);
        return toDto(service);
    }

    public List<ServiceDto> getAll() {
        return serviceRepository.findAllByOrderByNomAsc().stream()
                .map(this::toDto)
                .toList();
    }

    public ServiceDto getById(Long id) {
        return toDto(findByIdOrThrow(id));
    }

    public ServiceDto update(Long id, ServiceRequest request) {
        Service service = findByIdOrThrow(id);
        if (!service.getNom().equalsIgnoreCase(request.getNom()) && serviceRepository.existsByNomIgnoreCase(request.getNom())) {
            throw new RuntimeException("Un service portant ce nom existe déjà");
        }
        service.setNom(request.getNom());
        service.setDescription(request.getDescription());
        service.setResponsable(resolveResponsable(request.getResponsableId()));
        serviceRepository.save(service);
        return toDto(service);
    }

    public void delete(Long id) {
        Service service = findByIdOrThrow(id);
        if (candidatureRepository.existsByServiceId(id)) {
            throw new RuntimeException("Ce service est encore affecté à des candidatures, il ne peut pas être supprimé");
        }
        serviceRepository.delete(service);
    }

    private User resolveResponsable(Long responsableId) {
        if (responsableId == null) {
            return null;
        }
        User responsable = userRepository.findById(responsableId)
                .orElseThrow(() -> new RuntimeException("Responsable introuvable"));
        if (responsable.getRole() != Role.RESPONSABLE_SERVICE) {
            throw new RuntimeException("L'utilisateur désigné n'a pas le rôle Responsable de service");
        }
        return responsable;
    }

    private Service findByIdOrThrow(Long id) {
        return serviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service non trouvé"));
    }

    private ServiceDto toDto(Service service) {
        User responsable = service.getResponsable();
        return ServiceDto.builder()
                .id(service.getId())
                .nom(service.getNom())
                .description(service.getDescription())
                .responsableId(responsable != null ? responsable.getId() : null)
                .responsableNom(responsable != null ? responsable.getPrenom() + " " + responsable.getNom() : null)
                .build();
    }
}
