import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceDto, ServiceRequest } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServiceService {
  private apiUrl = 'http://localhost:8081/api/services';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ServiceDto[]> {
    return this.http.get<ServiceDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<ServiceDto> {
    return this.http.get<ServiceDto>(`${this.apiUrl}/${id}`);
  }

  create(request: ServiceRequest): Observable<ServiceDto> {
    return this.http.post<ServiceDto>(this.apiUrl, request);
  }

  update(id: number, request: ServiceRequest): Observable<ServiceDto> {
    return this.http.put<ServiceDto>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
