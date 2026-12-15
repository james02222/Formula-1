import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'teams', label: '車隊' },
  { id: 'cars', label: '車款' },
  { id: 'power', label: '馬力' },
  { id: 'schedule', label: '賽程' },
  { id: 'standings', label: '積分榜' },
];

export function TopBar({ onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C0F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-sm"
        >
          Formula 1 2026
        </a>

        <nav aria-label="主導覽列" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-sm font-medium text-[#A1A7B3] transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('power-compare')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#E10600] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C20500] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            車款馬力對比
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-white/15 p-2 text-[#F4F5F7] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0C0F] px-4 py-4 md:hidden">
          <nav aria-label="行動版導覽列" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#D1D5DB] hover:bg-white/5 hover:text-white whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('power-compare')}
              className="mt-2 w-full rounded-md bg-[#E10600] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C20500] whitespace-nowrap cursor-pointer"
            >
              車款馬力對比
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
