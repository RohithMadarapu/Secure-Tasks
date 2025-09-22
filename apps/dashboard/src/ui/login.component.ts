import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
  <div style="max-width:420px;margin:48px auto;padding:24px;border:1px solid #ddd;border-radius:12px">
    <h2>Login</h2>
    <p>Use seeded accounts: owner@demo.io, admin@demo.io, viewer@demo.io (password: pass123)</p>
    <form (ngSubmit)="submit()">
      <label>Email<br><input [(ngModel)]="email" name="email" required></label><br><br>
      <label>Password<br><input [(ngModel)]="password" name="password" type="password" required></label><br><br>
      <button type="submit">Login</button>
    </form>
  </div>`
})
export class LoginComponent {
  email = 'admin@demo.io';
  password = 'pass123';
  constructor(private api: ApiService, private router: Router) {}
  async submit() {
    await this.api.login(this.email, this.password);
    this.router.navigateByUrl('/');
  }
}
