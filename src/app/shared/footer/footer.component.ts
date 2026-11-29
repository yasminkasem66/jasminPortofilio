import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IconComponent, IconName } from '../icon/icon.component';

@Component({
    selector: 'app-footer',
    imports: [CommonModule, RouterModule, IconComponent],
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  readonly email = 'yasmin.kassem144@gmail.com';

  readonly socials: { icon: IconName; url: string; label: string }[] = [
    { icon: 'github', url: 'https://github.com/yasminkasem66', label: 'GitHub' },
    { icon: 'linkedin', url: 'https://www.linkedin.com/in/yasmin-kasem/', label: 'LinkedIn' },
    { icon: 'whatsapp', url: 'https://wa.me/+201100848905/', label: 'WhatsApp' },
  ];
}
