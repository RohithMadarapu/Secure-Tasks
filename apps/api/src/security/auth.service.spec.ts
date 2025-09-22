import { AuthorizationService } from '../../../../libs/auth/src/lib/authorization.service';
import { Role } from '@securetasks/data/src/lib/enums';

describe('AuthorizationService', () => {
  it('rank inheritance works', () => {
    const authz = new AuthorizationService();
    expect(authz.hasAnyRole({ role: Role.OWNER }, [Role.ADMIN])).toBe(true);
    expect(authz.hasAnyRole({ role: Role.VIEWER }, [Role.ADMIN])).toBe(false);
  });
});
