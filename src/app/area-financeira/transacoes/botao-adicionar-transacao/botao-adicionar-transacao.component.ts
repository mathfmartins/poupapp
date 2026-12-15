import { afterRender, Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BotaoComponent } from '../../../compartilhados/botao/botao.component';
import { ModalComponent } from '../../../compartilhados/modal/modal.component';
import { TipoTransacao, Transacao } from '../../compartilhados/transacao.model';
import { Conta } from '../../compartilhados/conta.model';

@Component({
  selector: 'app-botao-adicionar-transacao',
  imports: [BotaoComponent, FormsModule, ModalComponent],
  templateUrl: './botao-adicionar-transacao.component.html',
  styleUrl: './botao-adicionar-transacao.component.css',
})
export class BotaoAdicionarTransacaoComponent {
  open = signal(false);
  templateDrivenForm = {
    nome: '',
    tipo: '',
    valor: '',
    data: '',
    conta: '',
  };
  contas = input.required<Conta[]>();
  transacaoCriada = output<Transacao>();

  openModal(): void {
    this.open.set(true);
  }

  openDatePicker(event: MouseEvent): void {
    const input = event.currentTarget as HTMLInputElement;
    if (typeof input.showPicker === 'function') {
      input.showPicker();
    }
  }

  preventDateTyping(event: KeyboardEvent): void {
    if (event.key !== 'Tab' && event.key !== 'Escape') {
      event.preventDefault();
    }
  }

  submit() {
    const newTransfer = new Transacao(
      this.templateDrivenForm.nome,
      this.templateDrivenForm.tipo as TipoTransacao,
      Number(this.templateDrivenForm.valor),
      this.templateDrivenForm.data,
      this.templateDrivenForm.conta,
    );
    this.transacaoCriada.emit(newTransfer);
    this.open.set(false);
  }
}
