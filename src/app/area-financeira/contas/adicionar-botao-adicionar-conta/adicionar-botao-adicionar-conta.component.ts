import { Component, output, signal } from '@angular/core';
import { BotaoComponent } from '../../../compartilhados/botao/botao.component';
import { ModalComponent } from '../../../compartilhados/modal/modal.component';
import { FormsModule } from '@angular/forms';
import { Conta } from '../../compartilhados/conta.model';

@Component({
  selector: 'app-adicionar-botao-adicionar-conta',
  imports: [BotaoComponent, ModalComponent, FormsModule],
  templateUrl: './adicionar-botao-adicionar-conta.component.html',
  styleUrl: './adicionar-botao-adicionar-conta.component.css',
})
export class AdicionarBotaoAdicionarContaComponent {
  open = signal(false);
  conta = output<Conta>();
  templateDrivenForm = {
    nome: '',
    saldoInicial: '',
  };

  submit() {
    const novaConta = new Conta(
      this.templateDrivenForm.nome,
      Number(this.templateDrivenForm.saldoInicial),
    );

    this.conta.emit(novaConta);
    this.open.set(false);
  }

  openModal() {
    this.open.set(true);
  }
}
