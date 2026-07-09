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
}
