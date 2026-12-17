import { TipoTransacao } from '../compartilhados/transacao.model';

export const calculador: Record<
  TipoTransacao,
  (valorTransacao: number, valor: number) => number
> = {
  [TipoTransacao.DEPOSITO]: (valorTransacao, valor) => valorTransacao + valor,
  [TipoTransacao.SAQUE]: (valorTransacao, valor) => valor - valorTransacao,
};
