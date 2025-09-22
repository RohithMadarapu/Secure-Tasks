import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { AuthorizationService } from './authorization.service';
import { Role } from '@securetasks/data/src/lib/enums';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector, private readonly authz: AuthorizationService) {}
  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!roles || roles.length === 0) return true;
    const req = context.switchToHttp().getRequest<any>();
    return this.authz.hasAnyRole(req.user, roles);
  }
}
