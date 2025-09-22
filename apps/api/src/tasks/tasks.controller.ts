import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';
import { RbacGuard } from '../../../../libs/auth/src/lib/rbac.guard';
import { Roles } from '../../../../libs/auth/src/lib/roles.decorator';
import { Role } from '@securetasks/data/src/lib/enums';
import { CreateTaskDto, ListTasksDto, UpdateTaskDto } from '@securetasks/data/src/lib/dtos';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'), RbacGuard)
export class TasksController {
  constructor(private svc: TasksService) {}

  @Post()
  @Roles(Role.ADMIN) // OWNER inherits
  create(@Req() req: any, @Body() dto: CreateTaskDto) { return this.svc.create(req.user, dto); }

  @Get()
  list(@Req() req: any, @Query() q: ListTasksDto) { return this.svc.list(req.user, q); }

  @Put(':id')
  @Roles(Role.ADMIN)
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateTaskDto) { return this.svc.update(req.user, id, dto); }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Req() req: any, @Param('id') id: string) { return this.svc.remove(req.user, id); }
}
