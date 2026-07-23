export interface ServiceDto {
  id: number;
  nom: string;
  description?: string;
  responsableId?: number;
  responsableNom?: string;
}

export interface ServiceRequest {
  nom: string;
  description?: string;
  responsableId?: number | null;
}
