export interface CandidatureDto {
  id: number;
  candidatNom?: string;
  candidatPrenom?: string;
  candidatEmail?: string;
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
  motif?: string;
  dateTraitement?: string;
  traitePar?: string;
  serviceId?: number;
  serviceNom?: string;
  responsableServiceNom?: string;
  encadrantId?: number;
  encadrantNom?: string;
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
  AFFECTEE: 'Affectée à un service',
  REFUSEE: 'Refusée',
  ANNULEE: 'Annulée'
};

export type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';

export const STATUT_SEVERITY: Record<string, TagSeverity> = {
  EN_ATTENTE: 'warn',
  EN_COURS_TRAITEMENT: 'info',
  ACCEPTEE: 'success',
  AFFECTEE: 'info',
  REFUSEE: 'danger',
  ANNULEE: 'secondary'
};

export function statutSeverity(statut: string): TagSeverity {
  return STATUT_SEVERITY[statut] ?? 'secondary';
}

export function isStatutFinal(statut: string): boolean {
  return statut === 'ACCEPTEE' || statut === 'AFFECTEE' || statut === 'REFUSEE' || statut === 'ANNULEE';
}

export const NIVEAU_ETUDES_LABELS: Record<string, string> = {
  BTS: 'BTS',
  LICENCE_1: 'Licence 1',
  LICENCE_2: 'Licence 2',
  LICENCE_3: 'Licence 3',
  MASTERE_1: 'Mastère 1',
  MASTERE_2: 'Mastère 2',
  INGENIEUR_1: 'Cycle Ingénieur 1ère année',
  INGENIEUR_2: 'Cycle Ingénieur 2ème année',
  INGENIEUR_3: 'Cycle Ingénieur 3ème année',
  DOCTORAT: 'Doctorat'
};

export const SPECIALITE_LABELS: Record<string, string> = {
  FINANCE: 'Finance',
  COMPTABILITE: 'Comptabilité',
  BANQUE_FINANCE: 'Banque et Finance',
  GESTION: 'Gestion',
  ECONOMIE: 'Économie',
  INFORMATIQUE: 'Informatique',
  MARKETING: 'Marketing',
  AUDIT: 'Audit',
  RESSOURCES_HUMAINES: 'Ressources Humaines',
  DROIT: 'Droit',
  STATISTIQUE_ACTUARIAT: 'Statistique et Actuariat'
};

export function labelsToOptions(labels: Record<string, string>): { value: string; label: string }[] {
  return Object.entries(labels).map(([value, label]) => ({ value, label }));
}
