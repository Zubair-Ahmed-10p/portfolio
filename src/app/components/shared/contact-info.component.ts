import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-contact-info',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="contact-item">
      <img [src]="icon()" [alt]="label()" class="icon" />
      <p class="contact-text">{{ value() }}</p>
    </div>
  `,
  styles: [
    `
      .contact-item {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .icon {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
      }
      .contact-text {
        font-size: 18px;
        font-weight: 600;
        font-style: italic;
        color: #141313;
        margin: 0;
        line-height: 1.5;
      }
    `,
  ],
})
export class ContactInfoComponent {
  readonly icon = input<string>('');
  readonly label = input<string>('');
  readonly value = input<string>('');
}
