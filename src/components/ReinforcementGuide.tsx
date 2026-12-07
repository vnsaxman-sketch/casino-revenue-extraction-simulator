import type { FC } from 'react';
import { ShieldCheck, Layers } from 'lucide-react';
import type { Language, PlayerSegment } from '../types';

interface ReinforcementGuideProps {
  lang: Language;
  selectedSegment: PlayerSegment;
}

const FIVE_STEPS = [
  {
    step: '01',
    title: {
      en: 'Synchronized Cash-Flow Interception',
      vi: 'Đón Đầu Lịch Nhận Tiền Mặt',
    },
    tactic: {
      en: 'Casinos split weekly Free Play into 2–3 day windows (e.g., Mon–Tue, Wed–Thu) matching SSDI/SSI deposit dates (1st & 3rd) or slow salon weekdays.',
      vi: 'Casino chia nhỏ Free Play theo khung 2–3 ngày (Thứ 2–3, Thứ 4–5) khớp đúng ngày lãnh tiền SSDI/SSI (mùng 1 & mùng 3) hoặc ngày tiệm nail/tóc vắng khách.',
    },
    psychology: {
      en: 'Frames gambling as a "substitute workday" before rent and bills are paid.',
      vi: 'Đánh lừa não bộ rằng đi sòng bạc là "đi làm bù ngày vắng khách" trước khi kịp trả hóa đơn.',
    },
  },
  {
    step: '02',
    title: {
      en: 'Variable Ratio Reinforcement ("Small Profit Hook")',
      vi: 'Củng Cố Tỷ Lệ Biến Thiên ("Mồi Lợi Nhuận Nhỏ")',
    },
    tactic: {
      en: 'Combines low-volatility Match Play with frequent $25–$100 mystery hot-seat bonuses.',
      vi: 'Kết hợp phiếu Match Play dễ thắng nhỏ với các giải thưởng nóng $25–$100 mỗi 30 phút.',
    },
    psychology: {
      en: 'Convinces the player the casino is a reliable ATM; House Money Effect keeps them betting until variance takes it back.',
      vi: 'Khiến người chơi tin casino là cây ATM dễ rút; hiệu ứng "tiền thắng của nhà cái" giữ họ ngồi lại cho đến khi thua sạch.',
    },
  },
  {
    step: '03',
    title: {
      en: 'Micro-Comps to Erase Financial Guilt',
      vi: 'Quà Nhỏ & Bữa Ăn Miễn Phí Xóa Cảm Giác Tội Lỗi',
    },
    tactic: {
      en: 'Weekly rice cookers, blankets, gas cards, and free buffets costing the casino $8–$15 wholesale.',
      vi: 'Tặng nồi cơm điện, chăn mền, thẻ xăng và buffet miễn phí (giá vốn casino chỉ tốn $8–$15).',
    },
    psychology: {
      en: 'Allows budget-conscious 50–67 year olds to rationalize a $150 loss as "breaking even because I got dinner and a gift."',
      vi: 'Giúp người tuổi 50–67 tiết kiệm tự trấn an khi thua $150 rằng "coi như huề vốn vì được ăn miễn phí và có quà mang về".',
    },
  },
  {
    step: '04',
    title: {
      en: 'Illusion of Control & Skill Architecture',
      vi: 'Kiến Trúc Ảo Giác Kiểm Soát & Kỹ Năng',
    },
    tactic: {
      en: 'Electronic Baccarat scoreboards (Big Road / Bead Plate) and near-miss slot reels.',
      vi: 'Bảng điện tử soi cầu Baccarat (Big Road / Bead Plate) và máy slot thiết kế suýt trúng jackpot.',
    },
    psychology: {
      en: 'Tricks hardworking freelancers and pre-retirees into thinking pattern-watching turns a negative-EV game into skilled labor.',
      vi: 'Đánh lừa người lao động chăm chỉ rằng việc soi cầu hoặc chọn máy giúp biến trò chơi thua toán học (-EV) thành công việc có kỹ năng.',
    },
  },
  {
    step: '05',
    title: {
      en: 'Tier-Expiration Anxiety & Social Belonging',
      vi: 'Nỗi Sợ Rớt Hạng Thẻ & Sự Công Nhận Xã Hội',
    },
    tactic: {
      en: 'Gold/Platinum tier countdown timers, VIP lounge access, and warm host greetings.',
      vi: 'Đồng hồ đếm ngược giữ hạng thẻ Gold/Platinum, phòng chờ VIP và nhân viên chào hỏi niềm nở.',
    },
    psychology: {
      en: 'Turns gambling into an obligation to protect status and social warmth, even during weeks with zero spare cash.',
      vi: 'Biến việc đánh bạc thành nghĩa vụ để giữ sĩ diện hạng thẻ và sự quan tâm, ngay cả trong tuần không có tiền dư.',
    },
  },
];

export const ReinforcementGuide: FC<ReinforcementGuideProps> = ({
  lang,
  selectedSegment,
}) => {
  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-teal-500/10 border border-teal-500/30 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-teal-400/20 text-teal-300 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-teal-300">
              {lang === 'en'
                ? `Self-Protection Protocol for ${selectedSegment.name.en}`
                : `Khuyến Nghị Phòng Vệ Cho ${selectedSegment.name.vi}`}
            </div>
            <p className="text-sm text-slate-100 font-medium mt-1">
              {selectedSegment.counterMeasure[lang]}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
        <div className="flex items-center gap-2 text-slate-200 font-bold text-base mb-4">
          <Layers className="w-5 h-5 text-teal-400" />
          <span>
            {lang === 'en'
              ? 'Step-by-Step Casino Behavioral Reinforcement Playbook'
              : 'Quy Trình 5 Bước Tâm Lý Giữ Chân Người Chơi Của Casino'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FIVE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-teal-400/15 text-teal-300 border border-teal-400/30">
                    STEP {item.step}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-100 mb-2">{item.title[lang]}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">{item.tactic[lang]}</p>
              </div>
              <div className="pt-2.5 border-t border-slate-800/80 text-xs text-amber-300/90 leading-relaxed">
                <strong>{lang === 'en' ? 'Psychological Hook: ' : 'Bẫy Tâm Lý: '}</strong>
                {item.psychology[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
