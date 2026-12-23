import type { Request } from 'express';
import { userRole } from 'src/common/enums/users.enums';

export interface JwtPayload {
  sub: number;
  role: userRole;
  email: string;
}

export interface AuthRequest extends Request {
  user: JwtPayload;
}
