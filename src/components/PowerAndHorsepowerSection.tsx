import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  ConstructorTeam,
  POWER_UNITS_2026,
  POWER_UNIT_IMAGE,
  TEAMS_2026,
} from '../data/f1Season2026';

type MetricMode = 'totalHp' | 'iceHp' | 'topSpeedKmh' | 'powerToWeight';

const METRIC_OPTIONS: { id: MetricMode; label: string; unit: string; minBase: number; maxVal: number }[] = [
  { id: 'totalHp', label: '綜效總馬力', unit: 'HP', minBase: 980, maxVal: 1045 },
  { id: 'iceHp', label: '1.6L V6 內燃機', unit: 'HP', minBase: 510, maxVal: 570 },
  { id: 'topSpeedKmh', label: '直道最高極速', unit: 'km/h', minBase: 345, maxVal: 375 },
  { id: 'powerToWeight', label: '馬力重量比', unit: 'HP/噸', minBase: 1260, maxVal: 1360 },
];

function getMetricValue(team: ConstructorTeam, mode: MetricMode): number {
  switch (mode) {
    case 'totalHp':
      return team.totalHp;
    case 'iceHp':
      return team.iceHp;
    case 'topSpeedKmh':
      return team.topSpeedKmh;
    case 'powerToWeight':
      return Math.round((team.totalHp / team.weightKg) * 1000);
  }
}

export function PowerAndHorsepowerSection() {
  const [imgError, setImgError] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'mercedes',
    'ferrari',
    'mclaren',
    'redbull',
  ]);
  const [metricMode, setMetricMode] = useState<MetricMode>('totalHp');

  const activeMetric = METRIC_OPTIONS.find((m) => m.id === metricMode) ?? METRIC_OPTIONS[0];

  const comparedTeams = useMemo(() => {
    return TEAMS_2026.filter((t) => selectedIds.includes(t.id)).sort(
      (a, b) => getMetricValue(b, metricMode) - getMetricValue(a, metricMode)
    );
  }, [selectedIds, metricMode]);

  const toggleTeamSelection = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  return (
    <section id="power" className="border-b border-white/10 bg-[#101217] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] overflow-hidden rounded-xl border border-white/10 bg-[#0B0C0F]">
            {!imgError ? (
              <img
                src={POWER_UNIT_IMAGE}
                alt="Formula 1 2026 1.6L V6 渦輪增壓與 350kW MGU-K 混合動力單元"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#13151B] p-8 text-center font-mono text-sm text-[#9CA3AF]">
                1.6L V6 TURBO HYBRID · 350 kW MGU-K
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#D1D5DB]">
              <span>1.6L V6 內燃機與 MGU-K 銅線圈定子結構</span>
              <span className="font-mono tabular-nums text-[#9CA3AF]">15,000 RPM MAX</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#A1A7B3]">
                02. 動力單元與馬力架構
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                超過 1,020 匹馬力的 50/50 雙動力革命
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B8BEC9]">
                2026 年新規正式取消昂貴複雜的 MGU-H 熱能回收馬達，並將 MGU-K 動能馬達功率從 120 kW 大幅提升至 350 kW（約 476 HP），搭配 100% 永續合成燃料驅動的 1.6 升 V6 渦輪增壓引擎，實現內燃與電能近乎 1:1 的綜效馬力輸出。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-xs text-[#9CA3AF]">綜效馬力區間</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                  1,012 – 1,035 HP
                </div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">視動力單元廠商調校而定</div>
              </div>
              <div>
                <div className="text-xs text-[#9CA3AF]">MGU-K 電能輸出</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                  350 kW / 476 HP
                </div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">較前代規範提升近 3 倍</div>
              </div>
              <div>
                <div className="text-xs text-[#9CA3AF]">內燃機輸出占比</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                  536 – 559 HP
                </div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">100% 永續合成賽車燃料</div>
              </div>
              <div>
                <div className="text-xs text-[#9CA3AF]">超車模式啟動條件</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                  337 km/h
                </div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">Manual Override 電能維持點</div>
              </div>
            </div>
          </div>
        </div>

        <div id="power-compare" className="rounded-xl border border-white/10 bg-[#13151B] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                車款馬力與極速即時對比
              </h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                選擇 2 至 4 款賽車進行規格並列比較（目前已選 {selectedIds.length} / 4 款）
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0B0C0F] p-1 border border-white/10">
              {METRIC_OPTIONS.map((opt) => {
                const active = metricMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMetricMode(opt.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                      active
                        ? 'bg-[#E10600] text-white'
                        : 'text-[#A1A7B3] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {TEAMS_2026.map((team) => {
              const selected = selectedIds.includes(team.id);
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => toggleTeamSelection(team.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                    selected
                      ? 'border-white/40 bg-white/10 text-white'
                      : 'border-white/10 bg-[#0B0C0F] text-[#9CA3AF] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                    style={{ backgroundColor: team.color }}
                  />
                  <span>{team.shortName}</span>
                  <span className="font-mono text-[#7E8594]">{team.chassis.split(' ')[0]}</span>
                  {selected && <Check className="h-3.5 w-3.5 text-white" />}
                </button>
              );
            })}
          </div>

          <div className="mt-7 space-y-5">
            {comparedTeams.map((team) => {
              const value = getMetricValue(team, metricMode);
              const pct = Math.max(
                8,
                Math.min(
                  100,
                  ((value - activeMetric.minBase) / (activeMetric.maxVal - activeMetric.minBase)) * 100
                )
              );

              return (
                <div key={team.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-semibold text-white whitespace-nowrap">
                        {team.shortName}
                      </span>
                      <span className="text-xs text-[#9CA3AF] truncate">
                        {team.chassis} · {team.powerUnit}
                      </span>
                    </div>
                    <div className="font-mono text-base font-semibold text-white tabular-nums shrink-0">
                      {value} <span className="text-xs font-normal text-[#9CA3AF]">{activeMetric.unit}</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-sm bg-[#0B0C0F] border border-white/5">
                    <div
                      className="h-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: team.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-5">
            <h3 className="font-display text-2xl font-bold text-white">
              五大動力單元供應商規格一覽
            </h3>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              2026 年共有 5 家引擎製造商為 11 支車隊提供符合 FIA 新規範的混合動力單元。
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#13151B]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/10 text-xs font-medium text-[#9CA3AF]">
                  <th className="py-3.5 px-4">製造商與動力代號</th>
                  <th className="py-3.5 px-4">研發基地</th>
                  <th className="py-3.5 px-4">供應車隊</th>
                  <th className="py-3.5 px-4 text-right">內燃機</th>
                  <th className="py-3.5 px-4 text-right">MGU-K</th>
                  <th className="py-3.5 px-4 text-right">綜效馬力</th>
                  <th className="py-3.5 px-4 text-right">熱效率</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {POWER_UNITS_2026.map((pu) => (
                  <tr key={pu.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white">{pu.manufacturer}</div>
                      <div className="text-xs text-[#9CA3AF] font-mono">{pu.unitCode}</div>
                    </td>
                    <td className="py-3.5 px-4 text-[#C4C9D4]">{pu.origin}</td>
                    <td className="py-3.5 px-4 text-[#E5E7EB]">
                      {pu.teamsSupplied.join(' · ')}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                      {pu.iceHp} HP
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                      {pu.mgukKw} kW
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-white">
                      {pu.totalHp} HP
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                      {pu.thermalEfficiency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
