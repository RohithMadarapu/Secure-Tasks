import { Injectable } from '@nestjs/common';
import { Role } from '@securetasks/data/src/lib/enums';

@Injectable()
export class AuthorizationService {
  private rank: Record<Role, number> = {
    [Role.VIEWER]: 1,
    [Role.ADMIN]: 2,
    [Role.OWNER]: 3,
  };
  hasAnyRole(user: { role: Role }, roles: Role[]) {
    const need = Math.max(...roles.map((r) => this.rank[r]));
    return this.rank[user.role] >= need;
  }
}
