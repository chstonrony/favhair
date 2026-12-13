import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GuideFooter, GuideHeader } from "../components/GuideChrome";
import { BOOKING_URL, PHONE_HREF, SITE_URL } from "../lib/guides";
import { catalog, GOOGLE_MAP, MENU_URL, MENU_UPDATED, SALON_ID, salonAddress, services } from "../lib/salon";
import "./services.css";

const title = "호평동 페이브헤어 시술 메뉴 · 가격 확인과 예약";
const description = "평내호평역 1번 출구에서 254m, 남양주 호평동 페이브헤어의 커트·다운펌·레이어드펌·볼륨매직·염색을 비교하고 네이버 예약에서 디자이너별 가격과 시간을 확인하세요.";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: MENU_URL },
  openGraph: {
    title, description, url: MENU_URL, type: "website", locale: "ko_KR",
    siteName: "페이브헤어 FAV HAIR", images: [`${SITE_URL}/assets/guide/salon-hero.jpg`],
  },
};
const data = {
  "@context": "https://schema.org", "@type": "CollectionPage",
  "@id": MENU_URL, url: MENU_URL, name: title, description, inLanguage: "ko-KR",
  dateModified: MENU_UPDATED, isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@type": "HairSalon", "@id": SALON_ID, name: "페이브헤어", url: `${SITE_URL}/`,
    address: salonAddress,
    hasOfferCatalog: { "@id": catalog["@id"] } },
  mainEntity: catalog,
};

export default function Services() {
  return (
    <main className="guide-page service-menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <GuideHeader />
      <header className="guide-index-hero section-shell">
        <p className="guide-eyebrow">FAV HAIR · SERVICES</p>
        <h1>페이브헤어 시술 메뉴</h1>
        <p className="guide-lead">남양주 호평동, 평내호평역 1번 출구에서 254m 거리에 있습니다.
          평소 머리를 손질할 때 가장 불편한 점부터 떠올려 보세요. 어떤 시술을 예약하면 좋을지 함께 살펴볼게요.</p>
        <nav aria-label="시술별 바로가기" className="menu-index">
          {services.map(s => <a key={s.id} href={`#${s.id}`}>{s.shortName}</a>)}
          <a href="#booking">가격과 예약 ↓</a>
        </nav>
      </header>
      <div className="section-shell menu-list" id="menu">
        {services.map((s, index) => (
          <section id={s.id} key={s.id} className="menu-row">
            <Image alt={s.alt} src={`/assets/style-${s.photo}.png`} width={480} height={600}
              sizes="(max-width: 700px) 34vw, 240px" loading={index === 0 ? "eager" : "lazy"} />
            <div className="menu-name">
              <p className="guide-eyebrow">0{index + 1}　/　{s.label}</p>
              <h2>{s.title}</h2>
              <p>{s.items.join(" · ")}</p>
            </div>
            <div className="menu-advice">
              <h3>{s.question}</h3>
              <p>{s.answer}</p>
              <Link href={`/guide/${s.guide}`}>{s.more} ↗</Link>
            </div>
          </section>
        ))}
      </div>
      <section className="section-shell menu-visit" id="booking">
        <p className="guide-eyebrow">PRICE &amp; RESERVATION</p>
        <h2>가격과 예약 가능 시간</h2>
        <p>네이버 예약에서 소정 대표원장 또는 민서 실장을 선택하면 시술별 가격과 가능한 시간을 볼 수 있어요.
          모발 길이에 따라 금액이 달라질 수 있습니다. 메뉴 선택이 어렵다면 <a href={PHONE_HREF}>031-511-7345</a>로 문의해 주세요.</p>
        <p>매일 10:00~19:00 · 경기 남양주시 늘을2로 26 메인시네마타워 2층 203-1호</p>
        <div className="link-row">
          <Link href="/guide/visit-parking-booking">오시는 길과 주차</Link>
          <a href={GOOGLE_MAP} target="_blank" rel="noreferrer">구글 지도 ↗</a>
          <Link href="/#reviews">방문 후기</Link>
        </div>
        <a className="booking-banner" href={BOOKING_URL} target="_blank" rel="noreferrer">
          <span><small>NAVER BOOKING</small>디자이너별 가격 확인하고 예약하기</span><strong aria-hidden="true">↗</strong>
        </a>
      </section>
      <GuideFooter />
    </main>
  );
}
