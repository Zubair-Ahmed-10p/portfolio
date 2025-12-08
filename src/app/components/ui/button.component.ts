import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  template: `
    <button class="ui-button" [attr.aria-label]="ariaLabel()">
      <ng-content></ng-content>
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .ui-button {
        background: #141313;
        color: #fff;
        border: 0;
        padding: 12px 28px;
        font-weight: 600;
        border-radius: 4px;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
      }
    `,
  ],
})
export class UiButton {
  readonly ariaLabel = input('button');
}
