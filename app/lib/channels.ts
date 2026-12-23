export const INSTAGRAM_URL = "https://www.instagram.com/favhair.official/";
export const PLACE_URL = "https://m.place.naver.com/hairshop/12857507/home";
export const PRICE_URL = "https://m.place.naver.com/hairshop/12857507/price";
export const DAANGN_URL = "https://www.daangn.com/kr/local-profile/페이브헤어-호평-3aity6nqnwon/";
export const GOOGLE_MAP = "https://www.google.com/maps?cid=6288059654205424482";

// Direct Naver schedules, without a pinned start date. Checked 2026-12-16.
export const MINSEO_BOOKING = "https://m.booking.naver.com/booking/13/bizes/1019974/items/5446859?area=ple";
export const SOJEONG_BOOKING = "https://m.booking.naver.com/booking/13/bizes/1019974/items/5446852?area=ple";
export const STYLISTS = [
  { name: "민서 실장", director: false, closed: "일요일", url: MINSEO_BOOKING },
  { name: "소정 원장", director: true, closed: "월요일", url: SOJEONG_BOOKING },
] as const;
