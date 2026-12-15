import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { RACES_2026, RaceRegion } from '../data/f1Season2026';

type RegionFilter = 'all' | RaceRegion;

const REGION_TABS: { id: RegionFilter; label: string }[] = [
  { id: 'all', label: '全部 24 站' },
  { id: 'asia-oceania', label: '亞太區 (4)' },
  { id: 'europe', label: '歐洲區 (10)' },
  { id: 'americas', label: '美洲區 (6)' },
  { id: 'middle-east', label: '中東區 (4)' },
];

export function ScheduleSection() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [sprintOnly, setSprintOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedRound, setExpandedRound] = useState<number | null>(24);

  const filteredRaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RACES_2026.filter((race) => {
      if (regionFilter !== 'all' && race.region !== regionFilter) return false;
      if (sprintOnly && !race.isSprint) return false;
      if (!q) return true;
      return (
        race.name.toLowerCase().includes(q) ||
        race.officialTitle.toLowerCase().includes(q) ||
        race.circuit.toLowerCase().includes(q) ||
        race.city.toLowerCase().includes(q) ||
        race.country.toLowerCase().includes(q) ||
        race.winner.toLowerCase().includes(q)
      );
    });
  }, [regionFilter, sprintOnly, query]);

  const resetFilters = () => {
    setRegionFilter('all');
    setSprintOnly(false);
    setQuery('');
  };

  return (
    <section id="schedule" className="border-b border-white/10 bg-[#0B0C0F] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#A1A7B3]">03. 全年大獎賽賽程</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              2026 賽季 24 站賽程與賽道戰果
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-[#A1A7B3]">
              涵蓋 3 月墨爾本開幕戰至 12 月阿布達比收官戰，包含西班牙馬德里全新街道賽道與 6 站衝刺賽週末。點擊任意分站可展開單圈紀錄與距離明細。
            </p>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E8594]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋分站、賽道或冠軍車手..."
              aria-label="搜尋分站、賽道或冠軍車手"
              className="w-full sm:w-64 rounded-md border border-white/15 bg-[#13151B] pl-9 pr-3 py-2 text-sm text-white placeholder-[#7E8594] focus:border-[#E10600] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#13151B] p-1 border border-white/10">
            {REGION_TABS.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegionFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                    active
                      ? 'bg-[#E10600] text-white'
                      : 'text-[#A1A7B3] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSprintOnly((prev) => !prev)}
            aria-pressed={sprintOnly}
            className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
              sprintOnly
                ? 'border-[#E10600] bg-[#E10600]/15 text-white'
                : 'border-white/15 bg-[#13151B] text-[#A1A7B3] hover:text-white hover:border-white/30'
            }`}
          >
            僅顯示衝刺賽週末 (6 站)
          </button>
        </div>

        {filteredRaces.length === 0 ? (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#13151B] p-10 text-center">
            <p className="text-base font-medium text-white">無符合篩選條件的賽程紀錄</p>
            <p className="mt-1 text-sm text-[#9CA3AF]">請清除搜尋字詞或切換賽區檢視完整賽程。</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-md bg-[#E10600] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C20500] whitespace-nowrap cursor-pointer"
            >
              顯示全部 24 站
            </button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#13151B]">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-white/10 text-xs font-medium text-[#9CA3AF]">
                  <th className="py-3.5 px-4 w-20">站次</th>
                  <th className="py-3.5 px-4">大獎賽與賽制</th>
                  <th className="py-3.5 px-4">比賽賽道與地點</th>
                  <th className="py-3.5 px-4">比賽日期</th>
                  <th className="py-3.5 px-4">分站冠軍</th>
                  <th className="py-3.5 px-4 text-right w-16">詳情</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filteredRaces.map((race) => {
                  const isExpanded = expandedRound === race.round;
                  return (
                    <Fragment key={race.round}>
                      <tr
                        onClick={() =>
                          setExpandedRound(isExpanded ? null : race.round)
                        }
                        className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-3.5 px-4 font-mono font-semibold text-[#A1A7B3] tabular-nums">
                          R{String(race.round).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-white">{race.name}</div>
                          <div className="text-xs text-[#9CA3AF]">
                            {race.officialTitle}
                            {race.isSprint && ' · 衝刺賽週末'}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-[#E5E7EB]">{race.circuit}</div>
                          <div className="text-xs text-[#9CA3AF]">
                            {race.city} · {race.country}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#D1D5DB] tabular-nums">
                          {race.dateRange}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-white">{race.winner}</div>
                          <div className="text-xs text-[#9CA3AF]">{race.winnerTeam}</div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? '收合' : '展開'} ${race.name} 賽道規格`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedRound(isExpanded ? null : race.round);
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#9CA3AF] hover:bg-white/10 hover:text-white cursor-pointer"
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-[#0F1116]">
                          <td colSpan={6} className="px-6 py-4">
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
                              <div>
                                <div className="text-[#9CA3AF]">單圈長度</div>
                                <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                                  {race.circuitLengthKm.toFixed(3)} km
                                </div>
                              </div>
                              <div>
                                <div className="text-[#9CA3AF]">正賽圈數</div>
                                <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                                  {race.laps} 圈
                                </div>
                              </div>
                              <div>
                                <div className="text-[#9CA3AF]">正賽總距離</div>
                                <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                                  {race.raceDistanceKm.toFixed(3)} km
                                </div>
                              </div>
                              <div>
                                <div className="text-[#9CA3AF]">賽道單圈紀錄</div>
                                <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                                  {race.lapRecord}
                                </div>
                              </div>
                              <div>
                                <div className="text-[#9CA3AF]">排位賽桿位車手</div>
                                <div className="mt-1 text-sm font-semibold text-white">
                                  {race.pole}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
