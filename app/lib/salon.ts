import { SITE_URL } from "./guides";

export { INSTAGRAM_URL, PLACE_URL, GOOGLE_MAP } from "./channels";
export const SALON_ID = `${SITE_URL}/#salon`;
export const MENU_URL = `${SITE_URL}/services`;
export const MENU_UPDATED = "2026-12-26";

export const salonAddress = {
  "@type": "PostalAddress",
  streetAddress: "늘을2로 26 메인시네마타워 203-1호",
  addressLocality: "남양주시",
  addressRegion: "경기도",
  addressCountry: "KR",
};

export const services = [
  {
    id: "cut", shortName: "커트", title: "커트 · 레이어드컷", label: "CUT",
    items: ["여성컷", "남성컷", "학생컷", "레이어드컷"],
    photo: "08", alt: "얼굴 옆선에 층을 낸 긴 머리 레이어드컷",
    question: "머리를 자주 묶는데, 층을 내도 괜찮을까요?",
    answer: "평소 묶는 높이에서 옆머리가 빠지는지 먼저 봅니다. 길이는 그대로 두고 싶다면 얼굴 옆에만 층을 내거나, 쇄골 아래부터 끝의 무게를 덜어낼 수 있어요.",
    guide: "layered-cut", more: "턱선과 쇄골, 층의 위치 비교하기",
  },
  {
    id: "down-perm", shortName: "남자 다운펌", title: "남자 커트 · 다운펌", label: "MEN’S HAIR",
    items: ["다운펌", "남성 일반펌", "남성 디자인펌"],
    photo: "11", alt: "옆머리를 짧게 정리한 소프트 리젠트컷",
    question: "옆머리가 뜨면 커트할 때마다 다운펌을 해야 하나요?",
    answer: "귀 위가 길어져 부풀어 보인다면 커트로도 정리할 수 있어요. 짧게 자를수록 바깥으로 뻗는 직모라면 옆머리 길이를 조금 남기고, 뜨는 부분만 다운펌을 할지 상담합니다.",
    guide: "down-perm-cycle", comparison: "mens-haircut", compareLabel: "댄디컷과 리젠트컷 사진 비교", more: "다운펌을 다시 할 시기 살펴보기",
  },
  {
    id: "perm", shortName: "웨이브 펌", title: "레이어드펌 · 웨이브 펌", label: "PERM",
    items: ["뿌리펌", "여성 일반펌", "세팅디지털펌", "롱레이어드펌", "모즈펌", "세미히피펌"],
    photo: "03", alt: "긴 머리에 자연스럽게 흐르는 웨이브 스타일",
    question: "풀었을 때 어느 높이부터 컬이 보이면 좋을까요?",
    answer: "끝에만 가볍게 움직임을 줄지, 얼굴 옆부터 웨이브를 살릴지 정해 보세요. 소정 대표원장의 시그니처 펌은 롱레이어드펌, 모즈펌, 세미히피펌입니다.",
    guide: "signature-perms", more: "소정 원장의 세 가지 펌 비교하기",
  },
  {
    id: "magic", shortName: "매직", title: "볼륨매직 · 매직세팅펌", label: "STRAIGHTENING",
    items: ["뿌리매직", "볼륨매직", "매직세팅펌"],
    photo: "12", alt: "머리끝이 안쪽으로 굽는 브라운 레이어드 C컬",
    question: "곱슬은 펴고 머리끝에는 C컬을 남길 수 있나요?",
    answer: "말린 뒤 생머리처럼 차분하게 떨어지길 원하면 볼륨매직, 끝에 선명한 C컬이나 S컬을 원하면 매직세팅펌을 먼저 비교해 보세요. 새로 자란 부분만 불편하다면 뿌리매직도 선택지입니다.",
    guide: "volume-magic-vs-magic-setting", more: "볼륨매직과 매직세팅펌 차이 보기",
  },
  {
    id: "color", shortName: "염색", title: "헤어 컬러", label: "COLOR",
    items: ["뿌리염색", "전체염색"],
    photo: "09", alt: "붉은빛을 더한 버건디 레이어드 헤어 컬러",
    question: "뿌리만 맞출까요, 전체 톤을 바꿀까요?",
    answer: "지금 색이 마음에 들고 새로 자란 부분만 눈에 띄면 뿌리염색부터 상담하세요. 중간과 끝의 색이 다르게 빠졌다면 자연광에서 찍은 사진과 최근 염색·탈색 시기를 알려 주세요.",
    guide: "color-aftercare", comparison: "roots-or-full-color", compareLabel: "뿌리염색과 전체염색 비용 비교", more: "염색 후 첫 샴푸와 색 관리법 보기",
  },
];

export const catalog = {
  "@type": "OfferCatalog",
  "@id": `${MENU_URL}#menu`,
  name: "페이브헤어 시술 메뉴",
  url: MENU_URL,
  itemListElement: services.map(({ id, title, items }) => ({
    "@type": "OfferCatalog",
    name: title,
    url: `${MENU_URL}#${id}`,
    itemListElement: items.map(name => ({
      "@type": "Offer",
      url: `${MENU_URL}#${id}`,
      itemOffered: { "@type": "Service", name, provider: { "@id": SALON_ID } },
    })),
  })),
};
