export const Logo = () => (
  <svg className="logo" role="img" aria-label="Drapeau britannique et cœur rouge" viewBox="0 0 100 100">
    <defs>
      <clipPath id="logo-contour">
        <rect x="2" y="12" width="88" height="64" rx="9" />
      </clipPath>
      <clipPath id="logo-croix">
        <path d="M46 44H2V12zM46 44V12H90zM46 44H90V76zM46 44V76H2z" />
      </clipPath>
    </defs>
    <g clipPath="url(#logo-contour)">
      <path fill="#012169" d="M2 12h88v64H2z" />
      <path d="M2 12l88 64M90 12L2 76" stroke="#fff" strokeWidth="13" />
      <path d="M2 12l88 64M90 12L2 76" clipPath="url(#logo-croix)" stroke="#c8102e" strokeWidth="8" />
      <path d="M46 12v64M2 44h88" stroke="#fff" strokeWidth="21" />
      <path d="M46 12v64M2 44h88" stroke="#c8102e" strokeWidth="12" />
    </g>
    <path
      transform="translate(50 46) scale(2.05)"
      d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z"
      fill="#e8112d"
      stroke="#fff"
      strokeWidth="2.4"
      strokeLinejoin="round"
      paintOrder="stroke"
    />
  </svg>
);

export const Coeur = () => (
  <svg className="coeur" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
  </svg>
);

export const Tamise = () => (
  <svg
    className="tamise"
    viewBox="0 0 1200 340"
    preserveAspectRatio="xMidYMax meet"
    role="img"
    aria-label="La Tamise au crépuscule, avec Big Ben, le London Eye, Tower Bridge et un bateau"
  >
    <defs>
      <linearGradient id="tamise" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a85a6b" />
        <stop offset="1" stopColor="#2a0a1c" />
      </linearGradient>
    </defs>

    <path
      id="immeubles"
      d="M0 250V205h40v-20h46v30h50v-24h34v14h70v-30h40v36h60v-18h52v22h80v-14h60v10h70v-22h44v30h60V160l18-28 18 28v50h50V120q24-18 48 0v90h40v-38h40v-16h30v40h60v-20h70v28h60v16H1200v36z"
      fill="#8d4a60"
      opacity=".75"
    />
    <use href="#immeubles" x="-1200" />
    <use href="#immeubles" x="1200" />
    <circle cx="640" cy="208" r="52" fill="#f8dcc0" />
    <g fill="#f7b9c0">
      <g transform="translate(568 72) rotate(-14 18 18) scale(1.5)" opacity="0.95">
        <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
      </g>
      <g transform="translate(622 118) rotate(10 12 12) scale(1)" opacity="0.75">
        <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
      </g>
      <g transform="translate(690 60) rotate(14 21.6 21.6) scale(1.8)" opacity="1">
        <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
      </g>
      <g transform="translate(748 112) rotate(-10 14.399999999999999 14.399999999999999) scale(1.2)" opacity="0.8">
        <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
      </g>
      <g transform="translate(556 136) rotate(12 10.2 10.2) scale(0.85)" opacity="0.65">
        <path d="M12 21C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5.5 5 5 0 0 1 22 7.5C22 11.5 19 15 12 21z" />
      </g>
    </g>
    <rect x="-2400" y="250" width="6000" height="92" fill="url(#tamise)" />
    <path
      d="M585 256h110M560 270h160M600 284h84M575 300h130M610 318h62"
      stroke="#f8dcc0"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity=".75"
    />
    <g fill="#22071a">
      <path d="M96 252V200h150v-16l8-16 8 16v16h14V96h-4V84h6l16-46 16 46h6v12h-4v156z" />
      <path d="M96 200l6-14 6 14m24 0 6-14 6 14m24 0 6-14 6 14m24 0 6-14 6 14" />
    </g>
    <circle cx="294" cy="112" r="13" fill="#ffe7b8" />
    <path d="M294 112v-9m0 9 6 4" stroke="#22071a" strokeWidth="2.5" />
    <g fill="#f3c79c">
      <path d="M110 212h7v18h-7zm20 0h7v18h-7zm20 0h7v18h-7zm20 0h7v18h-7zm20 0h7v18h-7zm20 0h7v18h-7z" />
    </g>
    <g stroke="#22071a" fill="none">
      <circle cx="452" cy="158" r="82" strokeWidth="7" />
      <path
        d="M452 76v164M370 158h164M394 100l116 116M510 100 394 216M421 82l62 152M483 82l-62 152M376 127l152 62M376 189l152-62"
        strokeWidth="1.6"
      />
      <path d="M452 158 412 252M452 158l40 94" strokeWidth="8" />
    </g>
    <g fill="#22071a">
      <path d="M842 252V120l6-10V96l12-26 12 26v14l6 10h4l0 0v132zM1002 252V120l6-10V96l12-26 12 26v14l6 10h4v132z" />
      <path d="M880 134h124v9H880zM880 154h124v6H880zM740 236h3000v14H740z" />
      <path d="M742 236Q820 226 846 140l4 6Q826 232 760 238zM1140 236Q1064 226 1038 140l-4 6q24 86 90 92z" />
    </g>
    <g fill="#f3c79c">
      <path d="M854 168h12v18h-12zm0 32h12v18h-12zM1014 168h12v18h-12zm0 32h12v18h-12z" />
    </g>
    <g>
      <path d="M676 296h150l-14 20H690z" fill="#fff" />
      <path d="M700 280h96l12 16H694z" fill="#fff" />
      <path d="M706 284h86l6 8h-94z" fill="#8a1c3b" />
      <path d="M678 302h146l-3 5H682z" fill="#8a1c3b" />
    </g>
  </svg>
);
