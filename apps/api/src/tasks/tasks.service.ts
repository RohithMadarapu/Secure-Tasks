import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { Organization } from '../orgs/org.entity';
import { TaskStatus, Role } from '@securetasks/data/src/lib/enums';
import { CreateTaskDto, UpdateTaskDto, ListTasksDto } from '@securetasks/data/src/lib/dtos';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private repo: Repository<Task>,
    @InjectRepository(Organization) private orgRepo: Repository<Organization>
  ) {}

  private async isInOrgSubtree(userOrgId: string, targetOrgId: string) {
    const [u, t] = await Promise.all([
      this.orgRepo.findOneByOrFail({ id: userOrgId }),
      this.orgRepo.findOneByOrFail({ id: targetOrgId }),
    ]);
    return t.orgPath.startsWith(u.orgPath);
  }

  async list(user: any, filters: ListTasksDto) {
    const org = await this.orgRepo.findOneByOrFail({ id: user.orgId });
    const qb = this.repo.createQueryBuilder('t')
      .innerJoin(Organization, 'o', 'o.id = t.org_id')
      .andWhere('o.org_path LIKE :pfx', { pfx: `${org.orgPath}%` });
    if (filters.status) qb.andWhere('t.status = :s', { s: filters.status });
    if (filters.category) qb.andWhere('t.category = :c', { c: filters.category });
    if (filters.q) qb.andWhere('(t.title like :q OR t.description like :q)', { q: `%${filters.q}%` });
    return qb.orderBy('t.position', 'ASC').getMany();
  }

  async create(user: any, dto: CreateTaskDto) {
    if (![Role.ADMIN, Role.OWNER].includes(user.role)) {
      throw new ForbiddenException('Insufficient role');
    }
    const ok = await this.isInOrgSubtree(user.orgId, user.orgId);
    if (!ok) throw new ForbiddenException('Org scope');
    const entity = this.repo.create({
      ...dto,
      orgId: user.orgId,
      ownerId: user.sub,
      status: dto.status ?? TaskStatus.TODO,
      position: dto.position ?? 0
    });
    return this.repo.save(entity);
  }

  async update(user: any, id: string, dto: UpdateTaskDto) {
    if (![Role.ADMIN, Role.OWNER].includes(user.role)) {
      throw new ForbiddenException('Insufficient role');
    }
    const t = await this.repo.findOneByOrFail({ id });
    const ok = await this.isInOrgSubtree(user.orgId, t.orgId);
    if (!ok) throw new ForbiddenException('Org scope');
    Object.assign(t, dto);
    return this.repo.save(t);
  }

  async remove(user: any, id: string) {
    if (![Role.ADMIN, Role.OWNER].includes(user.role)) {
      throw new ForbiddenException('Insufficient role');
    }
    const t = await this.repo.findOneByOrFail({ id });
    const ok = await this.isInOrgSubtree(user.orgId, t.orgId);
    if (!ok) throw new ForbiddenException('Org scope');
    await this.repo.remove(t);
    return { deleted: true };
  }
}
