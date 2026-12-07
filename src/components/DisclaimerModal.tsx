import type { FC } from 'react';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import type { Language } from '../types';

interface DisclaimerModalProps {
  lang: Language;
  onAcknowledge: () => void;
}

export const DisclaimerModal: FC<DisclaimerModalProps> = ({ lang, onAcknowledge }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4">
      <div className="max-w-xl w-full rounded-2xl border border-amber-500/40 bg-slate-900 p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-3 text-amber-400 mb-4">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-300/80">
              {lang === 'en' ? 'Analytical & Consumer Protection Notice' : 'Cảnh Báo Phân Tích & Bảo Vệ Người Chơi'}
            </span>
            <h2 className="text-xl font-bold text-slate-100">
              {lang === 'en'
                ? 'Mathematical Reality of Casino Retention Models'
                : 'Sự Thật Toán Học Đằng Sau Chiến Lược Giữ Chân Của Casino'}
            </h2>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-300 leading-relaxed mb-6">
          {lang === 'en' ? (
            <>
              <p>
                This analytical simulator models the exact{' '}
                <strong className="text-teal-300">Net Gaming Revenue (NGR)</strong> and{' '}
                <strong className="text-teal-300">Behavioral Reinforcement</strong> equations casinos use to
                target vulnerable income segments (ages 50–67, benefit recipients, cash-tip workers, and pre-retirees).
              </p>
              <p className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-amber-200/90">
                <strong>Key Takeaway:</strong> Small promotional wins, Free Play, and free meals are mathematically
                calibrated at <strong>15%–30% of your Theoretical Loss</strong>. They are designed to extend your hours
                at the machine or table until the House Edge erodes your principal bankroll.
              </p>
            </>
          ) : (
            <>
              <p>
                Phần mềm này mô phỏng chính xác các phương trình{' '}
                <strong className="text-teal-300">Tối Ưu Hóa Doanh Thu (NGR)</strong> và{' '}
                <strong className="text-teal-300">Tâm Lý Củng Cố Hành Vi</strong> mà casino dùng để nhắm vào nhóm người
                đến sòng bạc với mục đích kiếm tiền trang trải cuộc sống.
              </p>
              <p className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-amber-200/90">
                <strong>Lưu Ý Quan Trọng:</strong> Những khoản thắng nhỏ ban đầu, tiền Free Play, và bữa ăn miễn phí được
                tính toán chặt chẽ ở mức <strong>15%–30% số tiền bạn chắc chắn sẽ thua theo lý thuyết</strong>. Mục đích
                duy nhất là kéo dài thời gian ngồi chơi để lợi thế nhà cái bào mòn toàn bộ tiền vốn của bạn.
              </p>
            </>
          )}
        </div>

        <button
          onClick={onAcknowledge}
          className="w-full py-3.5 px-5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-teal-500/20"
        >
          <span>
            {lang === 'en'
              ? 'Enter Revenue & Behavioral Simulator'
              : 'Mở Bảng Mô Phỏng Toán Học & Tâm Lý'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
