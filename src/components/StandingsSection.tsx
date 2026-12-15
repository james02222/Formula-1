import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DRIVER_STANDINGS_2026, TEAMS_2026 } from '../data/f1Season2026';

type StandingMode = 'drivers' | 'constructors';
type DriverSort = 'points' | 'wins' | 'podiums';

export function StandingsSection() {
  const [mode, setMode] = useState<StandingMode>('drivers');
  const [driverSort, setDriverSort] = useState<DriverSort>('points');
  const [query, setQuery] = useState('');

  const leaderDriverPoints = DRIVER_STANDINGS_2026[0].points;
  const leaderTeamPoints = TEAMS_2026[0].points;

  const filteredDrivers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DRIVER_STANDINGS_2026.filter((d) => {
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.englishName.toLowerCase().includes(q) ||
        d.teamName.toLowerCase().includes(q) ||
        d.nationality.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (driverSort === 'wins') return b.wins - a.wins || b.points - a.points;
      if (driverSort === 'podiums') return b.podiums - a.podiums || b.points - a.points;
      return b.points - a.points;
    });
  }, [driverSort, query]);

  const filteredTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...TEAMS_2026].sort((a, b) => b.points - a.points);
    if (!q) return sorted;
    return sorted.filter(
      (t) =>
        t.shortName.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.powerUnitSupplier.toLowerCase().includes(q) ||
        t.drivers.some((d) => d.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <section id="standings" className="bg-[#101217] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#A1A7B3]">04. 世界冠軍積分榜</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              2026 年度車手與車隊最終積分榜
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-[#A1A7B3]">
              完整統計 24 站正賽與 6 場衝刺賽累計分數、分站冠軍數、桿位與頒獎台紀錄。
            </p>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E8594]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={mode === 'drivers' ? '搜尋車手、國籍或車隊...' : '搜尋車隊或動力單元...'}
              aria-label="搜尋積分榜"
              className="w-full sm:w-64 rounded-md border border-white/15 bg-[#13151B] pl-9 pr-3 py-2 text-sm text-white placeholder-[#7E8594] focus:border-[#E10600] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 rounded-lg bg-[#13151B] p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setMode('drivers')}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                mode === 'drivers'
                  ? 'bg-[#E10600] text-white'
                  : 'text-[#A1A7B3] hover:text-white hover:bg-white/5'
              }`}
            >
              車手積分榜 (22)
            </button>
            <button
              type="button"
              onClick={() => setMode('constructors')}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                mode === 'constructors'
                  ? 'bg-[#E10600] text-white'
                  : 'text-[#A1A7B3] hover:text-white hover:bg-white/5'
              }`}
            >
              車隊積分榜 (11)
            </button>
          </div>

          {mode === 'drivers' && (
            <div className="flex items-center gap-1 rounded-lg bg-[#13151B] p-1 border border-white/10">
              {(
                [
                  { id: 'points', label: '依積分排序' },
                  { id: 'wins', label: '依勝場數' },
                  { id: 'podiums', label: '依頒獎台' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDriverSort(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                    driverSort === opt.id
                      ? 'bg-white/12 text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {mode === 'drivers' ? (
          filteredDrivers.length === 0 ? (
            <div className="mt-8 rounded-xl border border-white/10 bg-[#13151B] p-10 text-center">
              <p className="text-base font-medium text-white">找不到符合「{query}」的車手紀錄</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 rounded-md bg-[#E10600] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C20500] whitespace-nowrap cursor-pointer"
              >
                顯示全部車手
              </button>
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#13151B]">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-medium text-[#9CA3AF]">
                    <th className="py-3.5 px-4 w-16">名次</th>
                    <th className="py-3.5 px-4 w-16">車號</th>
                    <th className="py-3.5 px-4">車手</th>
                    <th className="py-3.5 px-4">國籍</th>
                    <th className="py-3.5 px-4">所屬車隊</th>
                    <th className="py-3.5 px-4 text-right">分站冠軍</th>
                    <th className="py-3.5 px-4 text-right">頒獎台</th>
                    <th className="py-3.5 px-4 text-right">桿位</th>
                    <th className="py-3.5 px-4 text-right w-40">年度積分</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {filteredDrivers.map((driver) => {
                    const barPct = Math.round((driver.points / leaderDriverPoints) * 100);
                    return (
                      <tr
                        key={driver.number}
                        className="hover:bg-white/[0.03] transition-colors h-12"
                      >
                        <td className="py-2.5 px-4 font-mono font-bold tabular-nums text-white">
                          {driver.position}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-[#9CA3AF]">
                          #{driver.number}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="font-semibold text-white">{driver.name}</div>
                          <div className="text-xs text-[#9CA3AF]">{driver.englishName}</div>
                        </td>
                        <td className="py-2.5 px-4 text-[#C4C9D4]">{driver.nationality}</td>
                        <td className="py-2.5 px-4 text-[#E5E7EB] font-medium">
                          {driver.teamName}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                          {driver.wins}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                          {driver.podiums}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                          {driver.poles}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <div className="font-mono font-semibold tabular-nums text-white">
                            {driver.points}
                          </div>
                          <div className="mt-1 ml-auto h-1 w-24 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full"
                              style={{
                                width: `${barPct}%`,
                                backgroundColor: driver.teamColor,
                              }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        ) : filteredTeams.length === 0 ? (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#13151B] p-10 text-center">
            <p className="text-base font-medium text-white">找不到符合「{query}」的車隊紀錄</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 rounded-md bg-[#E10600] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C20500] whitespace-nowrap cursor-pointer"
            >
              顯示全部車隊
            </button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#13151B]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/10 text-xs font-medium text-[#9CA3AF]">
                  <th className="py-3.5 px-4 w-16">名次</th>
                  <th className="py-3.5 px-4">車隊名稱</th>
                  <th className="py-3.5 px-4">2026 車款</th>
                  <th className="py-3.5 px-4">動力單元</th>
                  <th className="py-3.5 px-4">車手組合</th>
                  <th className="py-3.5 px-4 text-right">勝場</th>
                  <th className="py-3.5 px-4 text-right">桿位</th>
                  <th className="py-3.5 px-4 text-right w-40">年度積分</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filteredTeams.map((team, idx) => {
                  const rank = TEAMS_2026.findIndex((t) => t.id === team.id) + 1;
                  const barPct = Math.round((team.points / leaderTeamPoints) * 100);
                  return (
                    <tr
                      key={team.id}
                      className="hover:bg-white/[0.03] transition-colors h-13"
                    >
                      <td className="py-3 px-4 font-mono font-bold tabular-nums text-white">
                        {rank || idx + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{team.shortName}</div>
                        <div className="text-xs text-[#9CA3AF]">{team.base}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#E5E7EB]">
                        {team.chassis}
                      </td>
                      <td className="py-3 px-4 text-[#C4C9D4]">{team.powerUnitSupplier}</td>
                      <td className="py-3 px-4 text-xs text-[#D1D5DB]">
                        {team.drivers[0]} · {team.drivers[1]}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                        {team.wins}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#D1D5DB]">
                        {team.poles}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="font-mono font-semibold tabular-nums text-white">
                          {team.points}
                        </div>
                        <div className="mt-1 ml-auto h-1 w-24 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full"
                            style={{
                              width: `${barPct}%`,
                              backgroundColor: team.color,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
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
