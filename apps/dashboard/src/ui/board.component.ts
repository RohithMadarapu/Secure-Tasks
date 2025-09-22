import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { TaskStatus } from '@securetasks/data/src/lib/enums';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  template: `
  <div style="padding:16px">
    <div style="display:flex;gap:12px;align-items:center">
      <button (click)="logout()">Logout</button>
      <input placeholder="New task title" [(ngModel)]="newTitle">
      <button (click)="add()">Add</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px">
      <div>
        <h3>Todo</h3>
        <div *ngFor="let t of byStatus('todo')" class="card">
          <b>{{t.title}}</b>
          <div><small>{{t.category || 'Uncategorized'}}</small></div>
          <button (click)="advance(t,'doing')">Start</button>
          <button (click)="remove(t)">Delete</button>
        </div>
      </div>
      <div>
        <h3>Doing</h3>
        <div *ngFor="let t of byStatus('doing')" class="card">
          <b>{{t.title}}</b>
          <button (click)="advance(t,'done')">Complete</button>
          <button (click)="remove(t)">Delete</button>
        </div>
      </div>
      <div>
        <h3>Done</h3>
        <div *ngFor="let t of byStatus('done')" class="card">
          <b>{{t.title}}</b>
          <button (click)="remove(t)">Delete</button>
        </div>
      </div>
    </div>
  </div>
  `,
  styles: [`.card{border:1px solid #ddd;border-radius:8px;padding:8px;margin:8px 0}`]
})
export class BoardComponent implements OnInit {
  constructor(public api: ApiService) {}
  newTitle = '';
  async ngOnInit() { await this.api.loadTasks(); }
  byStatus(s: string) { return this.api.tasks().filter(t => t.status === s); }
  async add() {
    if (!this.newTitle.trim()) return;
    await this.api.createTask({ title: this.newTitle });
    this.newTitle = '';
    await this.api.loadTasks();
  }
  async advance(t: any, s: 'doing'|'done') {
    await this.api.updateTask(t.id, { status: s as any });
    await this.api.loadTasks();
  }
  async remove(t: any) {
    await this.api.deleteTask(t.id);
    await this.api.loadTasks();
  }
  logout() { localStorage.removeItem('accessToken'); location.href = '/login'; }
}
