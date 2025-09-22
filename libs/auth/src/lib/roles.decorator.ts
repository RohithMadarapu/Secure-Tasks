import { SetMetadata } from '@nestjs/common';
import { Role } from '@securetasks/data/src/lib/enums';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
