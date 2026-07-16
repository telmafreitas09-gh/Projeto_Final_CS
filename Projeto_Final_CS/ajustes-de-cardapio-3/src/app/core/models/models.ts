export type UserRole = 'guest' | 'mensalista' | 'admin';

export type Category = 'proteina' | 'carboidrato' | 'graos' | 'salada' | 'bebida' | 'sobremesa';

export interface Prato {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: Category;
  imagem: string;
  acompanhamentos: string[];
  disponivel: boolean;
}

export interface Extra {
  id: string;
  nome: string;
  preco: number;
}

export interface CartItem {
  prato: Prato;
  quantidade: number;
  extras: Extra[];
  nota?: string;
}

export type PedidoStatus = 'novo' | 'preparo' | 'pronto' | 'entregue';
export type ModoRecebimento = 'entrega' | 'retirada' | 'no_local';
export type FormaPagamento = 'pix' | 'credito' | 'debito' | 'dinheiro' | 'mensalista';

export interface Pedido {
  id: string;
  numero: number;
  items: CartItem[];
  status: PedidoStatus;
  tipo: 'avulso' | 'mensalista';
  clienteNome?: string;
  total: number;
  criadoEm: Date;
  modoRecebimento: ModoRecebimento;
  enderecoEntrega?: string;
  formaPagamento: FormaPagamento;
}

export interface Mensalista {
  id: string;
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  senha?: string;
  taxaMensal: number;
  status: 'ativo' | 'inativo';
  registroStatus: 'confirmado' | 'pendente';
  criadoEm: Date;
  totalGasto: number;
}

export interface Venda {
  id: string;
  data: Date;
  pratoNome: string;
  quantidade: number;
  total: number;
  tipo: 'avulso' | 'mensalista';
}

export interface Settings {
  nome: string;
  endereco: string;
  telefone: string;
  corDestaque: string;
}

export interface AuthUser {
  role: UserRole;
  nome: string;
  email: string;
  mensalistaId?: string;
}
