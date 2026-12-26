import type { Metadata } from "next";
import Link from "next/link";
import { GuideFooter, GuideHeader } from "../components/GuideChrome";
import { STYLISTS, PLACE_URL } from "../lib/channels";
import { BOOKING_URL, KAKAO_URL, SITE_URL, MAP_URL } from "../lib/guides";
import { SALON_ID, salonAddress, GOOGLE_MAP } from "../lib/salon";
import { fee } from "../lib/prices";
import { FirstVisitTerms } from "../components/FirstVisitTerms";
import styles from "./visit.module.css";

const url = SITE_URL + "/first-visit";
const title = "호평동 일요일·월요일 미용실 | 페이브헤어 학생컷·성인 커트 가격과 예약";
const description = `평내호평역 1번 출구에서 254m, 호평동 페이브헤어 학생컷은 민서 실장 ${fee("학생컷")}, 소정 원장 ${fee("학생컷", true)}입니다. 일요일은 소정 원장, 월요일은 민서 실장이 근무해요. 커트·다운펌·염색 기본가격과 네이버 예약을 확인하세요.`;
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "ko_KR", siteName: "페이브헤어 FAV HAIR", images: [SITE_URL + "/og.png"] },
};

const needs = [
  { question: "학생컷과 성인 커트 가격이 궁금해요", tab: "컷", guide: "visit-parking-booking", more: "매장 위치와 주차장 입구 확인",
    menus: ["학생컷", "남성컷", "여성컷"],
    tip: `네이버에서 보신 커트 ${fee("학생컷")}은 민서 실장의 학생컷 가격이에요. 두 분 모두 1세부터 19세까지 학생컷으로 예약할 수 있어요. 여성컷에 샴푸를 추가하면 5,000원이 더해져요.` },
  { question: "남자 커트만 할지, 옆머리도 누를지 고민돼요", tab: "컷 · 펌", guide: "mens-haircut", more: "옆머리와 앞머리 스타일 비교",
    menus: ["남성컷", "다운펌 + 컷", "다운펌 + 컷 (옆·뒤)", "남성 디자인펌"],
    tip: "귀 위가 길어져 부풀었다면 남성컷부터 상담하세요. 짧게 잘라도 뜬다면 ‘펌’에서 다운펌+컷트를 고르세요. 커트가 포함돼요. 애즈펌처럼 앞머리 흐름까지 바꾸려면 남성 디자인펌을 고르고 다운펌 추가 비용을 확인하세요." },
  { question: "머리를 묶어도 옆선이 예쁜 레이어드컷을 원해요", tab: "컷", guide: "layered-cut", more: "턱선부터 낼지 쇄골부터 낼지 비교",
    menus: ["여성컷", "여성컷 + 샴푸", "여성 디자인컷 + 샴푸"],
    tip: "기존 층을 유지하며 끝만 다듬을 때는 여성컷, 긴 머리를 단발이나 숏컷으로 바꿀 때는 여성 디자인컷을 골라 주세요. 길이를 유지하며 층을 새로 내고 싶다면 평소 머리를 묶는 높이와 원하는 사진을 보내 메뉴를 확인해 주세요." },
  { question: "뿌리매직과 볼륨매직, 어떻게 고를까요?", tab: "펌", guide: "volume-magic-vs-magic-setting", more: "볼륨매직과 매직세팅펌 비교",
    menus: ["뿌리매직", "볼륨매직", "매직세팅펌"],
    tip: `네이버에 표시되는 펌 ${fee("다운펌 + 컷")}은 옆머리 다운펌과 커트 가격이에요. 새로 자란 부분만 펴려면 뿌리매직, 전체를 차분하게 펴려면 디자인컷이 포함된 볼륨매직을 고르세요. 끝에 C컬이나 S컬을 넣으려면 ‘매직 디지털/세팅펌’을 찾아보세요. 기장과 약제에 따라 금액이 달라질 수 있어요.` },
  { question: "뿌리만 염색할까요, 전체 색을 맞출까요?", tab: "컬러", guide: "roots-or-full-color", more: "머리 길이별 염색 비용 확인",
    menus: ["여성 뿌리염색 (3cm 이내)", "여성 전체염색 (숏컷)", "여성 전체염색 (단발)", "남성 뿌리염색 + 컷"],
    tip: "끝 색이 마음에 들고 새로 자란 부분이 3cm 이내라면 뿌리염색을 살펴보세요. 중간과 끝의 톤이 다르면 전체염색을 상담해 주세요. 여성 염색은 커트 별도이며 기장에 따라 추가 비용이 있어요." },
];
const rows = [...new Set(needs.flatMap(n => n.menus))].map(menu => {
  const shared = menu.startsWith("다운펌");
  return { menu, fees: STYLISTS.map(s => fee(menu, shared ? false : s.director) + (shared ? "부터" : "")) };
});
const data = {
  "@context": "https://schema.org", "@type": "WebPage", name: title, url, description, inLanguage: "ko-KR",
  dateModified: "2026-12-26", isPartOf: { "@id": SITE_URL + "/#website" },
  about: { "@type": "HairSalon", "@id": SALON_ID, name: "페이브헤어", alternateName: ["페이브 헤어","FAV HAIR"],
    url: SITE_URL + "/", telephone: "+82-31-511-7345", address: salonAddress, sameAs: [PLACE_URL, GOOGLE_MAP],
    hasMap: MAP_URL, areaServed: ["남양주시 호평동", "남양주시 평내동"], openingHours: "Mo-Su 10:00-19:00",
    employee: STYLISTS.map(s => ({ "@type": "Person", name: s.name.split(" ")[0], jobTitle: s.name.split(" ")[1], url: s.url })) },
  mainEntity: { "@type": "ItemList", name: "첫 방문 시술 선택", itemListElement: needs.map((n, i) => ({
    "@type": "ListItem", position: i + 1, name: n.question, description: n.tip, url: SITE_URL + "/guide/" + n.guide,
  })) },
};
export default function FirstVisit() {
  return <main className="guide-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    <GuideHeader />
    <article className={styles.wrap}>
      <header>
        <p className="guide-eyebrow">FAV HAIR　 /　 FIRST VISIT</p>
        <h1>처음 오시는 날,<br />어떤 머리를 할까요?</h1>
        <p>호평동 페이브헤어는 평내호평역 1번 출구에서 254m 거리에 있어요. 기본 영업시간은 오전 10시부터 오후 7시까지예요.</p>
        <nav className={styles.links} aria-label="첫 방문 바로가기">
          <a href="#days">요일별 담당자와 예약 ↓</a>
          <a href="#cut-prices">학생컷·성인 커트 가격 ↓</a>
        </nav>
      </header>
      <div className={styles.grid}>
        <section id="cut-prices" className={styles.menus}>
          <h2>어떤 고민이 있으세요?</h2>
          <p>한 가지를 펼치면 네이버 예약 메뉴와 기본가격이 보여요.</p>
          {needs.map(({ question, tab, guide, more, tip, menus }) =>
            <details key={guide} name="need" open={guide === "visit-parking-booking"}>
              <summary>{question}</summary>
              <small>네이버 예약　/　{tab}</small>
              <p>{tip}</p>
              <table aria-label={question + " 기본가격"}>
                <thead><tr><th scope="col">시술</th>{STYLISTS.map(s => <th key={s.name} scope="col">{s.name}</th>)}</tr></thead>
                <tbody>{menus.map(menu => <tr key={menu}><th scope="row">{menu}</th>
                  {rows.find(row => row.menu === menu)!.fees.map((price,i) => <td key={i}>{price}</td>)}</tr>)}</tbody>
              </table>
              <div className={styles.links}><a href="#days">요일별 예약 ↓</a><Link href={"/guide/" + guide}>{more} ↗</Link></div>
            </details>)}
          <div className={styles.links}><Link href="/services#prices">전체 가격표와 추가요금 ↗</Link><a href={KAKAO_URL}>카카오톡 상담 ↗</a></div>
        </section>
        <section id="days" className={styles.days}>
          <h2>언제 오실 계획이세요?</h2>
          <p>일요일은 소정 원장, 월요일은 민서 실장이 근무해요. 화요일부터 토요일까지는 두 분의 일정을 비교해 보세요.</p>
          <fieldset>
            <legend>방문 요일 선택</legend>
            {["전체", "일요일", "월요일", "화~토"].map((day,i) => <label key={day}>
              <input type="radio" name="day" value={day} defaultChecked={i===0} /><span>{day}</span>
            </label>)}
          </fieldset>
          <div className={styles.people}>
            {STYLISTS.map(s => <a key={s.name} data-off={s.closed} href={s.url} target="_blank" rel="noreferrer">
              <strong>{s.name} 네이버 예약 ↗</strong><small>매주 {s.closed} 휴무</small>
            </a>)}
          </div>
          <p>원하는 날이 마감이라면 네이버 예약에서 ‘날짜, 시간으로 검색’을 눌러 보세요. 임시 휴무와 실제 빈 시간도 확인할 수 있어요.</p>
          <a className={styles.compare} href={BOOKING_URL} target="_blank" rel="noreferrer">날짜로 두 분의 빈 시간 찾기 ↗</a>
          <div className={styles.links}>
            <a href="#cut-prices">시술별 기본가격 보기 ↑</a>
            <a href="tel:031-511-7345">마감 시 전화 문의 ↗</a>
          </div>
          <FirstVisitTerms />
        </section>
      </div>
      <section className={styles.visit}>
        <h2>평내호평역에서 오시는 길</h2>
        <p>경기 남양주시 늘을2로 26 메인시네마타워 2층 203-1호 · 이마트 호평점 건너편이에요. 건물 지하에 주차하시면 매장에서 주차권을 드려요.</p>
        <div className={styles.links}><a href={MAP_URL}>네이버 길찾기 ↗</a><Link href="/guide/visit-parking-booking">주차 안내 ↗</Link><a href={PLACE_URL}>네이버 플레이스에서 보기 ↗</a><a href="tel:031-511-7345">031-511-7345</a></div>
      </section>
    </article>
    <GuideFooter />
  </main>;
}
