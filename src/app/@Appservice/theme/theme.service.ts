import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

const THEME_KEY = 'jpr-theme';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  isDarkMode$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.readStoredTheme());

  toggleDarkMode() {
    this.isDarkMode$.next(!this.isDarkMode$.value);
    this.persist();
    this.updateTheme();
  }

  getCurrentTheme() {
    return this.isDarkMode$.value === true ? 'dark' : 'light';
  }

  updateTheme() {
    const isDark = this.isDarkMode$.value;
    // `.dark` on <html> drives the Tailwind dark variant and the CSS color tokens.
    document.documentElement.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('light-theme', !isDark);
  }

  private readStoredTheme(): boolean {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      return stored ? stored === 'dark' : true; // dark is the default identity
    } catch {
      return true;
    }
  }

  private persist() {
    try {
      localStorage.setItem(THEME_KEY, this.getCurrentTheme());
    } catch {
      /* storage unavailable: theme still works for this visit */
    }
  }
}
