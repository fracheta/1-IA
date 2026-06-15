import { Transaction, Goal, Budget, Mission } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't-1',
    description: 'Salário Principal Recorrente',
    value: 4500.00,
    date: '2026-06-05',
    category: 'Salário',
    type: 'receita',
    status: 'prevista',
    isRecurring: true,
    recurrenceInterval: 'mensal'
  },
  {
    id: 't-2',
    description: 'Aluguel + Condomínio',
    value: 1600.00,
    date: '2026-06-10',
    category: 'Moradia',
    type: 'despesa',
    status: 'prevista',
    isRecurring: true,
    recurrenceInterval: 'mensal'
  },
  {
    id: 't-3',
    description: 'Supermercado Mensal Novo',
    value: 450.00,
    date: '2026-06-02',
    category: 'Alimentação',
    type: 'despesa',
    status: 'realizada',
    isRecurring: false
  },
  {
    id: 't-4',
    description: 'iFood Sexta-Feira',
    value: 89.90,
    date: '2026-05-29',
    category: 'Alimentação',
    type: 'despesa',
    status: 'realizada',
    isRecurring: false
  },
  {
    id: 't-5',
    description: 'Uber para Escritório',
    value: 24.50,
    date: '2026-06-01',
    category: 'Transporte',
    type: 'despesa',
    status: 'realizada',
    isRecurring: false
  },
  {
    id: 't-6',
    description: 'Assinatura Netflix Premium',
    value: 55.90,
    date: '2026-06-15',
    category: 'Lazer',
    type: 'despesa',
    status: 'prevista',
    isRecurring: true,
    recurrenceInterval: 'mensal',
    isLeakage: true,
    leakageConfirmed: false
  },
  {
    id: 't-7',
    description: 'Spotify Family Shared',
    value: 34.90,
    date: '2026-06-20',
    category: 'Lazer',
    type: 'despesa',
    status: 'prevista',
    isRecurring: true,
    recurrenceInterval: 'mensal',
    isLeakage: true,
    leakageConfirmed: false
  },
  {
    id: 't-8',
    description: 'Tarifa Mensal Conta Prime',
    value: 29.90,
    date: '2026-06-01',
    category: 'Outros',
    type: 'despesa',
    status: 'realizada',
    isRecurring: true,
    recurrenceInterval: 'mensal',
    isLeakage: true,
    leakageConfirmed: false
  },
  {
    id: 't-9',
    description: 'Freelance Design Editorial',
    value: 1200.00,
    date: '2026-06-18',
    category: 'Salário',
    type: 'receita',
    status: 'prevista',
    isRecurring: false
  },
  {
    id: 't-10',
    description: 'Academia Mensalidade',
    value: 110.00,
    date: '2026-06-05',
    category: 'Saúde',
    type: 'despesa',
    status: 'prevista',
    isRecurring: true,
    recurrenceInterval: 'mensal'
  },
  {
    id: 't-11',
    description: 'Cinema e Janta',
    value: 120.00,
    date: '2026-05-30',
    category: 'Lazer',
    type: 'despesa',
    status: 'realizada',
    isRecurring: false
  }
];

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'g-1',
    name: 'Reserva de Emergência 3M',
    targetValue: 6000.00,
    currentValue: 3500.00,
    targetDate: '2026-09-30',
    type: 'emergência',
    trailId: 'trilha-reserva'
  },
  {
    id: 'g-2',
    name: 'Viagem para Floripa',
    targetValue: 2500.00,
    currentValue: 800.00,
    targetDate: '2026-11-15',
    type: 'viagem',
    trailId: 'trilha-viagem'
  },
  {
    id: 'g-3',
    name: 'Quitar Cartão de Crédito',
    targetValue: 1200.00,
    currentValue: 1200.00,
    targetDate: '2026-06-30',
    type: 'quitar dívida',
    trailId: 'trilha-cartao'
  }
];

export const INITIAL_BUDGETS: Budget[] = [
  {
    id: 'b-1',
    monthYear: '06/2026',
    category: 'Moradia',
    valuePlanned: 1600.00,
    valueSpent: 0.00,
    isLocked: true
  },
  {
    id: 'b-2',
    monthYear: '06/2026',
    category: 'Alimentação',
    valuePlanned: 800.00,
    valueSpent: 539.90
  },
  {
    id: 'b-3',
    monthYear: '06/2026',
    category: 'Lazer',
    valuePlanned: 400.00,
    valueSpent: 120.00
  },
  {
    id: 'b-4',
    monthYear: '06/2026',
    category: 'Transporte',
    valuePlanned: 250.00,
    valueSpent: 24.50
  },
  {
    id: 'b-5',
    monthYear: '06/2026',
    category: 'Saúde',
    valuePlanned: 200.00,
    valueSpent: 0.00
  },
  {
    id: 'b-6',
    monthYear: '06/2026',
    category: 'Shopping',
    valuePlanned: 300.00,
    valueSpent: 0.00
  }
];

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm-1',
    title: 'Desafio Marmita da Semana',
    description: 'Passe 3 dias sem delivery preparando sua própria comida.',
    points: 40,
    progress: 66,
    completed: false,
    category: 'Alimentação'
  },
  {
    id: 'm-2',
    title: 'Gasto Zero na Quinta',
    description: 'Fique uma quinta-feira inteira sem compras de impulso.',
    points: 25,
    progress: 100,
    completed: true,
    category: 'Lazer'
  },
  {
    id: 'm-3',
    title: 'Economista de Carrinhos',
    description: 'Evite corridas de aplicativo por 5 dias consecutivos usando transporte público.',
    points: 30,
    progress: 20,
    completed: false,
    category: 'Transporte'
  },
  {
    id: 'm-4',
    title: 'Detetive Financeiro',
    description: 'Encontre e revise todas as taxas e assinaturas invisíveis do mês.',
    points: 20,
    progress: 50,
    completed: false,
    category: 'Outros'
  }
];
