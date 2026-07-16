import { Component, Input } from '@angular/core';
import type { Category } from '../../core/models/models';

/**
 * Cores 1:1 com o componente original `components/category-badge.tsx`
 * do projeto Next.js (que usava bg-red-100/text-red-700 etc. do
 * Tailwind) — mantidas aqui como badges simples e planas, sem
 * nenhum estilo adicional inventado.
 */
export const CATEGORY_META: Record<Category, { label: string; bg: string; fg: string }> = {
  proteina: { label: 'Proteína', bg: '#fee2e2', fg: '#b91c1c' },
  carboidrato: { label: 'Carboidrato', bg: '#fef3c7', fg: '#b45309' },
  graos: { label: 'Grãos', bg: '#ffedd5', fg: '#c2410c' },
  salada: { label: 'Salada', bg: '#dcfce7', fg: '#15803d' },
  bebida: { label: 'Bebida', bg: '#dbeafe', fg: '#1d4ed8' },
  sobremesa: { label: 'Sobremesa', bg: '#fce7f3', fg: '#be185d' },
};

export const CATEGORIES: { value: Category; label: string }[] = (
  Object.keys(CATEGORY_META) as Category[]
).map((value) => ({ value, label: CATEGORY_META[value].label }));

@Component({
  selector: 'app-category-badge',
  standalone: true,
  template: `
    <span class="badge" [style.background]="meta.bg" [style.color]="meta.fg">{{ meta.label }}</span>
  `,
  styles: [
    `
      .badge {
        display: inline-flex;
        align-items: center;
        border-radius: 999px;
        padding: 2px 10px;
        font-size: 11px;
        font-weight: 600;
        line-height: 1.6;
      }
    `,
  ],
})
export class CategoryBadgeComponent {
  @Input({ required: true }) category!: Category;

  get meta() {
    return CATEGORY_META[this.category];
  }
}
