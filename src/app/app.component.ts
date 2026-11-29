import { Component, OnInit, inject, signal } from '@angular/core';
import { ThemeService } from './@Appservice/theme/theme.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: false
})
export class AppComponent implements OnInit {
  private themeService = inject(ThemeService);

  title = 'jasminPortofilio';
  darkMode = signal<boolean>(false);
  isLoading: boolean = true;

  ngOnInit(): void {
    // Apply the saved theme right away so the page never flashes the wrong one.
    this.themeService.updateTheme();
    setTimeout(() => {
      this.isLoading = false;
    }, 2500);
  }

  toggleTheme() {
    this.themeService.toggleDarkMode();
  }

  getCurrentTheme() {
    return this.themeService.getCurrentTheme();
  }
}
