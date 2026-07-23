import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateStaffUserRequest, UserDto } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:8081/api/users';

  constructor(private http: HttpClient) {}

  getMyProfile(): Observable<UserDto> {
    return this.http.get<UserDto>(`${this.apiUrl}/me`);
  }

  updateMyProfile(data: { nom: string; prenom: string; telephone?: string }): Observable<UserDto> {
    return this.http.put<UserDto>(`${this.apiUrl}/me`, data);
  }

  changePassword(oldPassword: string, newPassword: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/me/password`, { oldPassword, newPassword });
  }

  getAllUsers(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(this.apiUrl);
  }

  toggleUserStatus(userId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${userId}/toggle-status`, {});
  }

  createStaffUser(payload: CreateStaffUserRequest): Observable<UserDto> {
    return this.http.post<UserDto>(`${this.apiUrl}/staff`, payload);
  }

  assignService(userId: number, serviceId: number): Observable<UserDto> {
    return this.http.put<UserDto>(`${this.apiUrl}/${userId}/service`, { serviceId });
  }

  getEncadrantsForMyService(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.apiUrl}/encadrants`);
  }
}
