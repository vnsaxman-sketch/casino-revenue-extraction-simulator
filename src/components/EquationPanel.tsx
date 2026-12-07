import type { FC } from 'react';
import { Calculator, TrendingDown, Gift, AlertTriangle } from 'lucide-react';
import type { Language, SimulationParams } from '../types';
import { calculateExtractionMetrics } from '../utils/mathEngine';

interface EquationPanelProps {
  lang: Language;
  params: SimulationParams;
}

export const EquationPanel: FC<EquationPanelProps> = ({ lang, params }) => {
  const m = calculateExtractionMetrics(params);
  const alphaPct = (m.alphaRatio * 100).toFixed(1);
  const isHealthyForCasino = m.alphaRatio <= 0.32 && m.monthlyNGR > 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{lang === 'en' ? 'Monthly Theoretical Loss' : 'Thua Lý Thuyết / Tháng'}</span>
            <Calculator className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-slate-100 font-mono">
            ${m.monthlyTheoWin.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {lang === 'en'
              ? `Handle: $${m.monthlyHandle.toLocaleString()} wagered`
              : `Tổng vòng cược: $${m.monthlyHandle.toLocaleString()}`}
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{lang === 'en' ? 'Casino Net Extraction (NGR)' : 'Lợi Nhuận Ròng Casino Thu'}</span>
            <TrendingDown className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-rose-400 font-mono">
            +${m.monthlyNGR.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {lang === 'en'
              ? `After $${m.monthlyReinvestmentCost.toFixed(0)} actual promo cost`
              : `Sau khi trừ $${m.monthlyReinvestmentCost.toFixed(0)} chi phí quà/FP`}
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{lang === 'en' ? 'Reinvestment Ratio (α)' : 'Tỷ Lệ Tái Đầu Tư (α)'}</span>
            <Gift className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-amber-300 font-mono">{alphaPct}%</span>
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                isHealthyForCasino
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}
            >
              {isHealthyForCasino
                ? lang === 'en'
                  ? 'Target 15–30%'
                  : 'Chuẩn 15–30%'
                : lang === 'en'
                ? 'Over-comped'
                : 'Quà hơi cao'}
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {lang === 'en'
              ? `Player sees $${m.perceivedMonthlyComps.toFixed(0)} in "freebies"`
              : `Người chơi tưởng nhận $${m.perceivedMonthlyComps.toFixed(0)} tiền quà`}
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{lang === 'en' ? 'Single-Visit Walk-Away Win %' : 'Xác Suất Thắng Ra Về / Lần'}</span>
            <AlertTriangle className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-sky-300 font-mono">
            {(m.walkAwayWinProb * 100).toFixed(1)}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {lang === 'en'
              ? `Across ${m.roundsPerVisit.toFixed(0)} rounds/visit`
              : `Sau ${m.roundsPerVisit.toFixed(0)} ván mỗi lần đến`}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-5">
          <h3 className="text-sm font-bold text-teal-300 uppercase tracking-wider mb-3">
            {lang === 'en'
              ? 'Equation 1: Net Gaming Revenue Extraction (NGR)'
              : 'Phương Trình 1: Tối Ưu Hóa Lợi Nhuận Ròng (NGR)'}
          </h3>
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs md:text-sm text-slate-200 overflow-x-auto">
            NGR = Σ (H_d × B_d × R_d × E) − Σ C_d
            <div className="text-teal-400 mt-2">
              = ({params.visitsPerMonth} × {params.hoursPerVisit}h × ${params.avgBet} × {params.roundsPerHour} ×{' '}
              {(params.houseEdge * 100).toFixed(2)}%) − ${m.monthlyReinvestmentCost.toFixed(0)} ={' '}
              <span className="font-bold text-white">${m.monthlyNGR.toFixed(0)}/mo</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Casinos cap promotional giveaways C_d ≤ α · Theo (where 0.15 ≤ α ≤ 0.30). Giving you $25–$50 Free Play buys 3–4 hours of high-speed rounds (H_d × R_d), guaranteeing house extraction.'
              : 'Casino khống chế chi phí quà tặng C_d ≤ α · Theo (0.15 ≤ α ≤ 0.30). Tặng bạn $25–$50 Free Play thực chất là mua 3–4 giờ ngồi bấm máy/đặt cược tốc độ cao (H_d × R_d).'}
          </p>
        </div>

        <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-5">
          <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-3">
            {lang === 'en'
              ? 'Equation 2: Walk-Away Decay & Comp Illusion'
              : 'Phương Trình 2: Suy Giảm Xác Suất Thắng & Ảo Giác Quà Tặng'}
          </h3>
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs md:text-sm text-slate-200 overflow-x-auto">
            P_walk(N) = Φ( −(E / σ) · √N )
            <div className="text-amber-300 mt-2">
              N = {m.roundsPerVisit.toFixed(0)} rounds ⇒ Z = −
              {((params.houseEdge / params.volatility) * Math.sqrt(m.roundsPerVisit)).toFixed(2)} ⇒ P_walk ={' '}
              <span className="font-bold text-white">{(m.walkAwayWinProb * 100).toFixed(1)}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3 leading-relaxed">
            {lang === 'en'
              ? `Illusion Gap: You feel you received $${m.perceivedMonthlyComps.toFixed(0)} in Free Play & meals, while the casino's true wholesale cost was only $${m.monthlyReinvestmentCost.toFixed(0)} (saving them $${m.illusionGap.toFixed(0)}).`
              : `Khoảng Cách Ảo Giác: Bạn cảm thấy nhận được $${m.perceivedMonthlyComps.toFixed(0)} tiền quà & ăn uống, nhưng giá vốn thực của casino chỉ tốn $${m.monthlyReinvestmentCost.toFixed(0)}.`}
          </p>
        </div>
      </div>
    </div>
  );
};
