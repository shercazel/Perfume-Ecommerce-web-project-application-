import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-header-app',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header-app.html',
  styleUrl: './header-app.css',
})
export class HeaderApp {
  mobileMenuOpen = false;

  constructor(
    public readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  toggleMobileMenu() {
    if (this.mobileMenuOpen) {
      this.closeMobileMenu(true);
      return;
    }
    this.mobileMenuOpen = true;
  }

  closeMobileMenu(restoreFocus = false) {
    this.mobileMenuOpen = false;
    if (restoreFocus) {
      document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.mobileMenuOpen) {
      this.closeMobileMenu(true);
    }
  }

  logout() {
    this.authService.logout();
    this.mobileMenuOpen = false;
    this.router.navigate(['/login']);
  }
}
