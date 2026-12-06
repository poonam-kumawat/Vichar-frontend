import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  constructor(private router: Router, public authService: AuthService) {}
  year = new Date().getFullYear();

  onNavigate(path: string) {
    this.router.navigate([path]);
  }
  onNewBlog() {
    if (this.authService.isLoggedIn()) {
      this.authService.setBlogCreation(true);
      this.router.navigate(['/create-blog']);
    } else {
      this.router.navigate(['/login']);
    }
  }
  onProfileView() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/profile', this.authService.getUserId()]);
    } else {
      this.router.navigate(['/login']);
    }
  }
}
