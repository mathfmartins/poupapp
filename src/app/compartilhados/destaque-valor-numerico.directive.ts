import { afterRender, Directive, ElementRef, input } from '@angular/core';

@Directive({
  selector: '[appDestaqueValorNumerico]',
})
export class DestaqueValorNumericoDirective {
  appDestaqueValorNumerico = input.required<number>();
  constructor(el: ElementRef<HTMLElement>) {
    afterRender(() => {
      if (this.appDestaqueValorNumerico() > 0) {
        el.nativeElement.style.color = 'var(--destaque-receita)';
      } else {
        el.nativeElement.style.color = 'var(--destaque-despesa)';
      }
    });
  }
}
