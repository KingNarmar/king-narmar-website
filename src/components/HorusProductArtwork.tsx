import { HORUS_ASSETS } from "../features/horus-product/presentation/horusProductContent";

export function HorusProductArtwork({ alt, caption }: { alt: string; caption: string }) {
  return (
    <figure className="horus-artwork">
      <svg viewBox="0 0 1000 660" role="img" aria-label={alt}>
        <defs>
          <linearGradient id="horus-metal" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#536275" /><stop offset=".32" stopColor="#151d2b" /><stop offset="1" stopColor="#080b12" />
          </linearGradient>
          <linearGradient id="horus-base" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#9ca8b7" /><stop offset="1" stopColor="#303a48" />
          </linearGradient>
          <radialGradient id="horus-art-glow">
            <stop stopColor="#38bdf8" stopOpacity=".26" /><stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
          <filter id="horus-device-shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#000" floodOpacity=".55" />
          </filter>
        </defs>
        <ellipse cx="520" cy="330" rx="490" ry="320" fill="url(#horus-art-glow)" />
        <ellipse cx="520" cy="595" rx="440" ry="34" fill="#000" opacity=".32" />
        <g filter="url(#horus-device-shadow)">
          <rect x="146" y="42" width="738" height="432" rx="19" fill="url(#horus-metal)" stroke="#7c899c" strokeWidth="2" />
          <image href={`${HORUS_ASSETS}/dashboard.png`} x="162" y="58" width="706" height="397" />
          <circle cx="515" cy="49" r="2.5" fill="#9ba9ba" />
          <path d="M474 474h82l16 70h-114z" fill="url(#horus-base)" />
          <rect x="418" y="542" width="194" height="12" rx="6" fill="url(#horus-base)" />
        </g>
        <g filter="url(#horus-device-shadow)">
          <rect x="44" y="309" width="474" height="288" rx="13" fill="url(#horus-metal)" stroke="#788597" strokeWidth="2" />
          <image href={`${HORUS_ASSETS}/trips.png`} x="56" y="322" width="450" height="253" />
          <path d="M23 585h516l28 13q0 8-26 10H22q-18-3-22-10z" fill="url(#horus-base)" />
          <path d="M223 585h111l-8 6h-95z" fill="#5a6879" />
        </g>
        <g filter="url(#horus-device-shadow)" fontFamily="Arial, sans-serif">
          <rect x="565" y="308" width="315" height="243" rx="18" fill="url(#horus-metal)" stroke="#788597" strokeWidth="2" />
          <rect x="578" y="321" width="289" height="217" rx="7" fill="#f5f5fb" />
          <rect x="578" y="321" width="289" height="31" rx="7" fill="#385886" />
          <text x="592" y="341" fontSize="13" fontWeight="700" fill="#fff">H.O.R.U.S · Fleet</text>
          {["Tractor heads", "Trailers", "Vehicle availability"].map((label, index) => (
            <g key={label} transform={`translate(590 ${364 + index * 52})`}>
              <rect width="265" height="44" rx="6" fill="#e9edf7" stroke="#c4ccda" />
              <rect x="10" y="10" width="24" height="24" rx="5" fill="#d0ddf1" />
              <path d="M15 19h10v8H15zm10 3h5l3 5h-8z" fill="#385886" />
              <text x="44" y="27" fill="#25344c" fontSize="12" fontWeight="600">{label}</text>
            </g>
          ))}
        </g>
        <g filter="url(#horus-device-shadow)" fontFamily="Arial, sans-serif">
          <rect x="827" y="367" width="142" height="255" rx="22" fill="url(#horus-metal)" stroke="#9ba7b8" strokeWidth="2" />
          <rect x="836" y="377" width="124" height="234" rx="15" fill="#f5f5fb" />
          <rect x="873" y="382" width="50" height="8" rx="4" fill="#101827" />
          <text x="847" y="412" fill="#202b40" fontSize="13" fontWeight="700">Dashboard</text>
          {[["Delivered trips", "5"], ["Available vehicles", "3"], ["Net profit", "AED 40,890"]].map(([label, value], index) => (
            <g key={label} transform={`translate(845 ${423 + index * 49})`}>
              <rect width="106" height="43" rx="5" fill="#e9edf7" stroke="#c4ccda" />
              <text x="7" y="15" fontSize="8.5" fill="#385886">{label}</text>
              <text x="7" y="32" fontSize="12" fontWeight="700" fill="#202b40">{value}</text>
            </g>
          ))}
          <rect x="873" y="603" width="50" height="3" rx="1.5" fill="#64748b" />
        </g>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
