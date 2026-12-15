import { Component, input, output } from '@angular/core';
import { TransacaoComponent } from './transacao/transacao.component';
import { Transacao } from '../compartilhados/transacao.model';
import { BotaoComponent } from '../../compartilhados/botao/botao.component';
import { CardComponent } from '../compartilhados/card/card.component';
import { BotaoAdicionarTransacaoComponent } from './botao-adicionar-transacao/botao-adicionar-transacao.component';

@Component({
  selector: 'app-transacoes',
  imports: [
    TransacaoComponent,
    BotaoAdicionarTransacaoComponent,
    CardComponent,
    BotaoAdicionarTransacaoComponent,
  ],
  templateUrl: './transacoes.component.html',
  styleUrl: './transacoes.component.css',
})
export class TransacoesComponent {
  transacaoCriada = output<Transacao>();

  transacoes = input.required<Transacao[]>();
}
