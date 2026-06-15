export type TransactionType = 'receita' | 'despesa' | 'transferência';

export interface Transaction {
  id: string;
  description: string;
  value: number;
  date: string;
  category: string;
  type: TransactionType;
  status: 'prevista' | 'realizada';
  isRecurring: boolean;
  recurrenceInterval?: 'mensal' | 'semanal' | 'anual';
  memberId?: string; // For Family mode
  isLeakage?: boolean; // Unrecognized/invisible subscription
  leakageConfirmed?: boolean;
}

export type GoalType = 'emergência' | 'viagem' | 'quitar dívida' | 'outro';

export interface Goal {
  id: string;
  name: string;
  targetValue: number;
  currentValue: number;
  targetDate: string;
  type: GoalType;
  trailId?: string;
  pointsAwarded?: boolean;
}

export interface Budget {
  id: string;
  monthYear: string; // e.g., "06/2026"
  category: string;
  valuePlanned: number;
  valueSpent: number;
  isLocked?: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  progress: number; // 0 to 100
  completed: boolean;
  category: string;
}

export interface FamilyGroup {
  id: string;
  name: string;
  members: {
    id: string;
    name: string;
    avatar: string;
    color: string;
    shareAccount: boolean;
  }[];
  sharedGoals: string[]; // Goal IDs
  anonymousTracking: boolean; // if true, hide individual logs, show aggregate progress
}

export interface AISuggestion {
  tips: string[];
  leakagesDetected: {
    name: string;
    cost: number;
    description: string;
    yearlyImpact: number;
  }[];
  customMissions: {
    title: string;
    description: string;
    points: number;
    category: string;
  }[];
}
