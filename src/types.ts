export type Language = 'en' | 'vi';

export type SegmentId =
  | 'age_50_67'
  | 'bill_payers'
  | 'benefits_ssdi'
  | 'service_cash'
  | 'pre_retirees'
  | 'lonely_joy';

export interface PlayerSegment {
  id: SegmentId;
  code: string;
  name: { en: string; vi: string };
  shareLabel: string;
  driver: { en: string; vi: string };
  trigger: { en: string; vi: string };
  liquidityPattern: 'benefits_1_3' | 'mon_tue_salon' | 'biweekly_pay' | 'fixed_pension';
  defaults: {
    visitsPerMonth: number;
    hoursPerVisit: number;
    avgBet: number;
    roundsPerHour: number;
    houseEdge: number; // decimal e.g. 0.0106 or 0.08
    volatility: number; // std dev per round in bet units
    dailyBankroll: number;
    dailyProfitGoal: number;
    freePlayPromo: number;
    compWholesaleCost: number;
    compPerceivedValue: number;
  };
  counterMeasure: { en: string; vi: string };
}

export interface SimulationParams {
  visitsPerMonth: number;
  hoursPerVisit: number;
  avgBet: number;
  roundsPerHour: number;
  houseEdge: number;
  volatility: number;
  dailyBankroll: number;
  dailyProfitGoal: number;
  freePlayPromo: number;
  compWholesaleCost: number;
  compPerceivedValue: number;
}

export interface MonteCarloDayPoint {
  day: number;
  medianCumNet: number;
  p10CumNet: number;
  p90CumNet: number;
  winDaysPct: number;
}

export interface MonteCarloResult {
  points: MonteCarloDayPoint[];
  finalMedianNet: number;
  finalWinProbability: number;
  avgWinningDayGain: number;
  avgLosingDayLoss: number;
  bustRatePct: number;
  totalPromoGiven: number;
  actualPlayerOutOfPocketLoss: number;
}
