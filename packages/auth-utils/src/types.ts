export interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  userId: string;
  createdAt: Date;
  expiresAt: Date;
  ipAddress: string;
  userAgent: string;
}

export interface AuthResult {
  user: User;
  token: string;
  refreshToken: string;
}

export type Role = 'admin' | 'developer' | 'viewer';

export interface Permission {
  resource: string;
  action: 'read' | 'write' | 'delete' | 'admin';
}
