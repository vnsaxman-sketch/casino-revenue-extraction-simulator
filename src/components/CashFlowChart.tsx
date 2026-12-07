import type { FC } from 'react';
import { CalendarClock } from 'lucide-react';
import type { Language, PlayerSegment } from '../types';
import { buildCashFlowInterceptionSeries } from '../utils/mathEngine';

interface CashFlowChartProps {
  lang: Language;
  segment: PlayerSegment;
}

export const CashFlowChart: FC<CashFlowChartProps> = ({ lang, segment }) => {
  const series = buildCashFlowInterceptionSeries(segment.liquidityPattern);

  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2 text-teal-300 text-xs font-mono uppercase tracking-wider">
            <CalendarClock className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? 'Equation 3: Cash-Flow Interception Calendar  C(t) = k · ∂L(t)/∂t'
                : 'Phương Trình 3: Lịch Đón Đầu Dòng Tiền  C(t) = k · ∂L(t)/∂t'}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-100 mt-1">
            {lang === 'en'
              ? `30-Day Liquidity vs. Casino Promo Drop (${segment.name.en})`
              : `Biểu Đồ Tiền Mặt Người Chơi vs. Đợt Tung Khuyến Mãi (${segment.name.vi})`}
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-sky-400 inline-block" />
            <span className="text-slate-300">
              {lang === 'en' ? 'Player Cash Liquidity L(t)' : 'Tiền Mặt Người Chơi L(t)'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" />
            <span className="text-slate-300">
              {lang === 'en' ? 'Casino Free Play Drop C(t)' : 'Khuyến Mãi Tung Ra C(t)'}
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[680px]">
          <div className="h-44 flex items-end gap-1.5 px-2 pt-6 pb-2 bg-slate-950 rounded-xl border border-slate-800/80">
            {series.map((item) => (
              <div key={item.day} className="flex-1 flex flex-col items-center group relative">
                {item.tag && (
                  <span className="absolute -top-5 text-[9px] font-mono text-amber-300 whitespace-nowrap bg-slate-900 px-1 rounded border border-amber-500/30">
                    {item.tag}
                  </span>
                )}
                <div className="w-full flex items-end justify-center gap-0.5 h-32">
                  <div
                    style={{ height: `${item.liquidity}%` }}
                    className="w-1/2 bg-sky-400/85 rounded-t-sm transition-all"
                    title={`Day ${item.day} Liquidity: ${item.liquidity}%`}
                  />
                  <div
                    style={{ height: `${item.promoDrop}%` }}
                    className="w-1/2 bg-amber-400/90 rounded-t-sm transition-all"
                    title={`Day ${item.day} Promo Drop: ${item.promoDrop}%`}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-3 leading-relaxed">
        {lang === 'en'
          ? 'Notice how Free Play offers peak on the exact days this segment holds liquid cash (e.g., 1st/3rd of the month for SSDI/SSI checks, or Mondays/Tuesdays right after weekend salon cash tips). The casino intercepts the paycheck before rent and bills are paid.'
          : 'Quan sát cách các gói Free Play tăng vọt đúng vào những ngày nhóm này cầm tiền mặt (ví dụ: ngày 1 & 3 đầu tháng nhận tiền trợ cấp SSDI/SSI, hoặc thứ Hai/thứ Ba ngay sau khi thợ nail/tóc gom tiền tip cuối tuần). Casino đón đầu dòng tiền trước khi bạn kịp trả tiền nhà và hóa đơn.'}
      </p>
    </div>
  );
};
