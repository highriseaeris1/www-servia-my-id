/* Made by Hideo Kojima, for Servia */
(function () {
  'use strict';

  /* Kumpulan lengkap Custom Inline SVG Berwarna untuk Aplikasi Servia & Panggung 3D */
  window.SERVIA_ICONS = {
    /* 4 Ikon 3D Melayang di Sekitar Ponsel (Persis video2.mp4) */
    orbitHome: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="orbHomeRoof" x1="12" y1="10" x2="52" y2="34" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FF7A59"/>
            <stop offset="1" stop-color="#E04F33"/>
          </linearGradient>
          <linearGradient id="orbHomeWall" x1="16" y1="28" x2="48" y2="54" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFFFFF"/>
            <stop offset="1" stop-color="#E6F7EE"/>
          </linearGradient>
        </defs>
        <path d="M14 28L32 13L50 28V50C50 52.2091 48.2091 54 46 54H18C15.7909 54 14 52.2091 14 50V28Z" fill="url(#orbHomeWall)" stroke="#D0E8DC" stroke-width="1.5"/>
        <path d="M8 30L32 10L56 30L51 34L32 18L13 34L8 30Z" fill="url(#orbHomeRoof)"/>
        <rect x="27" y="36" width="10" height="18" rx="3" fill="#29B373"/>
        <rect x="19" y="32" width="6" height="6" rx="1.5" fill="#5AD696"/>
        <rect x="39" y="32" width="6" height="6" rx="1.5" fill="#5AD696"/>
      </svg>
    `,

    orbitScooter: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="orbScootBody" x1="10" y1="16" x2="54" y2="48" gradientUnits="userSpaceOnUse">
            <stop stop-color="#38BDF8"/>
            <stop offset="1" stop-color="#0284C7"/>
          </linearGradient>
        </defs>
        <rect x="10" y="22" width="14" height="12" rx="3" fill="#F47B20"/>
        <path d="M12 26H22" stroke="#FFD8B8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="19" cy="46" r="7" fill="#1E293B" stroke="#94A3B8" stroke-width="2.5"/>
        <circle cx="46" cy="46" r="7" fill="#1E293B" stroke="#94A3B8" stroke-width="2.5"/>
        <path d="M16 42H36L42 26H35L32 36H22L18 32H14L16 42Z" fill="url(#orbScootBody)"/>
        <path d="M39 20H46" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="47" cy="24" r="3" fill="#FDE047"/>
      </svg>
    `,

    orbitBox: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 10L54 21V43L32 54L10 43V21L32 10Z" fill="#F59E0B"/>
        <path d="M32 10L54 21L32 32L10 21L32 10Z" fill="#FBBF24"/>
        <path d="M32 32V54L54 43V21L32 32Z" fill="#D97706"/>
        <path d="M21 15.5L43 26.5V35L38 37.5V29L16 18L21 15.5Z" fill="#FEF3C7" opacity="0.9"/>
        <circle cx="46" cy="18" r="8" fill="#1D935E"/>
        <path d="M42.5 18L45 20.5L49.5 15.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    orbitLayers: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="26" width="32" height="22" rx="5" transform="rotate(-12 14 26)" fill="#F47B20"/>
        <rect x="16" y="20" width="32" height="22" rx="5" transform="rotate(-4 16 20)" fill="#29B373"/>
        <rect x="18" y="16" width="32" height="22" rx="5" fill="#0D4F33"/>
        <circle cx="26" cy="24" r="3.5" fill="#5AD696"/>
        <path d="M33 24H44" stroke="#E6F7EE" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M24 31H42" stroke="#5AD696" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,

    /* Ilustrasi Banner Kiri: Skuter Pengantar Katering */
    bannerScooter: `
      <svg viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="48" cy="64" rx="36" ry="5" fill="#093522" opacity="0.22"/>
        <rect x="14" y="22" width="22" height="18" rx="4" fill="#F47B20" stroke="#FFFFFF" stroke-width="1.5"/>
        <path d="M19 29H31" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        <path d="M19 34H27" stroke="#FFE4CC" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="28" cy="54" r="9" fill="#093522" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="28" cy="54" r="3.5" fill="#5AD696"/>
        <circle cx="68" cy="54" r="9" fill="#093522" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="68" cy="54" r="3.5" fill="#5AD696"/>
        <path d="M20 48H54L62 24H52L47 40H33L29 36H20V48Z" fill="#FFFFFF"/>
        <path d="M26 36H40C41.6569 36 43 37.3431 43 39V40H26V36Z" fill="#093522"/>
        <path d="M56 18H67" stroke="#093522" stroke-width="4" stroke-linecap="round"/>
        <circle cx="66" cy="26" r="4" fill="#FDE047"/>
      </svg>
    `,

    /* Ilustrasi Banner Kanan: Dompet ServiaPay & Smart Escrow */
    bannerEscrow: `
      <svg viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="18" width="52" height="38" rx="8" fill="#093522" opacity="0.25"/>
        <rect x="14" y="14" width="54" height="38" rx="8" fill="#FFFFFF"/>
        <rect x="14" y="22" width="54" height="8" fill="#136F47"/>
        <rect x="22" y="36" width="20" height="6" rx="3" fill="#5AD696"/>
        <circle cx="62" cy="42" r="15" fill="#29B373" stroke="#FFFFFF" stroke-width="2.5"/>
        <path d="M56.5 42L60.2 45.7L67.8 38.2" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    /* 8 Ikon Kategori Utama (4x2 Grid) */
    catTransport: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#E6F7EE"/>
        <path d="M12 27L16 16C16.6 14.4 18.1 13.5 19.8 13.5H28.2C29.9 13.5 31.4 14.4 32 16L36 27V34C36 35.1 35.1 36 34 36H32C30.9 36 30 35.1 30 34V33H18V34C18 35.1 17.1 36 16 36H14C12.9 36 12 35.1 12 34V27Z" fill="#1D935E"/>
        <path d="M16.5 24H31.5L29.5 17.5H18.5L16.5 24Z" fill="#FFFFFF"/>
        <circle cx="17.5" cy="28.5" r="2.2" fill="#FDE047"/>
        <circle cx="30.5" cy="28.5" r="2.2" fill="#FDE047"/>
      </svg>
    `,

    catCatering: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#FFF4E6"/>
        <circle cx="24" cy="24" r="13" fill="#F47B20"/>
        <circle cx="24" cy="24" r="9.5" fill="#FFF4E6"/>
        <path d="M19 16V23C19 24.4 20.1 25.5 21.5 25.5V32H23.5V16H19Z" fill="#D95D00"/>
        <path d="M27 16C25.6 16 24.5 17.3 24.5 19.2C24.5 20.8 25.3 22 26.5 22.4V32H28.5V16H27Z" fill="#D95D00"/>
      </svg>
    `,

    catJastip: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#FEE2E2"/>
        <path d="M13 21H35L32.5 34.5C32.2 36 30.9 37 29.4 37H18.6C17.1 37 15.8 36 15.5 34.5L13 21Z" fill="#EF4444"/>
        <path d="M19 21V17C19 14.5 21 12.5 23.5 12.5H24.5C27 12.5 29 14.5 29 17V21" stroke="#B91C1C" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="20" y1="26" x2="20" y2="32" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="24" y1="26" x2="24" y2="32" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="28" y1="26" x2="28" y2="32" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,

    catEscrow: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#E6F7EE"/>
        <path d="M15 13C15 11.9 15.9 11 17 11H31C32.1 11 33 11.9 33 13V36L29.5 33.5L26 36L22.5 33.5L19 36L15 33.5V13Z" fill="#1D935E"/>
        <path d="M19 18H29" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M19 23H26" stroke="#A7F3D0" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="28" cy="27" r="4.5" fill="#F47B20"/>
        <path d="M26.2 27L27.5 28.3L30 25.8" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    catMentor: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#E0E7FF"/>
        <rect x="12" y="18" width="24" height="18" rx="4" fill="#3730A3"/>
        <path d="M19 18V15C19 13.9 19.9 13 21 13H27C28.1 13 29 13.9 29 15V18" stroke="#3730A3" stroke-width="2.5"/>
        <path d="M12 24L24 28L36 24" stroke="#818CF8" stroke-width="2"/>
        <circle cx="24" cy="26" r="3.2" fill="#FBBF24"/>
      </svg>
    `,

    catTechFix: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#E0F2FE"/>
        <rect x="12" y="12" width="10" height="10" rx="3" fill="#0284C7"/>
        <rect x="26" y="12" width="10" height="10" rx="3" fill="#38BDF8"/>
        <rect x="12" y="26" width="10" height="10" rx="3" fill="#38BDF8"/>
        <rect x="26" y="26" width="10" height="10" rx="3" fill="#0369A1"/>
        <path d="M29 31L33 27M31 27H33V29" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    catHomecare: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#FCE7F3"/>
        <path d="M14 23L24 14L34 23V34C34 35.1 33.1 36 32 36H16C14.9 36 14 35.1 14 34V23Z" fill="#EC4899"/>
        <path d="M24 30.5C24 30.5 19.5 27.4 19.5 24.5C19.5 23 20.7 21.8 22.1 21.8C23 21.8 23.7 22.3 24 23C24.3 22.3 25 21.8 25.9 21.8C27.3 21.8 28.5 23 28.5 24.5C28.5 27.4 24 30.5 24 30.5Z" fill="#FFFFFF"/>
      </svg>
    `,

    catBills: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="#FEF9C3"/>
        <rect x="14" y="11" width="20" height="26" rx="3" fill="#EAB308"/>
        <path d="M18 17H30" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M18 22H26" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="28" cy="30" r="6" fill="#1D935E"/>
        <path d="M28 27V33M26 29H29.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `,

    /* Ilustrasi Header Kartu Pop-Out 3D */
    popoutStoreIllustration: `
      <svg viewBox="0 0 92 68" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="10" width="44" height="48" rx="6" fill="#FFFFFF" opacity="0.95"/>
        <path d="M32 18L36 10H76L80 18H32Z" fill="#F47B20"/>
        <rect x="40" y="24" width="14" height="12" rx="2" fill="#E6F7EE"/>
        <rect x="58" y="24" width="14" height="26" rx="2" fill="#29B373"/>
        <circle cx="24" cy="52" r="7" fill="#093522" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="50" cy="52" r="7" fill="#093522" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M18 46H44L48 32H40L37 41H26L23 37H18V46Z" fill="#5AD696"/>
      </svg>
    `,

    /* Ilustrasi Bukti Pengantaran (Proof of Delivery) Lobi KIIC */
    podThermalBox: `
      <svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="140" rx="14" fill="#E6F7EE"/>
        <rect x="16" y="96" width="288" height="28" rx="6" fill="#CBEBD9"/>
        <rect x="44" y="34" width="96" height="68" rx="10" fill="#136F47"/>
        <rect x="52" y="42" width="80" height="16" rx="4" fill="#29B373"/>
        <circle cx="92" cy="76" r="12" fill="#FFFFFF"/>
        <path d="M87 76L90.5 79.5L97.5 72.5" stroke="#136F47" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="152" y="44" width="84" height="58" rx="8" fill="#1D935E"/>
        <rect x="160" y="52" width="68" height="12" rx="3" fill="#5AD696"/>
        <rect x="246" y="58" width="42" height="44" rx="6" fill="#F47B20"/>
        <path d="M258 78H276" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `
  };
})();
