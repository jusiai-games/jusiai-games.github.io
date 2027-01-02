export const SITE_TITLE = 'JUSIAI GAMES';
export const SITE_TAGLINE = 'AI와 함께 처음부터 끝까지 만드는 게임';
export const SITE_DESCRIPTION = '1인 개발 랩 JUSIAI GAMES의 개발 블로그';
export const GITHUB_URL = 'https://github.com/jusiai-games';
export const YOUTUBE_URL = 'https://www.youtube.com/channel/UCF2V3hLtsKUT3_CNWj1PrVw';
export const CONTACT_EMAIL = 'jusiai.games@gmail.com';

/**
 * 글 이미지 저장소(jusiai-games/blog-images-2026)의 파일 주소 앞부분.
 * 개발 서버에서는 push하지 않은 이미지도 보이도록 옆 폴더의 로컬 저장소를 쓴다(astro.config.mjs).
 */
export const IMAGE_URL_2026 = import.meta.env.DEV
  ? '/blog-images-2026'
  : 'https://raw.githubusercontent.com/jusiai-games/blog-images-2026/main';

/** 주요 메뉴 (헤더, 푸터 공통) */
export const NAV_ITEMS = [
  { href: '/', label: '홈' },
  { href: '/devlog', label: '데브로그' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
