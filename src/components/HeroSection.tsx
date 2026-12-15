import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/f1Season2026';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const SEASON_KPI_STRIP = [
  {
    value: '11 支廠隊',
    label: '22 位正式參賽車手',
    note: '包含 Audi 與 Cadillac 廠隊',
  },
  {
    value: '1,035 HP',
    label: '峰值綜效混合動力',
    note: '50% 內燃機 / 350 kW 電能輸出',
  },
  {
    value: '24 站賽事',
    label: '五大洲全年大獎賽',
    note: '含 6 站衝刺賽週末賽程',
  },
  {
    value: '768 kg',
    label: '新世代輕量化車重',
    note: '主動式前後翼空氣力學規範',
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="border-b border-white/10 bg-[#0B0C0F]">
      <div className="relative overflow-hidden">
        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#A1A7B3] mb-4">
                  FIA 世界一級方程式錦標賽 · 2026 賽季資料庫
                </p>
                <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                  新世代動力與極速的完整紀錄
                </h1>
                <p className="mt-5 text-[15px] leading-relaxed text-[#B8BEC9] max-w-prose">
                  完整收錄 2026 年 11 支車隊陣容、賽車底盤與主動空力規格、1.6L V6 雙動力單元馬力數據、全年 24 站大獎賽賽程與最終年度積分榜。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('standings')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#E10600] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C20500] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span>查看年度積分榜</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('teams')}
                  className="inline-flex items-center rounded-md border border-white/15 bg-[#13151B] px-5 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors duration-150 hover:border-white/30 hover:bg-[#1A1D25] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] cursor-pointer"
                >
                  瀏覽車隊與車款
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-white/10 bg-[#13151B]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="2026 Formula 1 夜戰賽車奔馳於泛光燈濕地賽道並噴出鈦合金底板火花"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161922] via-[#101218] to-[#0B0C0F] p-8 text-center">
                  <span className="font-display text-2xl font-bold text-[#A1A7B3]">
                    FORMULA 1 · 2026 WORLD CHAMPIONSHIP
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/85 via-[#0B0C0F]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs text-[#D1D5DB]">
                <span>夜戰空氣力學與底板下壓力表現</span>
                <span className="font-mono tabular-nums text-[#A1A7B3]">2026 REGULATION ERA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#111318]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {SEASON_KPI_STRIP.map((item) => (
              <div key={item.value} className="py-5 px-2 sm:px-5 first:pl-0 last:pr-0">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-medium text-[#E5E7EB]">{item.label}</div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
