import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskStatus } from '@securetasks/data/src/lib/enums';
import { CreateTaskDto, UpdateTaskDto } from '@securetasks/data/src/lib/dtos';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  base = 'http://localhost:3333';
  tasks = signal<any[]>([]);
  async login(email: string, password: string) {
    const res: any = await this.http.post(`${this.base}/auth/login`, { email, password }).toPromise();
    localStorage.setItem('accessToken', res.accessToken);
  }
  async loadTasks() {
    const res: any = await this.http.get(`${this.base}/tasks`).toPromise();
    this.tasks.set(res);
  }
  createTask(dto: CreateTaskDto) { return this.http.post(`${this.base}/tasks`, dto).toPromise(); }
  updateTask(id: string, dto: UpdateTaskDto) { return this.http.put(`${this.base}/tasks/${id}`, dto).toPromise(); }
  deleteTask(id: string) { return this.http.delete(`${this.base}/tasks/${id}`).toPromise(); }
}
