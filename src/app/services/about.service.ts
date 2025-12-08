import { Injectable, signal, computed } from '@angular/core';
import { ContactItem, Experience } from './about.types';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  private readonly contactItemsSignal = signal<ContactItem[]>([
    {
      icon: 'https://www.figma.com/api/mcp/asset/9c12cde5-88e2-484c-b366-d8ae80f2bffb',
      label: 'Phone',
      value: '+77 022 444 05 05',
    },
    {
      icon: 'https://www.figma.com/api/mcp/asset/8ba4d96c-c563-437d-be3d-ba8704adfb2c',
      label: 'Age',
      value: '25 yrs',
    },
    {
      icon: 'https://www.figma.com/api/mcp/asset/6ae7a5d5-496c-42cf-810a-be6736e2b165',
      label: 'Email',
      value: 'jacob360@gmail.com',
    },
    {
      icon: 'https://www.figma.com/api/mcp/asset/aa50590c-4e83-40ae-b353-b3aee94d29aa',
      label: 'Location',
      value: 'United kingdom, London',
    },
  ]);

  private readonly experiencesSignal = signal<Experience[]>([
    {
      company: '-Rolling Thunder',
      title: 'Lead UI/UX Designer',
      timeline: '-2018 - Present',
    },
    {
      company: '-Locost Accessories',
      title: 'Senior UI/UX Designer',
      timeline: '-2018 - 2010',
    },
    {
      company: '-Sagebrush',
      title: 'Junior UI/UX Designer',
      timeline: '-2008 - 2006',
    },
  ]);

  private readonly quoteTextSignal = signal<string>(
    '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus sed sit ultrices et sed metus sollicitudin."'
  );

  // Public read-only signals
  readonly contactItems = this.contactItemsSignal.asReadonly();
  readonly experiences = this.experiencesSignal.asReadonly();
  readonly quoteText = this.quoteTextSignal.asReadonly();

  // Computed signals
  readonly contactItemCount = computed(() => this.contactItemsSignal().length);
  readonly experienceCount = computed(() => this.experiencesSignal().length);

  /**
   * Get a specific contact item by label
   */
  getContactItemByLabel(label: string): ContactItem | undefined {
    return this.contactItemsSignal().find((item) => item.label === label);
  }

  /**
   * Update a contact item
   */
  updateContactItem(label: string, updated: Partial<ContactItem>): void {
    this.contactItemsSignal.update((items) =>
      items.map((item) => (item.label === label ? { ...item, ...updated } : item))
    );
  }

  /**
   * Update an experience
   */
  updateExperience(company: string, updated: Partial<Experience>): void {
    this.experiencesSignal.update((experiences) =>
      experiences.map((exp) => (exp.company === company ? { ...exp, ...updated } : exp))
    );
  }

  /**
   * Update quote text
   */
  updateQuoteText(text: string): void {
    this.quoteTextSignal.set(text);
  }
}
