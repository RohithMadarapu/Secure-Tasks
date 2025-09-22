import { TaskStatus } from './enums';

export interface LoginDto { email: string; password: string; }

export interface CreateTaskDto {
  title: string;
  description?: string;
  category?: string;
  status?: TaskStatus;
  position?: number;
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {}

export interface ListTasksDto {
  status?: TaskStatus;
  category?: string;
  q?: string;
}
