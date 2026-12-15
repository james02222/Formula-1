import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { ConstructorTeam, TEAMS_2026, TeamTier } from '../data/f1Season2026';
import { CarBlueprintSvg } from './CarBlueprintSvg';

interface TeamsAndCarsSectionProps {
  onSelectTeam: (team: ConstructorTeam) => void;
}

type TierFilter = 'all' | TeamTier;

const TIER_TABS: { id: TierFilter; label: string }[] = [
  { id: 'all', label: '全部車隊 (11)' },
  { id: 'championship', label: '爭冠集團 (4)' },
  { id: 'midfield', label: '中游勁旅 (5)' },
  { id: 'factory', label: '2026 新進廠隊 (2)' },
];

export function TeamsAndCarsSection({ onSelectTeam }: TeamsAndCarsSectionProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [query, setQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEAMS_2026.filter((team) => {
      const matchesTier = tierFilter === 'all' || team.tier === tierFilter;
      if (!matchesTier) return false;
      if (!q) return true;
      return (
        team.shortName.toLowerCase().includes(q) ||
        team.name.toLowerCase().includes(q) ||
        team.chassis.toLowerCase().includes(q) ||
        team.powerUnit.toLowerCase().includes(q) ||
        team.base.toLowerCase().includes(q) ||
        team.drivers.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [tierFilter, query]);

  const featuredTeams = filteredTeams.filter((t) => t.tier === 'championship');
  const gridPhotoTeams = filteredTeams.filter(
    (t) => t.tier !== 'championship' && Boolean(t.image)
  );
  const blueprintTeams = filteredTeams.filter(
    (t) => t.tier !== 'championship' && !t.image
  );

  const resetFilters = () => {
    setTierFilter('all');
    setQuery('');
  };

  return (
    <section id="teams" className="border-b border-white/10 bg-[#0B0C0F] py-16 lg:py-24">
      <div id="cars" className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#A1A7B3]">
              01. 車隊陣容與賽車車款
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              2026 年 11 支廠隊與全新底盤車款
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-[#A1A7B3]">
              點選任一車隊或賽車卡片，即可展開完整底盤懸吊、主動空氣力學配置、變速箱與雙動力系統輸出明細。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E8594]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋車隊、車款或車手..."
                aria-label="搜尋車隊、車款或車手"
                className="w-full sm:w-64 rounded-md border border-white/15 bg-[#13151B] pl-9 pr-3 py-2 text-sm text-white placeholder-[#7E8594] focus:border-[#E10600] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#13151B] p-1 border border-white/10 w-fit max-w-full overflow-x-auto">
          {TIER_TABS.map((tab) => {
            const active = tierFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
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

        {filteredTeams.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#13151B] p-10 text-center">
            <p className="text-base font-medium text-white">找不到符合「{query}」的車隊或車款</p>
            <p className="mt-1 text-sm text-[#9CA3AF]">請嘗試其他車手姓名、底盤代號（如 SF-26、MCL40）或重設篩選。</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-md bg-[#E10600] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C20500] whitespace-nowrap cursor-pointer"
            >
              重設篩選條件
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {featuredTeams.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredTeams.map((team) => {
                  const hasFailed = failedImages[team.id];
                  return (
                    <article
                      key={team.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#13151B] transition-colors duration-150 hover:border-white/25"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTeam(team)}
                        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1015] border-b border-white/10">
                          {team.image && !hasFailed ? (
                            <img
                              src={team.image}
                              alt={`${team.shortName} ${team.chassis} 賽車實景`}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [team.id]: true }))
                              }
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          ) : (
                            <CarBlueprintSvg accentColor={team.color} chassis={team.chassis} />
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#13151B] to-transparent"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex items-center justify-between gap-3 text-xs text-[#9CA3AF]">
                              <span className="truncate">
                                {team.base} · {team.powerUnitSupplier} 動力單元
                              </span>
                              <span className="font-mono tabular-nums text-[#E5E7EB] shrink-0">
                                #{team.driverNumbers[0]} / #{team.driverNumbers[1]}
                              </span>
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  aria-hidden="true"
                                  className="h-3.5 w-1.5 rounded-[1px] shrink-0"
                                  style={{ backgroundColor: team.color }}
                                />
                                <h3 className="font-display text-2xl font-bold text-white truncate">
                                  {team.shortName} · {team.chassis}
                                </h3>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white shrink-0" />
                            </div>

                            <p className="mt-2.5 text-sm leading-relaxed text-[#B8BEC9]">
                              {team.aeroHighlight}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <span className="text-[#9CA3AF]">綜效馬力</span>
                              <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                                {team.totalHp} HP
                              </div>
                            </div>
                            <div>
                              <span className="text-[#9CA3AF]">直道極速</span>
                              <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                                {team.topSpeedKmh} km/h
                              </div>
                            </div>
                            <div>
                              <span className="text-[#9CA3AF]">正式車手</span>
                              <div className="mt-0.5 text-sm font-medium text-[#E5E7EB] truncate">
                                {team.drivers[0].split(' ').pop()} / {team.drivers[1].split(' ').pop()}
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}

            {gridPhotoTeams.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {gridPhotoTeams.map((team) => {
                  const hasFailed = failedImages[team.id];
                  return (
                    <article
                      key={team.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#13151B] transition-colors duration-150 hover:border-white/25"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTeam(team)}
                        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1015] border-b border-white/10">
                          {team.image && !hasFailed ? (
                            <img
                              src={team.image}
                              alt={`${team.shortName} ${team.chassis} 賽車實景`}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [team.id]: true }))
                              }
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          ) : (
                            <CarBlueprintSvg accentColor={team.color} chassis={team.chassis} />
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#13151B] to-transparent"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="text-xs text-[#9CA3AF] truncate">
                              {team.base} · {team.powerUnitSupplier} PU
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  aria-hidden="true"
                                  className="h-3.5 w-1.5 rounded-[1px] shrink-0"
                                  style={{ backgroundColor: team.color }}
                                />
                                <h3 className="font-display text-xl font-bold text-white truncate">
                                  {team.shortName} · {team.chassis}
                                </h3>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-white shrink-0" />
                            </div>

                            <p className="mt-2 text-xs leading-relaxed text-[#A1A7B3] line-clamp-2">
                              {team.aeroHighlight}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                            <span className="text-[#D1D5DB] truncate">
                              {team.drivers[0]} · {team.drivers[1]}
                            </span>
                            <span className="font-mono font-semibold text-white tabular-nums shrink-0 ml-2">
                              {team.totalHp} HP
                            </span>
                          </div>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}

            {blueprintTeams.length > 0 && (
              <div className="space-y-5">
                {blueprintTeams.map((team) => (
                  <article
                    key={team.id}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-[#13151B] transition-colors duration-150 hover:border-white/25"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectTeam(team)}
                      className="grid w-full grid-cols-1 lg:grid-cols-12 items-stretch text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                    >
                      <div className="lg:col-span-5 min-h-[190px] border-b lg:border-b-0 lg:border-r border-white/10">
                        <CarBlueprintSvg accentColor={team.color} chassis={team.chassis} />
                      </div>

                      <div className="lg:col-span-7 flex flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs text-[#9CA3AF]">
                            <span>
                              2026 第 11 支新進擴編廠隊 · {team.base} · {team.powerUnitSupplier} PU
                            </span>
                            <span className="font-mono tabular-nums text-[#E5E7EB] shrink-0">
                              #{team.driverNumbers[0]} / #{team.driverNumbers[1]}
                            </span>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                aria-hidden="true"
                                className="h-3.5 w-1.5 rounded-[1px] shrink-0"
                                style={{ backgroundColor: team.color }}
                              />
                              <h3 className="font-display text-2xl font-bold text-white truncate">
                                {team.shortName} · {team.chassis}
                              </h3>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-white shrink-0" />
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#B8BEC9]">
                            {team.aeroHighlight}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-xs">
                          <div>
                            <span className="text-[#9CA3AF]">綜效馬力</span>
                            <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                              {team.totalHp} HP
                            </div>
                          </div>
                          <div>
                            <span className="text-[#9CA3AF]">直道極速</span>
                            <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                              {team.topSpeedKmh} km/h
                            </div>
                          </div>
                          <div>
                            <span className="text-[#9CA3AF]">正式車手</span>
                            <div className="mt-0.5 text-sm font-medium text-[#E5E7EB] truncate">
                              {team.drivers[0]} · {team.drivers[1]}
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
