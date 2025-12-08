import { Component, ChangeDetectionStrategy } from '@angular/core';
import { UiButton } from '../ui/button.component';

const HERO_IMG = 'https://www.figma.com/api/mcp/asset/c3bbf857-c7d8-4293-954a-9b9df0f0e688';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [UiButton],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  public heroImg = HERO_IMG;
}
