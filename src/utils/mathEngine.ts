import type { MonteCarloDayPoint, MonteCarloResult, SimulationParams } from '../types';

export function normalCDF(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const prob =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - prob : prob;
}

export function calculateExtractionMetrics(p: SimulationParams) {
  const roundsPerVisit = p.hoursPerVisit * p.roundsPerHour;
  const handlePerVisit = roundsPerVisit * p.avgBet;
  const theoWinPerVisit = handlePerVisit * p.houseEdge;

  const monthlyHandle = handlePerVisit * p.visitsPerMonth;
  const monthlyTheoWin = theoWinPerVisit * p.visitsPerMonth;

  const effectivePromoCostPerVisit = p.freePlayPromo * 0.4 + p.compWholesaleCost;
  const monthlyReinvestmentCost = effectivePromoCostPerVisit * p.visitsPerMonth;

  const monthlyNGR = monthlyTheoWin - monthlyReinvestmentCost;
  const alphaRatio = monthlyTheoWin > 0 ? monthlyReinvestmentCost / monthlyTheoWin : 0;

  const totalRounds = Math.max(1, roundsPerVisit);
  const zScore = (-Math.sqrt(totalRounds) * p.houseEdge) / Math.max(0.1, p.volatility);
  const walkAwayWinProb = normalCDF(zScore);

  const perceivedMonthlyComps = (p.freePlayPromo + p.compPerceivedValue) * p.visitsPerMonth;
  const illusionGap = perceivedMonthlyComps - monthlyReinvestmentCost;

  return {
    roundsPerVisit,
    handlePerVisit,
    theoWinPerVisit,
    monthlyHandle,
    monthlyTheoWin,
    effectivePromoCostPerVisit,
    monthlyReinvestmentCost,
    monthlyNGR,
    alphaRatio,
    walkAwayWinProb,
    perceivedMonthlyComps,
    illusionGap,
  };
}

export function buildCashFlowInterceptionSeries(
  pattern: 'benefits_1_3' | 'mon_tue_salon' | 'biweekly_pay' | 'fixed_pension'
) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  return days.map((day) => {
    const dayOfWeek = (day - 1) % 7;
    let liquidity = 20;
    let promoDrop = 15;
    let tag = '';

    if (pattern === 'benefits_1_3') {
      if (day === 1 || day === 3) {
        liquidity = 98;
        promoDrop = 95;
        tag = day === 1 ? 'SSI / 1st Check' : 'SSDI / 3rd Check';
      } else if (day === 2 || day === 4) {
        liquidity = 75;
        promoDrop = 85;
      } else if (day === 10 || day === 17) {
        liquidity = 65;
        promoDrop = 70;
        tag = 'SSA Wed';
      } else {
        liquidity = Math.max(10, 45 - (day % 14) * 2.5);
        promoDrop = 25;
      }
    } else if (pattern === 'mon_tue_salon') {
      if (dayOfWeek === 0) {
        liquidity = 92;
        promoDrop = 95;
        tag = 'Mon Slow Salon';
      } else if (dayOfWeek === 1) {
        liquidity = 82;
        promoDrop = 90;
        tag = 'Tue Promo';
      } else if (dayOfWeek === 6) {
        liquidity = 95;
        promoDrop = 35;
        tag = 'Sun Tip Cash';
      } else {
        liquidity = 45;
        promoDrop = 30;
      }
    } else if (pattern === 'biweekly_pay') {
      if (day === 1 || day === 15) {
        liquidity = 95;
        promoDrop = 90;
        tag = 'Payday';
      } else if (day === 2 || day === 16) {
        liquidity = 80;
        promoDrop = 85;
      } else {
        liquidity = Math.max(15, 65 - ((day - 1) % 14) * 4);
        promoDrop = dayOfWeek === 4 ? 60 : 25;
      }
    } else {
      if (day === 1) {
        liquidity = 95;
        promoDrop = 92;
        tag = 'Pension Day';
      } else {
        liquidity = Math.max(20, 75 - day * 1.8);
        promoDrop = dayOfWeek === 2 || dayOfWeek === 4 ? 65 : 30;
      }
    }

    return {
      day,
      liquidity: Math.round(liquidity),
      promoDrop: Math.round(promoDrop),
      tag,
    };
  });
}

export function runMonteCarloTrapSimulation(
  p: SimulationParams,
  trials = 600
): MonteCarloResult {
  const days = 30;
  const visitInterval = Math.max(1, Math.floor(days / Math.max(1, p.visitsPerMonth)));
  const maxRoundsPerVisit = Math.max(10, Math.round(p.hoursPerVisit * p.roundsPerHour));

  const cumMatrix: number[][] = Array.from({ length: days }, () => new Array(trials).fill(0));

  let totalWinningDayGain = 0;
  let winningDayCount = 0;
  let totalLosingDayLoss = 0;
  let losingDayCount = 0;
  let bustedTrials = 0;

  for (let t = 0; t < trials; t++) {
    let cumCash = 0;
    let visitedCount = 0;
    let busted = false;

    for (let d = 0; d < days; d++) {
      const isVisitDay = d % visitInterval === 0 && visitedCount < p.visitsPerMonth;

      if (isVisitDay) {
        visitedCount++;
        let sessionNet = p.freePlayPromo * 0.85;
        const stopLoss = -p.dailyBankroll;
        const keepPlayingAfterGoal = Math.random() < 0.68;
        const extendedTarget = keepPlayingAfterGoal
          ? p.dailyProfitGoal * 2.1
          : p.dailyProfitGoal;

        for (let r = 0; r < maxRoundsPerVisit; r++) {
          const u1 = Math.max(1e-7, Math.random());
          const u2 = Math.random();
          const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

          const roundDelta = p.avgBet * (-p.houseEdge + p.volatility * z);
          sessionNet += roundDelta;

          if (sessionNet >= extendedTarget) {
            break;
          }
          if (sessionNet <= stopLoss) {
            sessionNet = stopLoss;
            break;
          }
        }

        const realCashDelta = sessionNet - p.freePlayPromo * 0.85;
        cumCash += realCashDelta;

        if (realCashDelta > 0) {
          totalWinningDayGain += realCashDelta;
          winningDayCount++;
        } else {
          totalLosingDayLoss += realCashDelta;
          losingDayCount++;
        }

        if (cumCash <= -p.dailyBankroll * 3) {
          busted = true;
        }
      }

      cumMatrix[d][t] = cumCash;
    }

    if (busted) bustedTrials++;
  }

  const points: MonteCarloDayPoint[] = [];
  for (let d = 0; d < days; d++) {
    const sorted = [...cumMatrix[d]].sort((a, b) => a - b);
    const p10 = sorted[Math.floor(trials * 0.1)];
    const median = sorted[Math.floor(trials * 0.5)];
    const p90 = sorted[Math.floor(trials * 0.9)];
    const winners = sorted.filter((v) => v > 0).length;

    points.push({
      day: d + 1,
      medianCumNet: Math.round(median),
      p10CumNet: Math.round(p10),
      p90CumNet: Math.round(p90),
      winDaysPct: Math.round((winners / trials) * 100),
    });
  }

  const lastPoint = points[points.length - 1];
  const totalPromoGiven = p.freePlayPromo * p.visitsPerMonth;

  return {
    points,
    finalMedianNet: lastPoint.medianCumNet,
    finalWinProbability: lastPoint.winDaysPct,
    avgWinningDayGain: winningDayCount > 0 ? Math.round(totalWinningDayGain / winningDayCount) : 0,
    avgLosingDayLoss: losingDayCount > 0 ? Math.round(totalLosingDayLoss / losingDayCount) : 0,
    bustRatePct: Math.round((bustedTrials / trials) * 100),
    totalPromoGiven: Math.round(totalPromoGiven),
    actualPlayerOutOfPocketLoss: Math.abs(Math.min(0, lastPoint.medianCumNet)),
  };
}
