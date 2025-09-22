import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../shared/config.module';
import { AuthModule } from '../security/auth.module';
import { UsersModule } from '../users/users.module';
import { OrgsModule } from '../orgs/orgs.module';
import { TasksModule } from '../tasks/tasks.module';
import { AuditModule } from '../security/audit.module';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        const type = process.env.DB_TYPE || 'sqlite';
        const url = process.env.DB_URL || './data.sqlite';
        const isPg = type === 'postgres';
        return {
          type: type as any,
          url: isPg ? url : undefined,
          database: isPg ? undefined : url,
          autoLoadEntities: true,
          synchronize: true
        };
      }
    }),
    AuthModule,
    UsersModule,
    OrgsModule,
    TasksModule,
    AuditModule
  ]
})
export class AppModule {}
