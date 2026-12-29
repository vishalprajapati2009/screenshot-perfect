import { cn } from "@/lib/utils";

export function PumpAssemblyScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 620"
      fill="none"
      aria-hidden="true"
      className={cn("pump-assembly-scene", className)}
    >
      <defs>
        <linearGradient
          id="pump-bg"
          x1="72"
          y1="40"
          x2="680"
          y2="580"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#17242e" />
          <stop offset=".52" stopColor="#0b1218" />
          <stop offset="1" stopColor="#080b0f" />
        </linearGradient>
        <radialGradient
          id="pump-aura"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(0 260 -330 0 380 310)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#28649a" stopOpacity=".46" />
          <stop offset=".58" stopColor="#18364f" stopOpacity=".2" />
          <stop offset="1" stopColor="#0b1117" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="pump-steel"
          x1="270"
          y1="330"
          x2="470"
          y2="330"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#202a31" />
          <stop offset=".08" stopColor="#dce3e7" />
          <stop offset=".17" stopColor="#596771" />
          <stop offset=".36" stopColor="#aeb9c0" />
          <stop offset=".49" stopColor="#f1f3f4" />
          <stop offset=".63" stopColor="#596771" />
          <stop offset=".82" stopColor="#c5cdd2" />
          <stop offset=".93" stopColor="#3c4851" />
          <stop offset="1" stopColor="#141b20" />
        </linearGradient>
        <linearGradient
          id="pump-cylinder"
          x1="294"
          y1="330"
          x2="466"
          y2="330"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#242e35" />
          <stop offset=".07" stopColor="#dce3e7" />
          <stop offset=".15" stopColor="#73808a" />
          <stop offset=".31" stopColor="#303a42" />
          <stop offset=".46" stopColor="#bbc5cb" />
          <stop offset=".55" stopColor="#eef1f3" />
          <stop offset=".69" stopColor="#66737d" />
          <stop offset=".84" stopColor="#c9d1d6" />
          <stop offset=".94" stopColor="#39454e" />
          <stop offset="1" stopColor="#171f25" />
        </linearGradient>
        <linearGradient
          id="pump-cap"
          x1="282"
          y1="205"
          x2="475"
          y2="280"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e1e7ea" />
          <stop offset=".2" stopColor="#798791" />
          <stop offset=".5" stopColor="#2b353e" />
          <stop offset=".8" stopColor="#b7c1c8" />
          <stop offset="1" stopColor="#303a43" />
        </linearGradient>
        <linearGradient
          id="pump-valve"
          x1="286"
          y1="408"
          x2="469"
          y2="494"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#d0d9de" />
          <stop offset=".26" stopColor="#55636e" />
          <stop offset=".56" stopColor="#26313a" />
          <stop offset=".8" stopColor="#8996a0" />
          <stop offset="1" stopColor="#202930" />
        </linearGradient>
        <linearGradient
          id="pump-port"
          x1="205"
          y1="430"
          x2="302"
          y2="472"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#dce3e7" />
          <stop offset=".2" stopColor="#53616c" />
          <stop offset=".48" stopColor="#d5dde2" />
          <stop offset=".76" stopColor="#56636e" />
          <stop offset="1" stopColor="#202930" />
        </linearGradient>
        <linearGradient
          id="pump-nozzle"
          x1="342"
          y1="476"
          x2="415"
          y2="565"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e1e6e9" />
          <stop offset=".22" stopColor="#71808a" />
          <stop offset=".5" stopColor="#28333b" />
          <stop offset=".76" stopColor="#c3ccd2" />
          <stop offset="1" stopColor="#354049" />
        </linearGradient>
        <linearGradient
          id="pump-sheen"
          x1="285"
          y1="300"
          x2="475"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#72baff" stopOpacity="0" />
          <stop offset=".5" stopColor="#c2e8ff" stopOpacity=".78" />
          <stop offset="1" stopColor="#72baff" stopOpacity="0" />
        </linearGradient>
        <pattern id="pump-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" stroke="#90a5b5" strokeOpacity=".12" />
        </pattern>
        <pattern id="pump-brushed" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M1 0V8M5 0V8" stroke="#f3f6f7" strokeOpacity=".24" />
        </pattern>
        <clipPath id="pump-cylinder-clip">
          <path d="M294 269C294 252 332 238 380 238S466 252 466 269V411C466 432 427 448 380 448S294 432 294 411V269Z" />
        </clipPath>
        <clipPath id="pump-frame-clip" clipPathUnits="userSpaceOnUse">
          <rect x="10" y="10" width="740" height="600" rx="32" />
        </clipPath>
        <filter id="pump-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <filter id="pump-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="14" />
          <feOffset dy="14" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".45" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g clipPath="url(#pump-frame-clip)">
        <rect width="760" height="620" fill="url(#pump-bg)" />
        <rect width="760" height="620" fill="url(#pump-aura)" />
        <rect x="34" y="32" width="692" height="540" fill="url(#pump-grid)" opacity=".3" />
        <path d="M34 494H726M34 530H726M34 566H726" stroke="#7f93a3" strokeOpacity=".16" />
        <path
          d="M86 62V534M674 62V534M86 534 380 592 674 534"
          stroke="#7990a1"
          strokeOpacity=".17"
        />
        <ellipse
          cx="380"
          cy="415"
          rx="238"
          ry="166"
          fill="#2f86d3"
          fillOpacity=".15"
          filter="url(#pump-glow)"
        />
        <path className="pump-assembly-axis" d="M380 82V559" stroke="#91b4d2" strokeOpacity=".28" />
        <path
          d="M216 109H276M484 109H544M216 109v35M544 109v35"
          stroke="#a3b6c4"
          strokeOpacity=".3"
        />
        <circle cx="216" cy="109" r="3" fill="#83c2ff" />
        <circle cx="544" cy="109" r="3" fill="#83c2ff" />
        <ellipse cx="380" cy="558" rx="190" ry="25" fill="#000" fillOpacity=".45" />

        <g transform="translate(380 330) scale(1.15) translate(-380 -330)">
          <g className="pump-casing" filter="url(#pump-shadow)">
            <path
              d="M294 269C294 252 332 238 380 238S466 252 466 269V411C466 432 427 448 380 448S294 432 294 411V269Z"
              fill="url(#pump-cylinder)"
              stroke="#d7dfe4"
              strokeOpacity=".7"
            />
            <path
              d="M294 269C294 252 332 238 380 238S466 252 466 269V411C466 432 427 448 380 448S294 432 294 411V269Z"
              fill="url(#pump-brushed)"
              opacity=".22"
              clipPath="url(#pump-cylinder-clip)"
            />
            <ellipse
              cx="380"
              cy="269"
              rx="86"
              ry="30"
              fill="#4a5863"
              stroke="#e1e7eb"
              strokeOpacity=".65"
            />
            <ellipse
              cx="380"
              cy="269"
              rx="70"
              ry="21"
              fill="#111920"
              stroke="#9eacb6"
              strokeOpacity=".7"
            />
            <ellipse
              cx="380"
              cy="269"
              rx="51"
              ry="15"
              fill="#05090d"
              stroke="#50616e"
              strokeOpacity=".8"
            />
            <path
              d="M301 291V407M312 292V412"
              stroke="#edf2f4"
              strokeOpacity=".26"
              strokeWidth="3"
            />
            <path
              d="M448 291V407M437 292V412"
              stroke="#0a1015"
              strokeOpacity=".68"
              strokeWidth="4"
            />
            <path
              d="M328 286V417M340 283V420M420 283V420M432 286V417"
              stroke="#d6dfe4"
              strokeOpacity=".16"
            />
            <path
              className="pump-metal-sheen"
              d="M299 315H461"
              stroke="url(#pump-sheen)"
              strokeWidth="5"
            />
            <path d="M297 319H463M297 384H463" stroke="#e6ecef" strokeOpacity=".18" />
            <path d="M299 323H461M299 388H461" stroke="#11181e" strokeOpacity=".22" />
            <ellipse
              cx="380"
              cy="411"
              rx="85"
              ry="29"
              fill="#35414a"
              stroke="#c4cdd3"
              strokeOpacity=".52"
            />
            <ellipse
              cx="380"
              cy="411"
              rx="63"
              ry="20"
              fill="#10171d"
              stroke="#8a99a4"
              strokeOpacity=".62"
            />
          </g>

          <g
            className="pump-assembly-path"
            stroke="#6fbaff"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          >
            <path d="M380 174V207M380 290V321M284 453H250M510 453H476M380 491V518" />
          </g>

          <g className="pump-piston pump-component">
            <path
              d="M365 116H395V135H365V116Z"
              fill="url(#pump-steel)"
              stroke="#dce3e7"
              strokeOpacity=".62"
            />
            <path
              d="M371 91H389V250H371V91Z"
              fill="url(#pump-steel)"
              stroke="#cdd6dc"
              strokeOpacity=".58"
            />
            <path d="M376 101V244" stroke="#f4f6f7" strokeOpacity=".42" strokeWidth="2" />
            <path
              d="M355 248H405V259H355V248Z"
              fill="#28333c"
              stroke="#bec8ce"
              strokeOpacity=".58"
            />
            <ellipse
              cx="380"
              cy="259"
              rx="35"
              ry="10"
              fill="#53616b"
              stroke="#d0d8dd"
              strokeOpacity=".68"
            />
            <path
              d="M350 259V277C350 284 363 290 380 290S410 284 410 277V259"
              fill="url(#pump-steel)"
            />
            <path
              d="M356 270C356 276 367 281 380 281S404 276 404 270"
              stroke="#eaf0f3"
              strokeOpacity=".66"
            />
          </g>

          <g className="pump-top-cap pump-component">
            <path
              d="M289 233C289 217 330 204 380 204S471 217 471 233V259C471 276 430 289 380 289S289 276 289 259V233Z"
              fill="url(#pump-cap)"
              stroke="#dce3e7"
              strokeOpacity=".7"
            />
            <ellipse
              cx="380"
              cy="233"
              rx="91"
              ry="29"
              fill="url(#pump-cap)"
              stroke="#f0f3f5"
              strokeOpacity=".72"
            />
            <ellipse
              cx="380"
              cy="233"
              rx="49"
              ry="15"
              fill="#141b21"
              stroke="#c0cbd2"
              strokeOpacity=".75"
            />
            <ellipse
              cx="380"
              cy="233"
              rx="26"
              ry="8"
              fill="#060a0e"
              stroke="#798a96"
              strokeOpacity=".68"
            />
            <path
              d="M305 251C305 265 338 276 380 276S455 265 455 251"
              stroke="#f0f4f6"
              strokeOpacity=".42"
            />
            <g fill="#12191f" stroke="#dde4e8" strokeOpacity=".7">
              <circle cx="314" cy="234" r="5" />
              <circle cx="446" cy="234" r="5" />
              <circle cx="380" cy="212" r="5" />
            </g>
          </g>

          <g className="pump-valve-block pump-component">
            <path
              d="M286 415 310 402H450L474 415V476L450 491H310L286 476V415Z"
              fill="url(#pump-valve)"
              stroke="#e0e6ea"
              strokeOpacity=".68"
            />
            <path d="M302 416H458V476H302V416Z" stroke="#e5ebee" strokeOpacity=".24" />
            <path d="M319 423H441V431H319V423Z" fill="#11181e" fillOpacity=".6" />
            <path d="M314 449H446" stroke="#11181e" strokeOpacity=".74" strokeWidth="3" />
            <path d="M326 463H434" stroke="#eff3f5" strokeOpacity=".22" strokeWidth="2" />
            <g fill="#131a20" stroke="#e2e8eb" strokeOpacity=".7" strokeWidth="2">
              <circle cx="305" cy="420" r="7" />
              <circle cx="455" cy="420" r="7" />
              <circle cx="305" cy="473" r="7" />
              <circle cx="455" cy="473" r="7" />
            </g>
            <circle cx="380" cy="449" r="18" fill="#172129" stroke="#aebbc4" strokeOpacity=".66" />
            <circle cx="380" cy="449" r="8" fill="#070b0f" stroke="#6aa9dc" strokeOpacity=".85" />
          </g>

          <g className="pump-left-port pump-component">
            <path
              d="M281 433H246V473H281L296 462V444L281 433Z"
              fill="url(#pump-port)"
              stroke="#dce3e7"
              strokeOpacity=".62"
            />
            <path
              d="M247 439H217V467H247V439Z"
              fill="url(#pump-steel)"
              stroke="#e3e8eb"
              strokeOpacity=".66"
            />
            <path d="M217 445H199V461H217" fill="#3c4852" stroke="#d7dfe4" strokeOpacity=".56" />
            <path
              d="M258 436V470M267 436V470"
              stroke="#11181e"
              strokeOpacity=".6"
              strokeWidth="3"
            />
            <ellipse
              cx="198"
              cy="453"
              rx="6"
              ry="9"
              fill="#10171d"
              stroke="#b8c4cc"
              strokeOpacity=".68"
            />
          </g>
          <g className="pump-right-port pump-component">
            <path
              d="M479 433H514V473H479L464 462V444L479 433Z"
              fill="url(#pump-port)"
              stroke="#dce3e7"
              strokeOpacity=".62"
            />
            <path
              d="M513 439H543V467H513V439Z"
              fill="url(#pump-steel)"
              stroke="#e3e8eb"
              strokeOpacity=".66"
            />
            <path d="M543 445H561V461H543" fill="#3c4852" stroke="#d7dfe4" strokeOpacity=".56" />
            <path
              d="M502 436V470M493 436V470"
              stroke="#11181e"
              strokeOpacity=".6"
              strokeWidth="3"
            />
            <ellipse
              cx="562"
              cy="453"
              rx="6"
              ry="9"
              fill="#10171d"
              stroke="#b8c4cc"
              strokeOpacity=".68"
            />
          </g>
          <g className="pump-nozzle pump-component">
            <path
              d="M347 477H413V493H347V477Z"
              fill="url(#pump-nozzle)"
              stroke="#e3e9ec"
              strokeOpacity=".62"
            />
            <path
              d="M354 492H406V521L395 535H365L354 521V492Z"
              fill="url(#pump-nozzle)"
              stroke="#e4eaed"
              strokeOpacity=".68"
            />
            <path
              d="M365 500V520M375 500V525M385 500V525M395 500V520"
              stroke="#10171c"
              strokeOpacity=".55"
              strokeWidth="2"
            />
            <path
              d="M365 535H395L389 556H371L365 535Z"
              fill="#4b5963"
              stroke="#d5dde2"
              strokeOpacity=".66"
            />
            <path
              d="M372 556H388L384 570H376L372 556Z"
              fill="#cad3d9"
              stroke="#f0f3f5"
              strokeOpacity=".72"
            />
            <path d="M377 560V567" stroke="#202a31" strokeWidth="2" />
          </g>

          <path d="M271 309H489" stroke="url(#pump-sheen)" strokeWidth="2" />
          <circle
            className="pump-fit-glow"
            cx="380"
            cy="451"
            r="25"
            fill="#58adff"
            fillOpacity=".5"
            filter="url(#pump-glow)"
          />
          <path d="M288 278H472" stroke="#eaf0f3" strokeOpacity=".44" />
          <path d="M294 283V296M466 283V296" stroke="#c1ccd3" strokeOpacity=".48" />
          <path d="M217 453H176M543 453H584" stroke="#84bded" strokeOpacity=".42" />
          <circle cx="176" cy="453" r="3" fill="#83c2ff" />
          <circle cx="584" cy="453" r="3" fill="#83c2ff" />
          <g fill="#82c5ff" opacity=".8">
            <circle className="pump-particle" cx="267" cy="331" r="2" />
            <circle className="pump-particle" cx="489" cy="328" r="2.5" />
            <circle className="pump-particle" cx="302" cy="364" r="1.5" />
            <circle className="pump-particle" cx="458" cy="361" r="2" />
          </g>
        </g>
      </g>
      <rect x="10" y="10" width="740" height="600" rx="32" stroke="#9eafbc" strokeOpacity=".24" />
    </svg>
  );
}
