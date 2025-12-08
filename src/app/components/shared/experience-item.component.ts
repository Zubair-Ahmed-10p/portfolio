import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-experience-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="experience-item">
      <div class="exp-company">{{ company() }}</div>
      <h3 class="exp-title">{{ title() }}</h3>
      <p class="exp-timeline">{{ timeline() }}</p>
      <div class="exp-divider"></div>
    </div>
  `,
  styles: [
    `
      .experience-item {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 545px;
      }
      .exp-company {
        font-size: 16px;
        color: #ffffff;
        font-weight: 500;
      }
      .exp-title {
        font-size: 32px;
        font-weight: 700;
        color: #ffffff;
        text-transform: uppercase;
        margin: 0;
        line-height: 1.5;
        letter-spacing: -1px;
      }
      .exp-timeline {
        font-size: 18px;
        color: #ffffff;
        font-weight: 600;
        font-style: italic;
        margin: 0;
      }
      .exp-divider {
        height: 1px;
        background: rgba(255, 255, 255, 0.2);
      }
    `,
  ],
})
export class ExperienceItemComponent {
  readonly company = input<string>('');
  readonly title = input<string>('');
  readonly timeline = input<string>('');
}
