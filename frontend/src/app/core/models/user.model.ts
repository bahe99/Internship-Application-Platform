export interface AuthResponse {
  token: string;
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  telephone?: string;
}

export interface UserDto {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  role: string;
  enabled?: boolean;
  serviceId?: number;
  serviceNom?: string;
}

export interface CreateStaffUserRequest {
  nom: string;
  prenom: string;
  password: string;
  role: string;
}
