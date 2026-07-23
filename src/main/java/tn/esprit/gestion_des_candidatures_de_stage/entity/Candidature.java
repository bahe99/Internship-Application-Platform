package tn.esprit.gestion_des_candidatures_de_stage.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "candidature")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Candidature {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "candidat_id", unique = true, nullable = false)
    private User candidat;

    @Column(nullable = false)
    private String etablissement;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Specialite specialite;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NiveauEtudes niveauEtudes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeStage typeStage;

    @Column(nullable = false)
    private LocalDate dateDebutSouhaitee;

    @Column(nullable = false)
    private LocalDate dateFinSouhaitee;

    @Column(nullable = false)
    private String cheminCv;

    @Column(nullable = false)
    private String nomOriginalCv;

    @Column
    private String cheminLettreMotivation;

    @Column
    private String nomOriginalLettreMotivation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, columnDefinition = "VARCHAR(30)")
    private StatutCandidature statut;

    @Column(nullable = false)
    private LocalDateTime dateSoumission;

    @Column(length = 1000)
    private String motif;

    private LocalDateTime dateTraitement;

    @ManyToOne
    @JoinColumn(name = "traite_par_id")
    private User traitePar;

    @ManyToOne
    @JoinColumn(name = "service_id")
    private Service service;

    @ManyToOne
    @JoinColumn(name = "encadrant_id")
    private User encadrant;
}
