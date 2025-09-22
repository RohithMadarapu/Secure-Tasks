import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuditService } from './audit.service';
import { AuthGuard } from '@nestjs/passport';
import { RbacGuard } from '../../../../libs/auth/src/lib/rbac.guard';
import { Roles } from '../../../../libs/auth/src/lib/roles.decorator';
import { Role } from '@securetasks/data/src/lib/enums';

@Controller('audit-log')
@UseGuards(AuthGuard('jwt'), RbacGuard)
export class AuditController {
  constructor(private audit: AuditService) {}
  @Get()
  @Roles(Role.ADMIN) // OWNER inherits
  list(@Req() req: any) {
    return this.audit.list(req.user.orgId);
  }
}
