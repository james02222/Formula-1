interface CarBlueprintSvgProps {
  accentColor: string;
  chassis: string;
}

export function CarBlueprintSvg({ accentColor, chassis }: CarBlueprintSvgProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101218] flex flex-col justify-between p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#9CA3AF]">
        <span>側視空力輪廓示意</span>
        <span className="tabular-nums text-[#D1D5DB]">{chassis}</span>
      </div>

      <svg
        viewBox="0 0 360 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-24 my-1"
        role="img"
        aria-label={`${chassis} 賽車空氣力學輪廓線圖`}
      >
        <line x1="18" y1="88" x2="342" y2="88" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <path
          d="M28 80 L64 77 L112 64 L145 55 L176 42 L205 42 L212 52 L274 56 L305 64 L318 46 L330 46 L326 68 L306 78 L58 82 Z"
          fill="#1B1F29"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.4"
        />
        <path
          d="M116 64 L166 56 L230 58 L286 64"
          stroke={accentColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M150 54 C156 44, 184 44, 194 52"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
          fill="none"
        />
        <rect x="310" y="42" width="22" height="5" rx="1" fill={accentColor} />
        <rect x="26" y="76" width="22" height="5" rx="1" fill={accentColor} />
        <circle cx="88" cy="76" r="16" fill="#0B0C0F" stroke="rgba(255,255,255,0.45)" strokeWidth="2.2" />
        <circle cx="88" cy="76" r="7" fill="#181B24" stroke={accentColor} strokeWidth="1.5" />
        <circle cx="282" cy="75" r="17" fill="#0B0C0F" stroke="rgba(255,255,255,0.45)" strokeWidth="2.2" />
        <circle cx="282" cy="75" r="7.5" fill="#181B24" stroke={accentColor} strokeWidth="1.5" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#7E8594]">
        <span>WB 3,395–3,400 mm</span>
        <span>ACTIVE AERO SPEC</span>
      </div>
    </div>
  );
}
