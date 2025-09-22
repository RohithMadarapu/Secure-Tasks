import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Role } from '@securetasks/data/src/lib/enums';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}
  async validateUser(email: string, password: string) {
    const u = await this.users.findByEmail(email);
    if (!u || !u.isActive || !(await bcrypt.compare(password, u.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return u;
  }
  async login(email: string, password: string) {
    const u = await this.validateUser(email, password);
    const payload = { sub: u.id, email: u.email, role: u.role as Role, orgId: u.orgId };
    return { accessToken: await this.jwt.signAsync(payload) };
  }
}
