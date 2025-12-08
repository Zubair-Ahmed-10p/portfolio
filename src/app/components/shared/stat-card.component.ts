import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat-card">
      <div class="stat-number">{{ number() }}</div>
      <div class="stat-label">
        <p>{{ label() }}</p>
        <p>{{ sublabel() }}</p>
      </div>
      <p class="stat-description">{{ description() }}</p>
    </div>
  `,
  styles: [
    `
      .stat-card {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 315px;
      }
      .stat-number {
        font-size: 48px;
        font-weight: 700;
        background: linear-gradient(90deg, #cc26d5 0%, #ff41f8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .stat-label {
        display: flex;
        gap: 12px;
        align-items: flex-start;
      }
      .stat-label p {
        font-weight: 600;
        font-style: italic;
        font-size: 18px;
        color: #141313;
        margin: 0;
        line-height: 1.2;
      }
      .stat-description {
        font-size: 18px;
        color: #141313;
        line-height: 1.5;
        margin: 0;
      }
    `,
  ],
})
export class StatCardComponent {
  readonly number = input<string>('');
  readonly label = input<string>('');
  readonly sublabel = input<string>('');
  readonly description = input<string>('');
}
