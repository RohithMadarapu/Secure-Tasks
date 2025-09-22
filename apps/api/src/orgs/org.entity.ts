import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @ManyToOne(() => Organization, (o) => o.children, { nullable: true })
  @JoinColumn({ name: 'parent_id' }) parent?: Organization | null;
  @OneToMany(() => Organization, (o) => o.parent) children: Organization[];
  @Column({ name: 'parent_id', type: 'uuid', nullable: true }) parentId?: string | null;
  @Column({ type: 'text' }) orgPath: string; // /rootId/childId
}
