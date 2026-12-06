import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  isDark = false;

  constructor() {
    this.isDark = document.documentElement.classList.contains('dark');
  }

  toggle() {
    this.isDark = !this.isDark;
    document.documentElement.classList.toggle('dark', this.isDark);
    try {
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    } catch (e) {}
  }
}
