import React from "react";

// =====================================================================
// Hiasan vektor untuk halaman awal. Semuanya SVG inline: tanpa gambar,
// tanpa tekstur raster. Semua hiasan berada di belakang isi, tidak bisa
// disentuh (pointer-events: none) dan disembunyikan dari pembaca layar.
// =====================================================================

// Warna acuan desain halaman awal.
export const DASH = {
  canvas: "#F4F1E8",
  canvasSoft: "#FAF8F1",
  ink: "#203F32",
  stok: "#243653",
  kas: "#17452F",
  agenda: "#15504B",
  terracotta: "#C66A22",
  amber: "#E9952E",
  muted: "#68716D",
  cardMuted: "#D7E0DD",
};

export const DASH_CARD_SHADOW = "0 10px 24px rgba(24,39,31,0.10)";
export const DASH_BUTTON_SHADOW = "0 5px 16px rgba(24,39,31,0.10)";

const FILL = { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" };

// Daun: bentuk elips runcing dengan tulang daun tipis.
function Leaf({ x, y, r = 0, s = 1, fill, rib }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C 8 -13 26 -13 36 0 C 26 13 8 13 0 0 Z" fill={fill} />
      {rib ? <path d="M3 0 H 30" stroke={rib} strokeWidth="1" strokeLinecap="round" fill="none" /> : null}
    </g>
  );
}

// ---------------------------------------------------------------------
// Pemandangan kecil di belakang header: matahari, burung, bukit, rumah.
// Berada di sisi kanan, jauh dari kapsul tanggal dan tombol.
// ---------------------------------------------------------------------
export function HeaderScene() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-110 0 470 150"
      preserveAspectRatio="xMaxYMax meet"
      style={{ position: "absolute", right: -20, bottom: -14, height: 150, width: "auto", pointerEvents: "none" }}
    >
      {/* matahari */}
      <circle cx="250" cy="52" r="48" fill="#FBEFD0" opacity="0.55" />
      <circle cx="250" cy="52" r="34" fill="#F8DFA6" opacity="0.9" />
      {/* burung */}
      <path d="M198 40 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="#7B8A80" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M222 28 q4 -5 8 0 q4 -5 8 0" fill="none" stroke="#7B8A80" strokeWidth="1.3" strokeLinecap="round" />
      {/* bukit */}
      <path d="M-110 126 C-60 104 -20 112 30 118 C70 98 100 100 142 114 C200 94 262 98 360 110 L360 150 L-110 150 Z" fill="#E3E8D0" />
      <path d="M-20 150 C40 128 100 126 150 134 C190 118 214 118 246 124 C296 112 334 114 360 122 L360 150 Z" fill="#CFDDB6" />
      {/* pohon kiri */}
      <rect x="226" y="108" width="3" height="16" rx="1.5" fill="#6B5B45" />
      <circle cx="227.5" cy="102" r="13" fill="#6E9B58" />
      <circle cx="221" cy="108" r="9" fill="#5B8A4A" />
      {/* sayap rumah */}
      <polygon points="234,104 258,86 282,104" fill="#2A3F55" />
      <rect x="240" y="102" width="34" height="22" fill="#EBDDBF" />
      <rect x="251" y="107" width="10" height="10" rx="1" fill="#F2B54E" />
      {/* cerobong dan atap utama */}
      <rect x="312" y="60" width="6" height="16" fill="#2A3F55" />
      <polygon points="262,90 298,62 336,90" fill="#2A3F55" />
      <rect x="268" y="88" width="62" height="36" fill="#F5E8CE" />
      <rect x="276" y="95" width="12" height="15" rx="1" fill="#F2B54E" />
      <rect x="294" y="95" width="12" height="15" rx="1" fill="#F2B54E" />
      <rect x="313" y="102" width="10" height="22" rx="1.5" fill="#C66A22" />
      {/* pohon kanan */}
      <rect x="346" y="100" width="3.5" height="24" rx="1.5" fill="#6B5B45" />
      <circle cx="348" cy="92" r="17" fill="#5B8A4A" />
      <circle cx="355" cy="102" r="11" fill="#6E9B58" />
      {/* semak depan */}
      <ellipse cx="266" cy="124" rx="16" ry="8" fill="#4F7C45" />
      <ellipse cx="334" cy="125" rx="14" ry="8" fill="#5B8A4A" />
      <ellipse cx="300" cy="128" rx="20" ry="7" fill="#4F7C45" />
      <path d="M-110 150 L-110 140 C-40 132 60 144 140 138 C240 130 322 138 360 132 L360 150 Z" fill="#BFD1A0" opacity="0.8" />
    </svg>
  );
}

// ---------------------------------------------------------------------
// Hiasan per kartu. viewBox 360x200, dijangkarkan ke sudut kanan bawah,
// jadi tetap pas walau tinggi kartu berbeda di tiap ukuran layar.
// ---------------------------------------------------------------------
export function CardDecorationStock() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 200" preserveAspectRatio="xMaxYMax slice" style={FILL}>
      <defs>
        <linearGradient id="dashContour" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#dashContour)" strokeWidth="1.2">
        <path d="M-10 160 C60 142 120 168 190 152 C250 138 310 154 370 140" />
        <path d="M-10 174 C70 158 130 182 200 168 C260 155 315 170 370 158" />
        <path d="M-10 188 C80 174 140 196 210 184 C270 173 320 186 370 176" />
      </g>
      <path d="M200 200 C225 158 285 140 360 150 L360 200 Z" fill="rgba(143,163,206,0.30)" />
      <path d="M250 200 C280 170 320 164 360 168 L360 200 Z" fill="rgba(171,186,222,0.30)" />
      <Leaf x={334} y={192} r={-72} s={1.15} fill="rgba(18,30,56,0.78)" rib="rgba(143,163,206,0.5)" />
      <Leaf x={340} y={194} r={-110} s={0.95} fill="rgba(18,30,56,0.68)" />
      <Leaf x={326} y={196} r={-38} s={0.8} fill="rgba(18,30,56,0.6)" />
    </svg>
  );
}

export function CardDecorationFinance() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 200" preserveAspectRatio="xMaxYMax slice" style={FILL}>
      <circle cx="300" cy="160" r="64" fill="rgba(255,255,255,0.05)" />
      <path d="M0 200 L0 178 C50 162 110 172 170 182 C230 192 290 170 360 162 L360 200 Z" fill="rgba(120,170,90,0.26)" />
      <path d="M120 200 C170 178 250 174 360 184 L360 200 Z" fill="rgba(160,205,120,0.30)" />
      <Leaf x={238} y={188} r={-62} s={0.9} fill="rgba(10,36,22,0.5)" rib="rgba(160,205,120,0.35)" />
      <Leaf x={244} y={190} r={-104} s={0.75} fill="rgba(10,36,22,0.42)" />
      {/* celengan sederhana */}
      <g transform="translate(292 180) scale(0.75)">
        <path d="M-36 -2 q-10 -4 -8 -14" fill="none" stroke="#BCD39C" strokeWidth="3" strokeLinecap="round" />
        <rect x="-24" y="14" width="11" height="13" rx="3" fill="#BCD39C" />
        <rect x="10" y="14" width="11" height="13" rx="3" fill="#BCD39C" />
        <ellipse cx="0" cy="0" rx="36" ry="24" fill="#CFE1B1" />
        <polygon points="-14,-20 -6,-34 4,-20" fill="#BCD39C" />
        <ellipse cx="34" cy="4" rx="8" ry="10" fill="#C2D8A2" />
        <circle cx="32" cy="2" r="1.5" fill="#17452F" opacity="0.6" />
        <circle cx="32" cy="8" r="1.5" fill="#17452F" opacity="0.6" />
        <circle cx="20" cy="-7" r="2.2" fill="#17452F" />
        <ellipse cx="-2" cy="-22" rx="10" ry="2.5" fill="#17452F" opacity="0.5" />
        <circle cx="-2" cy="-43" r="11" fill="#EEB04A" stroke="#D8962F" strokeWidth="1.5" />
        <text x="-2" y="-40" textAnchor="middle" fontSize="9" fontWeight="600" fill="#A8691A" fontFamily="'Outfit', sans-serif">
          Rp
        </text>
      </g>
    </svg>
  );
}

export function CardDecorationAgenda() {
  const cells = [
    [-28, -26], [-14, -26], [0, -26], [14, -26],
    [-28, -14], [-14, -14], [0, -14], [14, -14],
    [-28, -2], [-14, -2], [0, -2], [14, -2],
  ];
  const checks = [0, 1, 2, 4];
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 200" preserveAspectRatio="xMaxYMax slice" style={FILL}>
      <circle cx="312" cy="190" r="72" fill="rgba(255,255,255,0.05)" />
      <path d="M150 200 C190 174 260 168 360 178 L360 200 Z" fill="rgba(255,255,255,0.07)" />
      <Leaf x={262} y={196} r={-74} s={1.0} fill="rgba(80,150,100,0.55)" rib="rgba(220,230,221,0.35)" />
      <Leaf x={352} y={198} r={-104} s={0.95} fill="rgba(80,150,100,0.5)" />
      {/* lembar kalender abstrak */}
      <g transform="translate(300 190) rotate(-8) scale(0.92)">
        <rect x="-34" y="-42" width="72" height="52" rx="6" fill="#DCE6DD" opacity="0.88" />
        <rect x="-34" y="-42" width="72" height="11" rx="6" fill="rgba(21,80,75,0.35)" />
        <rect x="-22" y="-48" width="5" height="12" rx="2.5" fill="#E8EFE6" stroke="#15504B" strokeWidth="1" />
        <rect x="16" y="-48" width="5" height="12" rx="2.5" fill="#E8EFE6" stroke="#15504B" strokeWidth="1" />
        {cells.map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="11" height="8" rx="1.5" fill="rgba(21,80,75,0.16)" />
        ))}
        {checks.map((i) => {
          const [x, y] = cells[i];
          return (
            <path
              key={i}
              d={`M${x + 1.5} ${y + 4} l3 3 l5.5 -6.5`}
              fill="none"
              stroke="#2F8F57"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
      {/* jam kecil */}
      <g transform="translate(344 190) scale(0.9)">
        <circle r="15" fill="#15504B" stroke="#DCE6DD" strokeWidth="2.5" />
        <path d="M0 -8 V0 L6 4" fill="none" stroke="#DCE6DD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------
// Daun di dua sudut bawah halaman, di belakang kartu terakhir.
// ---------------------------------------------------------------------
export function BottomLeaves() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 390 110"
      preserveAspectRatio="xMidYMax slice"
      style={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: 110, pointerEvents: "none" }}
    >
      <path d="M0 110 L0 84 C80 66 160 90 240 80 C300 72 350 84 390 76 L390 110 Z" fill="#E4E8D0" opacity="0.85" />
      <Leaf x={6} y={112} r={-78} s={1.7} fill="#3F7A4F" rib="rgba(255,255,255,0.25)" />
      <Leaf x={20} y={114} r={-52} s={1.4} fill="#2F6340" />
      <Leaf x={-4} y={116} r={-104} s={1.3} fill="#5C9460" />
      <Leaf x={384} y={112} r={-102} s={1.7} fill="#3F7A4F" rib="rgba(255,255,255,0.25)" />
      <Leaf x={372} y={114} r={-128} s={1.4} fill="#2F6340" />
      <Leaf x={394} y={116} r={-76} s={1.3} fill="#5C9460" />
    </svg>
  );
}
