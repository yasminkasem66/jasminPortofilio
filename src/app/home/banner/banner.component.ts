import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-banner',
    templateUrl: './banner.component.html',
    styleUrls: ['./banner.component.scss'],
    animations: [
        trigger('bannerTrigger', [
            transition(':enter', [
                query(':scope > *', [
                    style({ opacity: 0, transform: 'translateY(20px)' }),
                    stagger(100, [
                        animate('500ms 150ms cubic-bezier(0.645, 0.045, 0.355, 1)', style({ opacity: 1, transform: 'none' })),
                    ]),
                ], { optional: true }),
            ]),
        ]),
    ],
    standalone: false
})
export class BannerComponent {

  constructor(public translateService: TranslateService) {}

}
