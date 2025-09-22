import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Organization } from '../orgs/org.entity';
import { Role } from '@securetasks/data/src/lib/enums';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) email: string;
  @Column() passwordHash: string;
  @ManyToOne(() => Organization) @JoinColumn({ name: 'org_id' }) org: Organization;
  @Column('uuid') orgId: string;
  @Column({ type: 'enum', enum: Role }) role: Role;
  @Column({ default: true }) isActive: boolean;
}
