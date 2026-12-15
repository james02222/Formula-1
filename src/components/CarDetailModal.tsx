import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ConstructorTeam } from '../data/f1Season2026';
import { CarBlueprintSvg } from './CarBlueprintSvg';

interface CarDetailModalProps {
  team: ConstructorTeam | null;
  onClose: () => void;
}

export function CarDetailModal({ team, onClose }: CarDetailModalProps) {
  useEffect(() => {
    if (!team) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [team, onClose]);

  if (!team) return null;

  const electricShare = Math.round((team.mgukHp / team.totalHp) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-white/15 bg-[#13151B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#13151B]/95 backdrop-blur px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs text-[#9CA3AF] truncate">
              {team.base} · 車隊領隊 {team.principal}
            </p>
            <h3 id="car-modal-title" className="font-display text-2xl font-bold text-white truncate">
              {team.shortName} — {team.chassis}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉車款規格視窗"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#D1D5DB] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0B0C0F]">
            {team.image ? (
              <img
                src={team.image}
                alt={`${team.shortName} ${team.chassis} 2026 F1 賽車`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <CarBlueprintSvg accentColor={team.color} chassis={team.chassis} />
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/10 py-4">
            <div>
              <div className="text-xs text-[#9CA3AF]">綜效最大馬力</div>
              <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                {team.totalHp} HP
              </div>
            </div>
            <div>
              <div className="text-xs text-[#9CA3AF]">MGU-K 電能輸出</div>
              <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                {team.mgukKw} kW
              </div>
            </div>
            <div>
              <div className="text-xs text-[#9CA3AF]">最高直道極速</div>
              <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                {team.topSpeedKmh} km/h
              </div>
            </div>
            <div>
              <div className="text-xs text-[#9CA3AF]">最低比賽車重</div>
              <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                {team.weightKg} kg
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <h4 className="font-semibold text-white">底盤與空力技術規格</h4>
              <dl className="space-y-2.5 text-[#C4C9D4]">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-[#9CA3AF] shrink-0">車隊全稱</dt>
                  <dd className="text-right text-white">{team.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-[#9CA3AF] shrink-0">動力單元</dt>
                  <dd className="text-right text-white">{team.powerUnit}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-[#9CA3AF] shrink-0">變速系統</dt>
                  <dd className="text-right text-white">{team.gearbox}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-[#9CA3AF] shrink-0">前懸吊架構</dt>
                  <dd className="text-right text-white">{team.suspensionFront}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-[#9CA3AF] shrink-0">後懸吊架構</dt>
                  <dd className="text-right text-white">{team.suspensionRear}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9CA3AF] shrink-0">軸距規格</dt>
                  <dd className="text-right font-mono tabular-nums text-white">{team.wheelbaseMm} mm</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-white">2026 混合動力比例</h4>
                <p className="mt-1 text-xs text-[#9CA3AF]">
                  內燃機 {team.iceHp} HP ({100 - electricShare}%) + 電能馬達 {team.mgukHp} HP ({electricShare}%)
                </p>
                <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-sm bg-white/10">
                  <div
                    style={{ width: `${100 - electricShare}%`, backgroundColor: team.color }}
                    className="h-full"
                    title={`內燃機 ${team.iceHp} HP`}
                  />
                  <div
                    style={{ width: `${electricShare}%` }}
                    className="h-full bg-[#3B82F6]"
                    title={`MGU-K 電能 ${team.mgukHp} HP`}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white">空氣力學設計重點</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C4C9D4]">{team.aeroHighlight}</p>
              </div>

              <div>
                <h4 className="font-semibold text-white">2026 正式車手與戰績</h4>
                <div className="mt-2 space-y-1.5 text-sm text-[#D1D5DB]">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                    <span>
                      <span className="font-mono text-[#9CA3AF] mr-2">#{team.driverNumbers[0]}</span>
                      {team.drivers[0]}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">主戰車手</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>
                      <span className="font-mono text-[#9CA3AF] mr-2">#{team.driverNumbers[1]}</span>
                      {team.drivers[1]}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">主戰車手</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono tabular-nums text-[#A1A7B3]">
                  <span>車隊積分 {team.points} pts</span>
                  <span>勝場 {team.wins} · 桿位 {team.poles} · 頒獎台 {team.podiums}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
