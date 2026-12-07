import { useState } from 'react';
import {
  ShieldAlert,
  Sliders,
  BarChart3,
  BrainCircuit,
  Languages,
  Users,
} from 'lucide-react';
import type { Language, PlayerSegment, SimulationParams } from './types';
import { PLAYER_SEGMENTS } from './data/segments';
import { DisclaimerModal } from './components/DisclaimerModal';
import { EquationPanel } from './components/EquationPanel';
import { CashFlowChart } from './components/CashFlowChart';
import { MonteCarloLab } from './components/MonteCarloLab';
import { ReinforcementGuide } from './components/ReinforcementGuide';

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean>(false);
  const [selectedSegment, setSelectedSegment] = useState<PlayerSegment>(PLAYER_SEGMENTS[3]);
  const [params, setParams] = useState<SimulationParams>(PLAYER_SEGMENTS[3].defaults);
  const [activeTab, setActiveTab] = useState<'equations' | 'montecarlo' | 'playbook'>('equations');
  const [seedKey, setSeedKey] = useState<number>(1);

  const handleSelectSegment = (seg: PlayerSegment) => {
    setSelectedSegment(seg);
    setParams({ ...seg.defaults });
    setSeedKey((prev) => prev + 1);
  };

  const updateParam = <K extends keyof SimulationParams>(key: K, value: SimulationParams[K]) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-400 selection:text-slate-950">
      {!disclaimerAccepted && (
        <DisclaimerModal lang={lang} onAcknowledge={() => setDisclaimerAccepted(true)} />
      )}

      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-400/15 border border-teal-400/30 text-teal-300">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-bold text-slate-100 leading-tight">
                {lang === 'en'
                  ? 'Casino Revenue Extraction & Retention Analyzer'
                  : 'Hệ Thống Phân Tích Chiến Lược Thu Lợi & Giữ Chân Của Casino'}
              </h1>
	      < p > Developed by Long Nguyen 
	      </p>
              <p className="text-xs text-slate-400">
                {lang === 'en'
                  ? 'Modeling the >60% Profit-Seeking Demographic (Ages 50–67, Benefits, Service Workers, Pre-Retirees)'
                  : 'Mô phỏng nhóm >60% người chơi đến sòng bạc với mục đích kiếm tiền trang trải cuộc sống'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDisclaimerAccepted(false)}
              className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium flex items-center gap-1.5 cursor-pointer transition"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Warning Notice' : 'Cảnh Báo'}</span>
            </button>

            <button
              onClick={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
              className="px-3 py-1.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Tiếng Việt' : 'English'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <section>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
            <Users className="w-4 h-4 text-teal-400" />
            <span>
              {lang === 'en'
                ? 'Select Target Player Segment (6 Vulnerable Cohorts)'
                : 'Chọn Nhóm Đối Tượng Người Chơi Mục Tiêu (6 Nhóm)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PLAYER_SEGMENTS.map((seg) => {
              const isSelected = seg.id === selectedSegment.id;
              return (
                <button
                  key={seg.id}
                  onClick={() => handleSelectSegment(seg)}
                  className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-teal-400 ring-1 ring-teal-400/50 shadow-lg shadow-teal-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-teal-300">
                      {seg.code}
                    </span>
                    <span className="text-[11px] text-slate-400">{seg.shareLabel}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-100 mb-1">{seg.name[lang]}</div>
                  <p className="text-xs text-slate-400 line-clamp-2">{seg.driver[lang]}</p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
              <Sliders className="w-4 h-4 text-teal-400" />
              <span>
                {lang === 'en'
                  ? 'Behavioral & Casino Extraction Parameters'
                  : 'Tham Số Hành Vi & Khai Thác Của Casino'}
              </span>
            </div>
            <span className="text-xs text-teal-300 font-mono">
              {selectedSegment.name[lang]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Visits / Month (n)' : 'Số Lần Đến / Tháng (n)'}
                </span>
                <span className="font-mono text-teal-300 font-bold">{params.visitsPerMonth}x</span>
              </div>
              <input
                type="range"
                min={2}
                max={25}
                value={params.visitsPerMonth}
                onChange={(e) => updateParam('visitsPerMonth', Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Hours / Visit (H_d)' : 'Số Giờ Chơi / Lần (H_d)'}
                </span>
                <span className="font-mono text-teal-300 font-bold">{params.hoursPerVisit}h</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={params.hoursPerVisit}
                onChange={(e) => updateParam('hoursPerVisit', Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Average Bet (B_d)' : 'Mức Cược Trung Bình (B_d)'}
                </span>
                <span className="font-mono text-teal-300 font-bold">${params.avgBet}</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                step={5}
                value={params.avgBet}
                onChange={(e) => updateParam('avgBet', Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'House Edge (E)' : 'Lợi Thế Nhà Cái (E)'}
                </span>
                <span className="font-mono text-rose-400 font-bold">
                  {(params.houseEdge * 100).toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min={0.0106}
                max={0.12}
                step={0.002}
                value={params.houseEdge}
                onChange={(e) => updateParam('houseEdge', Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Free Play Hook / Visit' : 'Tiền Free Play Mồi / Lần'}
                </span>
                <span className="font-mono text-amber-300 font-bold">${params.freePlayPromo}</span>
              </div>
              <input
                type="range"
                min={0}
                max={150}
                step={5}
                value={params.freePlayPromo}
                onChange={(e) => updateParam('freePlayPromo', Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Daily Bankroll (W_0)' : 'Vốn Mang Theo / Ngày (W_0)'}
                </span>
                <span className="font-mono text-slate-200 font-bold">${params.dailyBankroll}</span>
              </div>
              <input
                type="range"
                min={100}
                max={2000}
                step={50}
                value={params.dailyBankroll}
                onChange={(e) => updateParam('dailyBankroll', Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Daily Small Profit Goal' : 'Mục Tiêu Lời Nhỏ / Ngày'}
                </span>
                <span className="font-mono text-emerald-300 font-bold">
                  +${params.dailyProfitGoal}
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={600}
                step={10}
                value={params.dailyProfitGoal}
                onChange={(e) => updateParam('dailyProfitGoal', Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Rounds / Hour (R_d)' : 'Số Ván / Giờ (R_d)'}
                </span>
                <span className="font-mono text-slate-200 font-bold">{params.roundsPerHour}/hr</span>
              </div>
              <input
                type="range"
                min={40}
                max={600}
                step={10}
                value={params.roundsPerHour}
                onChange={(e) => updateParam('roundsPerHour', Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>
          </div>
        </section>

        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('equations')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
              activeTab === 'equations'
                ? 'bg-teal-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? '1. Extraction Equations & Cash-Flow Timing'
                : '1. Phương Trình Thu Lợi & Lịch Dòng Tiền'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('montecarlo')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
              activeTab === 'montecarlo'
                ? 'bg-teal-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? '2. "Small Daily Profit" Trap Simulator'
                : '2. Mô Phỏng Bẫy "Kiếm Lời Nhỏ Hàng Ngày"'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('playbook')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
              activeTab === 'playbook'
                ? 'bg-teal-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? '3. 5-Step Reinforcement & Self-Defense'
                : '3. 5 Bước Tâm Lý & Cách Tự Bảo Vệ'}
            </span>
          </button>
        </div>

        {activeTab === 'equations' && (
          <div className="space-y-6">
            <EquationPanel lang={lang} params={params} />
            <CashFlowChart lang={lang} segment={selectedSegment} />
          </div>
        )}

        {activeTab === 'montecarlo' && (
          <MonteCarloLab
            lang={lang}
            params={params}
            seedKey={seedKey}
            onRerun={() => setSeedKey((prev) => prev + 1)}
          />
        )}

        {activeTab === 'playbook' && (
          <ReinforcementGuide lang={lang} selectedSegment={selectedSegment} />
        )}
      </main>
    </div>
  );
}

export default App;
