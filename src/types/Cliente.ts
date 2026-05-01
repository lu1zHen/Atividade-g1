/*
Esta interface define a estrutura de um cliente.
Ela ajuda o TypeScript a garantir segurança e organização dos dados.
*/

export interface Cliente {
  id?: number;
  nome: string;
  email: string;
  idade: number;
  tipoCliente: string;
  status: string;
  dataNascimento: string;
  interesses: string[];
  observacoes: string;
}