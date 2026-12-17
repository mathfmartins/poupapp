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

  saldoInicial = computed(() => {
    return this.contas().reduce((acc, conta) => {
      if (conta.saldo < 0) {
        acc -= conta.saldo;
      } else {
        acc += conta.saldo;
      }
      return acc;
    }, 0);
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
