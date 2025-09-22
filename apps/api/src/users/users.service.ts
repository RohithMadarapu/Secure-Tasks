import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Organization } from '../orgs/org.entity';
import * as bcrypt from 'bcryptjs';
import { Role } from '@securetasks/data/src/lib/enums';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private repo: Repository<User>,
    @InjectRepository(Organization) private orgRepo: Repository<Organization>,
  ) {}
  async onModuleInit() {
    // Seed minimal data if empty
    const count = await this.repo.count();
    if (count === 0) {
      const root = await this.orgRepo.save({ name: 'Root', orgPath: '/root' });
      const child = await this.orgRepo.save({ name: 'Child', parentId: root.id, orgPath: '/root/child' });
      const pass = await bcrypt.hash('pass123', 10);
      await this.repo.save([
        { email: 'owner@demo.io', passwordHash: pass, orgId: root.id, role: Role.OWNER, isActive: true },
        { email: 'admin@demo.io', passwordHash: pass, orgId: child.id, role: Role.ADMIN, isActive: true },
        { email: 'viewer@demo.io', passwordHash: pass, orgId: child.id, role: Role.VIEWER, isActive: true },
      ] as any);
      // eslint-disable-next-line no-console
      console.log('Seeded demo users (owner/admin/viewer) with password: pass123');
    }
  }
  findByEmail(email: string) { return this.repo.findOne({ where: { email } }); }
}
