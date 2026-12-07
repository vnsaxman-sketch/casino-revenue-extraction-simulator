import { useMemo, type FC } from 'react';
import { Activity, RefreshCw, AlertOctagon } from 'lucide-react';
import type { Language, SimulationParams } from '../types';
import { runMonteCarloTrapSimulation } from '../utils/mathEngine';

interface MonteCarloLabProps {
  lang: Language;
  params: SimulationParams;
  seedKey: number;
  onRerun: () => void;
}

export const MonteCarloLab: FC<MonteCarloLabProps> = ({
  lang,
  params,
  seedKey,
  onRerun,
}) => {
  const result = useMemo(() => {
    void seedKey;
    return runMonteCarloTrapSimulation(params, 600);
  }, [params, seedKey]);

  const width = 760;
  const height = 240;
  const padL = 56;
  const padR = 20;
  const padT = 20;
  const padB = 30;

  const allVals = result.points.flatMap((pt) => [pt.p10CumNet, pt.p90CumNet, 0]);
  const minY = Math.min(-200, ...allVals);
  const maxY = Math.max(200, ...allVals);
  const rangeY = Math.max(1, maxY - minY);

  const toX = (day: number) =>
    padL + ((day - 1) / 29) * (width - padL - padR);
  const toY = (val: number) =>
    padT + ((maxY - val) / rangeY) * (height - padT - padB);

  const zeroY = toY(0);

  const buildPath = (accessor: (pt: typeof result.points[0]) => number) =>
    result.points
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.day).toFixed(1)} ${toY(accessor(pt)).toFixed(1)}`)
      .join(' ');

  const medianPath = buildPath((p) => p.medianCumNet);
  const p90Path = buildPath((p) => p.p90CumNet);
  const p10Path = buildPath((p) => p.p10CumNet);

  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-rose-400 text-xs font-mono uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? 'Monte Carlo Simulation (600 Players × 30 Days)'
                : 'Mô Phỏng Monte Carlo (600 Người Chơi × 30 Ngày)'}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-100 mt-1">
            {lang === 'en'
              ? `Why Chasing a "$${params.dailyProfitGoal}/Day Small Profit" Fails Over 30 Days`
              : `Tại Sao Mục Tiêu "Kiếm Lời Nhỏ $${params.dailyProfitGoal}/Ngày" Thất Bại Sau 30 Ngày`}
          </h3>
        </div>

        <button
          onClick={onRerun}
          className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 self-start cursor-pointer transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Re-Simulate 600 Players' : 'Chạy Lại 600 Người'}</span>
        </button>
      </div>

      <div className="bg-slate-950 rounded-xl border border-slate-800 p-3 overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[600px] h-auto">
          <line
            x1={padL}
            y1={zeroY}
            x2={width - padR}
            y2={zeroY}
            stroke="#64748b"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <text x={8} y={zeroY + 4} fill="#94a3b8" fontSize="11" fontFamily="monospace">
            $0 (Even)
          </text>

          <text x={8} y={padT + 8} fill="#34d399" fontSize="11" fontFamily="monospace">
            +${maxY.toFixed(0)}
          </text>
          <text x={8} y={height - padB} fill="#fb7185" fontSize="11" fontFamily="monospace">
            -${Math.abs(minY).toFixed(0)}
          </text>

          <path d={p90Path} fill="none" stroke="#34d399" strokeWidth="1.8" strokeOpacity="0.65" />
          <path d={p10Path} fill="none" stroke="#fb7185" strokeWidth="1.8" strokeOpacity="0.65" />
          <path d={medianPath} fill="none" stroke="#2dd4bf" strokeWidth="3" />

          {[1, 5, 10, 15, 20, 25, 30].map((d) => (
            <text
              key={d}
              x={toX(d) - 8}
              y={height - 8}
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
            >
              D{d}
            </text>
          ))}
        </svg>

        <div className="flex flex-wrap items-center gap-5 px-2 pt-2 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-teal-400 inline-block" />
            {lang === 'en' ? 'Median Player Cumulative Net' : 'Lãi/Lỗ Trung Bình Người Chơi'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-emerald-400 inline-block" />
            {lang === 'en' ? 'Top 10% Lucky Variance' : 'Top 10% May Mắn Ngắn Hạn'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-rose-400 inline-block" />
            {lang === 'en' ? 'Bottom 10% Bust Trajectory' : 'Nhóm 10% Cháy Túi Nhanh'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
          <div className="text-xs text-slate-400">
            {lang === 'en' ? 'Day-30 Median Net Result' : 'Kết Quả Ròng Sau 30 Ngày'}
          </div>
          <div
            className={`text-xl font-bold font-mono mt-1 ${
              result.finalMedianNet >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {result.finalMedianNet >= 0
              ? `+$${result.finalMedianNet}`
              : `-$${Math.abs(result.finalMedianNet)}`}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {lang === 'en'
              ? `Despite $${result.totalPromoGiven} Free Play given`
              : `Dù đã nhận $${result.totalPromoGiven} Free Play`}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
          <div className="text-xs text-slate-400">
            {lang === 'en' ? '% Still Profitable at Day 30' : '% Còn Lời Sau 30 Ngày'}
          </div>
          <div className="text-xl font-bold font-mono text-amber-300 mt-1">
            {result.finalWinProbability}%
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {lang === 'en'
              ? `${100 - result.finalWinProbability}% end the month in loss`
              : `${100 - result.finalWinProbability}% kết thúc tháng thua lỗ`}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
          <div className="text-xs text-slate-400">
            {lang === 'en' ? 'Win Day vs. Loss Day Asymmetry' : 'Bất Đối Xứng Ngày Thắng vs. Thua'}
          </div>
          <div className="text-sm font-bold font-mono mt-1.5">
            <span className="text-emerald-400">+${result.avgWinningDayGain}</span>
            <span className="text-slate-500 mx-1.5">/</span>
            <span className="text-rose-400">-${Math.abs(result.avgLosingDayLoss)}</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {lang === 'en'
              ? 'Small wins vs. full bankroll wipeouts'
              : 'Thắng nhỏ lẻ nhưng thua sạch vốn ngày'}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
          <div className="text-xs text-slate-400">
            {lang === 'en' ? 'Severe Drawdown Risk (≥3x Buy-in)' : 'Rủi Ro Thâm Hụt Nặng (≥3x Vốn)'}
          </div>
          <div className="text-xl font-bold font-mono text-rose-400 mt-1">
            {result.bustRatePct}%
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {lang === 'en' ? 'Triggered by loss chasing' : 'Do tâm lý gỡ gạc khi thua'}
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200/90">
        <AlertOctagon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          {lang === 'en' ? (
            <>
              <strong>The Asymmetric Trap:</strong> Players aiming for a small daily profit (+${params.dailyProfitGoal}
              ) experience many small winning visits early on (fueled by Free Play). However, one bad variance session
              wipes out 4–5 days of small wins, triggering Loss Chasing and eroding living expenses.
            </>
          ) : (
            <>
              <strong>Cái Bẫy Bất Đối Xứng:</strong> Người chơi đặt mục tiêu thắng nhỏ (+${params.dailyProfitGoal}/ngày)
              thường thắng lắt nhắt vài ngày đầu nhờ tiền Free Play mồi. Nhưng chỉ cần một ngày gặp dây đen, toàn bộ
              tiền lời của 4–5 ngày trước bị quét sạch, kích hoạt tâm lý gỡ gạc và ăn vào tiền sinh hoạt.
            </>
          )}
        </div>
      </div>
    </div>
  );
};
