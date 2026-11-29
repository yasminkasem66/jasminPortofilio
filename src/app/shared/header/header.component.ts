import {
  Component,
  HostListener,
  Inject,
  PLATFORM_ID,
  DOCUMENT
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ThemeService } from 'src/app/@Appservice/theme/theme.service';
import { RouterModule } from '@angular/router';
import { LanguageService } from 'src/app/@Appservice/language/language.service';
import { IconComponent } from '../icon/icon.component';

@Component({
    selector: 'app-header',
    imports: [CommonModule, TranslateModule, RouterModule, IconComponent],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  src: string = 'assets/images/united-states.svg';
  alt: string = 'English';
  isDark$ = this.themeService.isDarkMode$;

  menuOpen = false;
  langOpen = false;
  scrolled = false;

  readonly navItems = [
    { id: 'about', label: 'Header.Item1' },
    { id: 'experience', label: 'Header.Item2' },
    { id: 'project', label: 'Header.Item3' },
    { id: 'contact', label: 'Header.Item4' },
  ];

  readonly languages = [
    { code: 'ar', label: 'arabic', flag: 'assets/images/egypt.svg' },
    { code: 'en', label: 'english', flag: 'assets/images/united-states.svg' },
  ];

  constructor(
    public translate: TranslateService,
    private themeService: ThemeService,
    @Inject(DOCUMENT) private document: Document,
    public languageService: LanguageService,
    @Inject(PLATFORM_ID) private platformId: string,
  ) {
    if (isPlatformBrowser(platformId)) {
      this.changeLanguage(localStorage.getItem('jpr-lang') || 'en', true);

      this.themeService.isDarkMode$.subscribe(() => {
        this.themeService.updateTheme();
      });
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 20;
  }

  @HostListener('document:click')
  closeLangMenu() {
    this.langOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.langOpen = false;
    this.menuOpen = false;
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= 1024) this.menuOpen = false;
  }

  downloadCV() {
    this.translate.get('Header.cvName').subscribe((val) => {
      window.open('assets/cv/' + val, '_blank');
    });
  }

  selectLanguage(lang: string) {
    this.changeLanguage(lang, false);
    this.langOpen = false;
    this.menuOpen = false;
  }

  changeLanguage(lang: string, frmLocalStorage: boolean) {
    this.languageService.changeLanguageService(lang, frmLocalStorage);
    if (lang === 'en') {
      this.src = 'assets/images/united-states.svg';
      this.alt = 'English';
    } else {
      this.src = 'assets/images/egypt.svg';
      this.alt = 'Arabic';
    }
  }

  toggleTheme() {
    this.themeService.toggleDarkMode();
  }

  goToSection(fragment: string, event?: Event) {
    event?.preventDefault();
    this.menuOpen = false;
    this.document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + fragment);
  }

  goToTop(event: Event) {
    event.preventDefault();
    this.menuOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', location.pathname);
  }
}
