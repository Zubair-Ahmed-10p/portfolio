import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-quote-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="quote-card">
      <div class="quote-icon">
        <img
          src="https://www.figma.com/api/mcp/asset/53e6f26a-a18f-4cb4-8a79-96c02692152b"
          alt="quote"
        />
      </div>
      <p class="quote-text">{{ quoteText() }}</p>
    </div>
  `,
  styles: [
    `
      .quote-card {
        background: #141313;
        padding: 40px;
        display: flex;
        gap: 20px;
        align-items: flex-start;
        width: 100%;
        max-width: 660px;
        min-height: 144px;
      }
      .quote-icon {
        flex-shrink: 0;
        transform: scaleX(-1);
      }
      .quote-icon img {
        width: 64px;
        height: 64px;
      }
      .quote-text {
        font-size: 20px;
        font-weight: 600;
        font-style: italic;
        color: #ffffff;
        line-height: 1.6;
        margin: 0;
      }
    `,
  ],
})
export class QuoteCardComponent {
  readonly quoteText = input<string>('');
}
