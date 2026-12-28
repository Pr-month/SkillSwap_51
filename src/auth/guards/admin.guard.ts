import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Request } from 'express';
import { userRole } from '../../common/enums/users.enums';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const user = request['user'];

    if (!user || user.role !== userRole.ADMIN) {
      throw new ForbiddenException('Admin access required');
    }

    return true;
  }
}