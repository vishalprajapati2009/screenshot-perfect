export function MachineScene() {
  return (
    <figure className="machine-scene relative isolate aspect-[4/3] overflow-hidden border border-border">
      <svg
        viewBox="0 0 720 540"
        fill="none"
        aria-hidden="true"
        className="machine-art absolute inset-0 size-full"
      >
        <defs>
          <linearGradient
            id="machine-shell"
            x1="80"
            y1="42"
            x2="620"
            y2="500"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#414a54" />
            <stop offset=".5" stopColor="#20262d" />
            <stop offset="1" stopColor="#111519" />
          </linearGradient>
          <linearGradient
            id="machine-glass"
            x1="100"
            y1="80"
            x2="560"
            y2="390"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#15202a" />
            <stop offset=".55" stopColor="#0d1318" />
            <stop offset="1" stopColor="#19232c" />
          </linearGradient>
          <linearGradient id="machine-steel" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#b6c0ca" />
            <stop offset=".45" stopColor="#687480" />
            <stop offset="1" stopColor="#36414b" />
          </linearGradient>
          <linearGradient
            id="machine-workpiece"
            x1="250"
            y1="320"
            x2="490"
            y2="368"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#b9c3cb" />
            <stop offset=".48" stopColor="#717e89" />
            <stop offset="1" stopColor="#39434d" />
          </linearGradient>
          <pattern id="machine-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" stroke="#8da0b2" strokeOpacity=".12" />
          </pattern>
        </defs>

        <rect width="720" height="540" className="fill-ink" />
        <path d="M0 416H720M0 448H720" stroke="#53606c" strokeOpacity=".22" />
        <rect
          x="54"
          y="34"
          width="612"
          height="472"
          rx="18"
          fill="url(#machine-shell)"
          stroke="#788590"
          strokeOpacity=".6"
        />
        <rect
          x="82"
          y="62"
          width="484"
          height="322"
          rx="7"
          fill="url(#machine-glass)"
          stroke="#73818d"
          strokeOpacity=".55"
        />
        <rect x="92" y="72" width="464" height="302" fill="url(#machine-grid)" />
        <path d="M108 83V365M540 83V365" stroke="#b1bac1" strokeOpacity=".25" strokeWidth="4" />
        <path d="M119 94V356M529 94V356" stroke="#4e5a65" strokeWidth="5" />

        <g className="machine-head">
          <rect
            x="267"
            y="108"
            width="190"
            height="46"
            rx="5"
            fill="url(#machine-steel)"
            stroke="#d3d9df"
            strokeOpacity=".65"
          />
          <path d="M280 119H444M280 143H444" stroke="#29323a" strokeOpacity=".7" strokeWidth="3" />
          <rect
            x="313"
            y="153"
            width="98"
            height="92"
            rx="5"
            fill="url(#machine-shell)"
            stroke="#9ba7b1"
            strokeOpacity=".65"
          />
          <path d="M324 169H400M324 181H400" stroke="#aab4bd" strokeOpacity=".3" strokeWidth="3" />
          <rect x="338" y="238" width="48" height="26" rx="3" fill="url(#machine-steel)" />
          <g className="machine-spindle">
            <rect x="350" y="260" width="24" height="48" rx="3" fill="url(#machine-steel)" />
            <path
              d="M346 270H378M350 280H374"
              stroke="#e1e6ea"
              strokeOpacity=".55"
              strokeWidth="2"
            />
            <path d="M354 308H370L367 328H357L354 308Z" fill="#242c33" stroke="#9ba7b1" />
            <path d="M358 328H366L362 342L358 328Z" fill="#bdc7cf" />
            <circle cx="362" cy="342" r="3" className="fill-signal" />
          </g>
        </g>

        <g className="machine-workpiece">
          <path
            d="M246 326H478V359H246V326Z"
            fill="url(#machine-workpiece)"
            stroke="#c3ccd3"
            strokeOpacity=".72"
          />
          <path
            d="M262 326V359M300 326V359M338 326V359M386 326V359M424 326V359M462 326V359"
            stroke="#27313a"
            strokeOpacity=".75"
            strokeWidth="3"
          />
          <path d="M272 336H451" className="machine-cut-line" stroke="#76b8ff" strokeWidth="2" />
          <circle cx="282" cy="346" r="4" fill="#263039" stroke="#d0d6dc" strokeOpacity=".7" />
          <circle cx="442" cy="346" r="4" fill="#263039" stroke="#d0d6dc" strokeOpacity=".7" />
        </g>

        <path
          d="M177 358H516V376H177V358Z"
          fill="url(#machine-steel)"
          stroke="#b8c2ca"
          strokeOpacity=".5"
        />
        <path d="M190 376V391M503 376V391" stroke="#67737e" strokeWidth="8" />
        <path
          d="M143 393H545L570 414H118L143 393Z"
          fill="url(#machine-shell)"
          stroke="#788590"
          strokeOpacity=".45"
        />
        <path d="M150 415H538M164 429H522" stroke="#8d99a4" strokeOpacity=".35" strokeWidth="3" />

        <rect
          x="583"
          y="119"
          width="57"
          height="169"
          rx="6"
          fill="#171d23"
          stroke="#73818d"
          strokeOpacity=".7"
        />
        <rect x="592" y="131" width="39" height="41" rx="3" fill="#0c141b" stroke="#6b8498" />
        <path d="M598 161L605 151L612 157L624 140" stroke="#4f9df0" strokeWidth="2" />
        <circle cx="601" cy="191" r="5" className="machine-status-light fill-signal" />
        <circle cx="619" cy="191" r="5" fill="#78d8a0" />
        <rect x="595" y="207" width="33" height="7" rx="3.5" fill="#697783" />
        <rect x="595" y="222" width="33" height="7" rx="3.5" fill="#697783" />
        <rect x="595" y="237" width="33" height="7" rx="3.5" fill="#697783" />

        <path d="M72 466H648" stroke="#aab4bd" strokeOpacity=".2" />
        <circle cx="94" cy="52" r="3" fill="#aab4bd" />
        <circle cx="626" cy="52" r="3" fill="#aab4bd" />
      </svg>
      <div className="machine-scene-label absolute top-4 left-4 z-10 inline-flex items-center gap-2 border border-border/80 bg-ink/90 px-3 py-2 text-xs font-semibold tracking-[0.12em] text-foreground uppercase">
        <span className="machine-status-light size-2 rounded-full bg-signal" />
        CNC / VMC machining
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink via-ink/90 to-transparent px-5 pt-16 pb-5 md:px-7 md:pb-7">
        <p className="font-display text-lg font-semibold text-foreground md:text-xl">
          Precision in motion
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          A controlled tool path. A component made to fit.
        </p>
      </figcaption>
    </figure>
  );
}
