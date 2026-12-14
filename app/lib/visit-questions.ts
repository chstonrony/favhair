import { prices, won } from "./prices";

function fee(name: string, director = false) {
  const row = prices.flatMap(group => group.rows).find(([item]) => item === name);
  const amount = row?.[director ? 2 : 1];
  if (!amount) throw new Error("Missing price for " + name);
  return won(amount);
}

// Keep answers visible on the page and identical to the FAQ structured data.
export const visitQuestions = [
  {
    question: "페이브헤어는 호평동 어디에 있나요?",
    answer: "경기 남양주시 늘을2로 26, 메인시네마타워 2층 203-1호에 있습니다. 평내호평역 1번 출구에서 254m 거리입니다. 건물 지하와 뒤편에 주차할 수 있고, 지하주차장 주차권은 매장에서 드립니다.",
    link: "/guide/visit-parking-booking",
    linkLabel: "오시는 길과 주차 안내",
  },
  {
    question: "어떤 스타일을 상담받을 수 있나요?",
    answer: "여성 레이어드컷과 웨이브 펌, 남성 커트와 다운펌, 볼륨매직과 염색을 상담합니다. 얼굴형과 취향, 평소 손질 습관을 듣고 어울리는 방향을 함께 정합니다.",
    link: "/services",
    linkLabel: "시술별 메뉴와 상담 기준 보기",
  },
  {
    question: "커트와 다운펌은 얼마인가요?",
    answer: `민서 실장은 여성컷 ${fee("여성컷")}, 남성컷 ${fee("남성컷")}이고 소정 원장은 여성컷 ${fee("여성컷", true)}, 남성컷 ${fee("남성컷", true)}입니다. 다운펌과 커트를 함께 받으면 ${fee("다운펌 + 컷")}부터이며 옆머리와 뒷머리를 함께 누르면 ${fee("다운펌 + 컷 (옆·뒤)")}부터입니다.`,
    link: "/services#prices",
    linkLabel: "샴푸 포함 커트와 펌·매직·염색 가격표 보기",
  },
  {
    question: "소정 원장의 시그니처 펌은 어떤 스타일인가요?",
    answer: "긴 머리의 층을 살리는 롱레이어드펌, 단정한 윤곽에 볼륨을 더하는 모즈펌, 잔잔한 웨이브를 살리는 세미히피펌이 있습니다. 평소 머리를 묶는 높이와 원하는 컬의 크기를 함께 알려 주세요.",
    link: "/guide/signature-perms",
    linkLabel: "세 가지 펌 비교하기",
  },
  {
    question: "디자이너를 선택해서 예약할 수 있나요?",
    answer: "네이버 예약에서 소정 원장과 민서 실장을 선택할 수 있습니다. 시술별 가격과 가능한 시간은 예약 화면에서 확인해 주세요. 매장 영업시간은 매일 10:00~19:00입니다.",
    link: "https://m.place.naver.com/hairshop/12857507/stylist",
    linkLabel: "네이버 예약 확인하기",
  },
  {
    question: "방문한 고객들의 후기는 어디에서 볼 수 있나요?",
    answer: "네이버 플레이스에서 방문자 리뷰를 볼 수 있습니다. 이 홈페이지에는 상담, 시술 결과, 손질과 재방문 경험에 관한 실제 후기 일부를 발췌해 소개하고 있습니다.",
    link: "https://m.place.naver.com/hairshop/12857507/review/visitor",
    linkLabel: "네이버 방문자 리뷰 보기",
  },
];
