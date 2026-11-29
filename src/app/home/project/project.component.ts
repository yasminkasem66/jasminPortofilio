import { Component, Injector, OnInit, effect, inject } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { LanguageService } from 'src/app/@Appservice/language/language.service';

@Component({
    selector: 'app-project',
    templateUrl: './project.component.html',
    styleUrls: ['./project.component.scss'],
    standalone: false
})
export class ProjectComponent implements OnInit {
  injector = inject(Injector);
  languageService = inject(LanguageService);

  customOptions: OwlOptions = this.buildOptions();

  language: string = this.languageService.getCurrentLanguage();

  ngOnInit(): void {
    effect(() => {
      this.language = this.languageService.getCurrentLanguage();
      // new object so the carousel picks up the direction change
      this.customOptions = this.buildOptions();
    }, { injector: this.injector });
  }

  private buildOptions(): OwlOptions {
    return {
      stagePadding: 0,
      margin: 0,
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: true,
      nav: false,
      navSpeed: 700,
      dotsSpeed: 700,
      items: 1,
      // a `responsive` map makes the carousel re-measure itself on resize
      responsive: { 0: { items: 1 } },
      responsiveRefreshRate: 150,
      autoplay: true,
      autoplayTimeout: 4500,
      autoplayHoverPause: true,
      autoplaySpeed: 700,
      rtl: this.languageService.getCurrentLanguage() === 'ar',
      autoWidth: false,
    };
  }
}
