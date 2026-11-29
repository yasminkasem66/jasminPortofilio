import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { IconComponent, IconName } from '../icon/icon.component';

@Component({
    selector: 'app-footer',
    imports: [CommonModule, RouterModule, IconComponent],
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    animations: [
        trigger('animateMenu', [
            transition(':enter', [
                query('.footer-anim', [
                    style({ opacity: 0 }),
                    stagger(100, [
                        animate('600ms 600ms cubic-bezier(0.645, 0.045, 0.355, 1)', style({ opacity: 1 })),
                    ]),
                ], { optional: true }),
            ]),
        ]),
    ]
})
export class FooterComponent {
  readonly email = 'yasmin.kassem144@gmail.com';

  readonly socials: { icon: IconName; url: string; label: string }[] = [
    { icon: 'github', url: 'https://github.com/yasminkasem66', label: 'GitHub' },
    { icon: 'linkedin', url: 'https://www.linkedin.com/in/yasmin-kasem/', label: 'LinkedIn' },
    { icon: 'whatsapp', url: 'https://wa.me/+201100848905/', label: 'WhatsApp' },
  ];
}
