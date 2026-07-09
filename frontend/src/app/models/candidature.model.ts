export interface CandidatureDto {
  id: number;
  etablissement: string;
  specialite: string;
  niveauEtudes: string;
  typeStage: string;
  dateDebutSouhaitee: string;
  dateFinSouhaitee: string;
  nomFichierCv: string;
  nomFichierLettreMotivation?: string;
  statut: string;
  dateSoumission: string;
}

export interface CandidatureRequest {
  etablissement: string;
  specialite: string;
  niveauEtudes: string;
  typeStage: string;
  dateDebutSouhaitee: string;
  dateFinSouhaitee: string;
}

export const TYPE_STAGE_LABELS: Record<string, string> = {
  PFE: 'Stage PFE (fin d\'études)',
  ETE: 'Stage d\'été'
};

export const STATUT_LABELS: Record<string, string> = {
  EN_ATTENTE: 'En attente',
  EN_COURS_TRAITEMENT: 'En cours de traitement',
  ACCEPTEE: 'Acceptée',
  REFUSEE: 'Refusée'
};
