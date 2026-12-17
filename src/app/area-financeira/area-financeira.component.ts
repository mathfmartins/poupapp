import { Component, computed, DebugElement, signal } from '@angular/core';
import { SaldoComponent } from './saldo/saldo.component';
import { TransacoesComponent } from './transacoes/transacoes.component';
import { ContasComponent } from './contas/contas.component';
import { Conta } from './compartilhados/conta.model';
import { Transacao, TipoTransacao } from './compartilhados/transacao.model';
import { calculador } from './utils/calcula-saldo';

@Component({
  selector: 'app-area-financeira',
  imports: [SaldoComponent, TransacoesComponent, ContasComponent],
  templateUrl: './area-financeira.component.html',
  styleUrl: './area-financeira.component.css',
})
export class AreaFinanceiraComponent {
  saldo = 0;

  contasComSaldoInicial = signal<Conta[]>([]);

  contas = computed(() => {
    return this.contasComSaldoInicial().map((conta) => {
      const saldoAtualizado = this.calculaSaldoAtualizado(conta);

      return {
        ...conta,
        saldo: saldoAtualizado,
      };
    });
  });

  calculaSaldoAtualizado(conta: Conta): number {
    return this.transacoes().reduce(
      (saldoAtual, transacao) =>
        calculador[transacao.tipo](transacao.valor, saldoAtual),
      conta.saldo,
    );
  }

  transacoes = signal<Transacao[]>([]);

  processaTransacao(transacao: Transacao) {
    this.transacoes.update((transacoesAtuais) => [
      transacao,
      ...transacoesAtuais,
    ]);
  }

  criaConta(conta: Conta) {
    this.contasComSaldoInicial.update((contasAtuais) => [
      conta,
      ...contasAtuais,
    ]);
  }
}
