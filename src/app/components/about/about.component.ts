import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

import { StatCardComponent } from '../shared/stat-card.component';
import { ContactInfoComponent } from '../shared/contact-info.component';
import { QuoteCardComponent } from '../shared/quote-card.component';
import { ExperienceItemComponent } from '../shared/experience-item.component';
import { UiButton } from '../ui/button.component';
import { AboutService } from '../../services/about.service';

const HERO_IMG = 'https://www.figma.com/api/mcp/asset/a716e0d6-4f16-4a37-88a8-86d115ea059c';

@Component({
  selector: 'app-about',
  imports: [
    NgOptimizedImage,
    StatCardComponent,
    ContactInfoComponent,
    QuoteCardComponent,
    ExperienceItemComponent,
    UiButton,
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  private readonly aboutService = inject(AboutService);

  readonly heroImg = HERO_IMG;
  readonly contactItems = this.aboutService.contactItems;
  readonly experiences = this.aboutService.experiences;
  readonly quoteText = this.aboutService.quoteText;
}
