import type { Extra, Mensalista, Pedido, Prato, Settings, Venda } from '../models/models';

export const defaultSettings: Settings = {
  nome: 'Cantinho do Sabor',
  endereco: 'Rua das Palmeiras, 210 — Centro',
  telefone: '(31) 99123-4567',
  corDestaque: '#c1502b',
};

export const extras: Extra[] = [
  { id: 'e1', nome: 'Ovo frito', preco: 3.5 },
  { id: 'e2', nome: 'Porção de arroz', preco: 4.0 },
  { id: 'e3', nome: 'Farofa', preco: 5.0 },
  { id: 'e4', nome: 'Salada extra', preco: 3.0 },
  { id: 'e5', nome: 'Feijão extra', preco: 3.5 },
  { id: 'e6', nome: 'Molho especial', preco: 2.5 },
];

/**
 * Pratos com os MESMOS dados do projeto Next.js original
 * (lib/mock-data.ts): mesmos ids, descrições, preços e URLs de imagem
 * do Unsplash — nada foi alterado aqui, com uma única exceção:
 *
 * O item "Mousse de Maracujá" (sb2) tinha uma foto de mousse de
 * chocolate (imagem claramente errada para o nome do prato). Essa
 * imagem, e só ela, foi trocada por uma foto real de mousse de
 * maracujá. Nome e descrição continuam exatamente como no original.
 */
export const pratosIniciais: Prato[] = [
  // Proteínas
  {
    id: 'p2',
    nome: 'Bife Acebolado',
    descricao: 'Bife bovino grelhado com cebola e alho, suculento e temperado',
    preco: 28.0,
    categoria: 'proteina',
    imagem: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    acompanhamentos: ['Arroz', 'Feijão', 'Farofa'],
    disponivel: true,
  },
  {
    id: 'p3',
    nome: 'Tilápia Grelhada',
    descricao: 'Filé de tilápia grelhado com limão e ervas frescas',
    preco: 16.5,
    categoria: 'proteina',
    imagem: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80',
    acompanhamentos: ['Arroz', 'Purê', 'Salada'],
    disponivel: true,
  },
  {
    id: 'p4',
    nome: 'Frango ao Molho Pardo',
    descricao: 'Frango caipira cozido em molho escuro com temperos tradicionais',
    preco: 14.0,
    categoria: 'proteina',
    imagem: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',
    acompanhamentos: ['Arroz', 'Angu', 'Couve'],
    disponivel: true,
  },
  {
    id: 'p5',
    nome: 'Costelinha Suína',
    descricao: 'Costelinha de porco assada com molho barbecue artesanal',
    preco: 18.0,
    categoria: 'proteina',
    imagem: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80',
    acompanhamentos: ['Arroz', 'Farofa', 'Vinagrete'],
    disponivel: false,
  },
  {
    id: 'p6',
    nome: 'Ovo de Vez',
    descricao: 'Ovo mexido com legumes salteados na manteiga',
    preco: 9.0,
    categoria: 'proteina',
    imagem: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=400&q=80',
    acompanhamentos: ['Arroz', 'Feijão'],
    disponivel: true,
  },
  // Carboidratos
  {
    id: 'c1',
    nome: 'Macarrão ao Sugo',
    descricao: 'Macarrão artesanal com molho de tomate fresco e manjericão',
    preco: 10.0,
    categoria: 'carboidrato',
    imagem: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
    acompanhamentos: ['Salada', 'Pão de alho'],
    disponivel: true,
  },
  // Grãos
  {
    id: 'g1',
    nome: 'Feijão Tropeiro',
    descricao: 'Feijão com bacon, linguiça, farinha e couve na chapa',
    preco: 13.5,
    categoria: 'graos',
    imagem: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80',
    acompanhamentos: ['Arroz', 'Ovo frito'],
    disponivel: true,
  },
  {
    id: 'g2',
    nome: 'Lentilha ao Curry',
    descricao: 'Lentilhas cozidas com curry suave, cúrcuma e leite de coco',
    preco: 11.0,
    categoria: 'graos',
    imagem: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
    acompanhamentos: ['Arroz integral'],
    disponivel: true,
  },
  // Saladas
  {
    id: 's1',
    nome: 'Salada Caesar',
    descricao: 'Alface romana, croutons, parmesão e molho caesar clássico',
    preco: 9.0,
    categoria: 'salada',
    imagem: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    acompanhamentos: [],
    disponivel: true,
  },
  {
    id: 's2',
    nome: 'Salada Tropical',
    descricao: 'Mix verde com manga, abacate, tomate e vinagrete de maracujá',
    preco: 10.5,
    categoria: 'salada',
    imagem: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    acompanhamentos: [],
    disponivel: true,
  },
  {
    id: 's3',
    nome: 'Salada de Grão de Bico',
    descricao: 'Grão de bico com tomate cereja, cebola roxa e salsinha',
    preco: 8.5,
    categoria: 'salada',
    imagem: 'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=400&q=80',
    acompanhamentos: [],
    disponivel: true,
  },
  // Bebidas
  {
    id: 'b1',
    nome: 'Suco de Laranja Natural',
    descricao: 'Suco de laranja espremido na hora, 400ml',
    preco: 6.0,
    categoria: 'bebida',
    imagem: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80',
    acompanhamentos: [],
    disponivel: true,
  },
  {
    id: 'b4',
    nome: 'Água Mineral',
    descricao: 'Água mineral sem gás 500ml',
    preco: 3.0,
    categoria: 'bebida',
    imagem: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80',
    acompanhamentos: [],
    disponivel: true,
  },
  // Sobremesas
  {
    id: 'sb2',
    nome: 'Mousse de Maracujá',
    descricao: 'Mousse de chocolate com cobertura cremosa e sabor intenso',
    preco: 8.0,
    categoria: 'sobremesa',
    // Única imagem substituída: a original (photo-1563805042-7684c019e1cb) era
    // claramente uma foto de mousse de chocolate, não de maracujá. Trocada por
    // uma foto real de mousse de maracujá (Wikimedia Commons, CC BY-SA).
    // Nome e descrição foram mantidos exatamente como no projeto original.
    imagem: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mousse_de_maracuj%C3%A1.jpg',
    acompanhamentos: [],
    disponivel: true,
  },
];

const pratoPorId = (id: string): Prato => pratosIniciais.find((p) => p.id === id)!;

export const pedidosIniciais: Pedido[] = [
  {
    id: 'ord1',
    numero: 1001,
    items: [
      { prato: pratoPorId('p2'), quantidade: 2, extras: [extras[0]], nota: 'Sem cebola' },
      { prato: pratoPorId('b4'), quantidade: 2, extras: [] },
    ],
    status: 'novo',
    tipo: 'avulso',
    total: 36.0,
    criadoEm: new Date('2024-07-07T11:30:00'),
    modoRecebimento: 'entrega',
    enderecoEntrega: 'Rua das Flores, 123 - Centro',
    formaPagamento: 'pix',
  },
  {
    id: 'ord2',
    numero: 1002,
    items: [
      { prato: pratoPorId('p2'), quantidade: 1, extras: [extras[2]], nota: '' },
      { prato: pratoPorId('g2'), quantidade: 1, extras: [] },
    ],
    status: 'preparo',
    tipo: 'mensalista',
    clienteNome: 'Maria Silva',
    total: 33.5,
    criadoEm: new Date('2024-07-07T11:15:00'),
    modoRecebimento: 'retirada',
    formaPagamento: 'mensalista',
  },
  {
    id: 'ord3',
    numero: 1003,
    items: [
      { prato: pratoPorId('p3'), quantidade: 1, extras: [] },
      { prato: pratoPorId('s2'), quantidade: 1, extras: [] },
    ],
    status: 'pronto',
    tipo: 'avulso',
    total: 25.5,
    criadoEm: new Date('2024-07-07T11:00:00'),
    modoRecebimento: 'no_local',
    formaPagamento: 'credito',
  },
  {
    id: 'ord4',
    numero: 1004,
    items: [{ prato: pratoPorId('p4'), quantidade: 1, extras: [extras[3]] }],
    status: 'entregue',
    tipo: 'mensalista',
    clienteNome: 'João Santos',
    total: 17.0,
    criadoEm: new Date('2024-07-07T10:45:00'),
    modoRecebimento: 'entrega',
    enderecoEntrega: 'Av. Brasil, 456 - Bairro Novo',
    formaPagamento: 'mensalista',
  },
  {
    id: 'ord5',
    numero: 1005,
    items: [
      { prato: pratoPorId('p6'), quantidade: 1, extras: [] },
      { prato: pratoPorId('b1'), quantidade: 1, extras: [] },
    ],
    status: 'novo',
    tipo: 'avulso',
    total: 19.0,
    criadoEm: new Date('2024-07-07T11:45:00'),
    modoRecebimento: 'retirada',
    formaPagamento: 'debito',
  },
];

export const mensalistasIniciais: Mensalista[] = [
  {
    id: 'm1',
    nome: 'Maria Silva',
    cpf: '123.456.789-00',
    email: 'maria.silva@email.com',
    telefone: '(31) 99999-1234',
    taxaMensal: 19.9,
    status: 'ativo',
    registroStatus: 'confirmado',
    criadoEm: new Date('2024-01-10'),
    totalGasto: 87.5,
  },
  {
    id: 'm2',
    nome: 'João Santos',
    cpf: '987.654.321-00',
    email: 'joao.santos@email.com',
    telefone: '(31) 99888-5678',
    taxaMensal: 19.9,
    status: 'ativo',
    registroStatus: 'confirmado',
    criadoEm: new Date('2024-02-15'),
    totalGasto: 63.0,
  },
  {
    id: 'm3',
    nome: 'Ana Costa',
    cpf: '456.789.123-00',
    email: 'ana.costa@email.com',
    telefone: '(31) 97777-9012',
    taxaMensal: 19.9,
    status: 'ativo',
    registroStatus: 'pendente',
    criadoEm: new Date('2024-03-20'),
    totalGasto: 41.0,
  },
  {
    id: 'm4',
    nome: 'Pedro Lima',
    cpf: '321.654.987-00',
    email: 'pedro.lima@email.com',
    telefone: '(31) 96666-3456',
    taxaMensal: 19.9,
    status: 'inativo',
    registroStatus: 'confirmado',
    criadoEm: new Date('2024-01-05'),
    totalGasto: 29.0,
  },
  {
    id: 'm5',
    nome: 'Carla Ferreira',
    cpf: '654.321.098-00',
    email: 'carla.ferreira@email.com',
    telefone: '(31) 95555-7890',
    taxaMensal: 19.9,
    status: 'ativo',
    registroStatus: 'confirmado',
    criadoEm: new Date('2024-04-01'),
    totalGasto: 102.5,
  },
];

export const vendasIniciais: Venda[] = [
  { id: 'v1', data: new Date('2024-07-01'), pratoNome: 'Frango Acebolado', quantidade: 8, total: 96.0, tipo: 'avulso' },
  { id: 'v2', data: new Date('2024-07-01'), pratoNome: 'Bife Acebolado', quantidade: 5, total: 75.0, tipo: 'mensalista' },
  { id: 'v3', data: new Date('2024-07-02'), pratoNome: 'Tilápia Grelhada', quantidade: 6, total: 99.0, tipo: 'avulso' },
  { id: 'v4', data: new Date('2024-07-02'), pratoNome: 'Frango Acebolado', quantidade: 10, total: 120.0, tipo: 'avulso' },
  { id: 'v5', data: new Date('2024-07-03'), pratoNome: 'Feijoada Completa', quantidade: 12, total: 264.0, tipo: 'mensalista' },
  { id: 'v6', data: new Date('2024-07-03'), pratoNome: 'Macarrão ao Sugo', quantidade: 7, total: 70.0, tipo: 'avulso' },
  { id: 'v7', data: new Date('2024-07-04'), pratoNome: 'Feijão Tropeiro', quantidade: 9, total: 121.5, tipo: 'avulso' },
  { id: 'v8', data: new Date('2024-07-04'), pratoNome: 'Bife Acebolado', quantidade: 4, total: 60.0, tipo: 'mensalista' },
  { id: 'v9', data: new Date('2024-07-05'), pratoNome: 'Frango Acebolado', quantidade: 11, total: 132.0, tipo: 'avulso' },
  { id: 'v10', data: new Date('2024-07-06'), pratoNome: 'Costelinha Suína', quantidade: 6, total: 108.0, tipo: 'avulso' },
  { id: 'v11', data: new Date('2024-07-06'), pratoNome: 'Tilápia Grelhada', quantidade: 8, total: 132.0, tipo: 'mensalista' },
  { id: 'v12', data: new Date('2024-07-07'), pratoNome: 'Frango Acebolado', quantidade: 7, total: 84.0, tipo: 'avulso' },
];
