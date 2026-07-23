import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CandidatureDto } from '../models/candidature.model';

@Injectable({ providedIn: 'root' })
export class CandidatureService {
  private apiUrl = 'http://localhost:8081/api/candidatures';

  constructor(private http: HttpClient) {}

  submit(formData: FormData): Observable<CandidatureDto> {
    return this.http.post<CandidatureDto>(this.apiUrl, formData);
  }

  getMine(): Observable<CandidatureDto> {
    return this.http.get<CandidatureDto>(`${this.apiUrl}/me`);
  }

  getAll(): Observable<CandidatureDto[]> {
    return this.http.get<CandidatureDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<CandidatureDto> {
    return this.http.get<CandidatureDto>(`${this.apiUrl}/${id}`);
  }

  valider(id: number): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/valider`, {});
  }

  refuser(id: number, motif: string): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/refuser`, { motif });
  }

  annuler(id: number, motif?: string): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/annuler`, { motif: motif ?? '' });
  }

  affecterService(id: number, serviceId: number): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/affecter-service`, { serviceId });
  }

  getAllForResponsable(): Observable<CandidatureDto[]> {
    return this.http.get<CandidatureDto[]>(`${this.apiUrl}/mon-service`);
  }

  getAllForEncadrant(): Observable<CandidatureDto[]> {
    return this.http.get<CandidatureDto[]>(`${this.apiUrl}/mes-stagiaires`);
  }

  affecterEncadrant(id: number, encadrantId: number): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/affecter-encadrant`, { encadrantId });
  }

  annulerAffectationService(id: number): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/annuler-affectation-service`, {});
  }

  annulerAffectationEncadrant(id: number): Observable<CandidatureDto> {
    return this.http.put<CandidatureDto>(`${this.apiUrl}/${id}/annuler-affectation-encadrant`, {});
  }

  downloadCv(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/cv`, { responseType: 'blob' });
  }

  downloadLettreMotivation(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/lettre-motivation`, { responseType: 'blob' });
  }
}
