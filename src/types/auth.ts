
export type AuthPayload = {
  userId: number;
  role: 'USER' | 'ADMIN';
  iat: number;
  exp: number;
};