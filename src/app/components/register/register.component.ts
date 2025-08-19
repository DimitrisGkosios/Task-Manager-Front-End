import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  message = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.message = '';  // Καθαρίζουμε μήνυμα πριν το request
    this.authService.register({ username: this.username, password: this.password })
      .subscribe({
        next: (response: string) => {
          console.log('Επιτυχής εγγραφή, απάντηση backend:', response);
          this.message = 'Επιτυχής εγγραφή! Μεταφέρεστε στο login...';
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },
        error: (err) => {
          console.error('Σφάλμα εγγραφής:', err);
          // Εδώ βγάζουμε το πιο πιθανό μήνυμα λάθους
          this.message = 'Σφάλμα εγγραφής: ' + (err.error || err.message || 'άγνωστο σφάλμα');
        }
      });
  }
}
