export type UserRole = 'Admin' | 'Vendeur' | 'Gestionnaire stock';
export type UserStatus = 'Actif' | 'Inactif';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
  avatarInitials: string;
}
