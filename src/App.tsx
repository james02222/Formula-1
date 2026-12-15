/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ConstructorTeam } from './data/f1Season2026';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { TeamsAndCarsSection } from './components/TeamsAndCarsSection';
import { PowerAndHorsepowerSection } from './components/PowerAndHorsepowerSection';
import { ScheduleSection } from './components/ScheduleSection';
import { StandingsSection } from './components/StandingsSection';
import { CarDetailModal } from './components/CarDetailModal';

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState<ConstructorTeam | null>(null);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C0F] text-[#F4F5F7]">
      <TopBar onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <TeamsAndCarsSection onSelectTeam={setSelectedTeam} />
        <PowerAndHorsepowerSection />
        <ScheduleSection />
        <StandingsSection />
      </main>

      <footer className="border-t border-white/10 bg-[#0B0C0F] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-4 sm:px-6 text-xs text-[#9CA3AF]">
          <div>
            <div className="font-display text-lg font-bold text-white">Formula 1 2026</div>
            <p className="mt-1">
              2026 世界一級方程式錦標賽 · 車隊、車款、動力馬力、全年賽程與年度積分榜
            </p>
          </div>
          <nav aria-label="頁尾導覽" className="flex flex-wrap items-center gap-5">
            <a
              href="#teams"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('teams');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              車隊陣容
            </a>
            <a
              href="#power"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('power');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              動力馬力
            </a>
            <a
              href="#schedule"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('schedule');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              全年賽程
            </a>
            <a
              href="#standings"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('standings');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              年度積分榜
            </a>
          </nav>
        </div>
      </footer>

      <CarDetailModal team={selectedTeam} onClose={() => setSelectedTeam(null)} />
    </div>
  );
}
