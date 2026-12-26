import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GuideFooter, GuideHeader } from "../components/GuideChrome";
import { BOOKING_URL, PHONE_HREF, SITE_URL } from "../lib/guides";
import { DAANGN_URL, PRICE_URL, PLACE_URL } from "../lib/channels";
import { FirstVisitTerms } from "../components/FirstVisitTerms";
import { checked, prices, won } from "../lib/prices";
import { catalog, GOOGLE_MAP, MENU_URL, MENU_UPDATED, SALON_ID, salonAddress, services } from "../lib/salon";
import "./services.css";

const title = "호평동 미용실 페이브헤어 가격표 | 커트·다운펌·볼륨매직·염색";
const description = "남양주 평내호평역 페이브헤어의 커트와 펌, 매직, 염색 기본가격을 살펴보세요. 민서 실장과 소정 원장의 시술비, 샴푸 포함 여부, 다운펌 범위와 기장 추가요금을 비교할 수 있습니다.";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: MENU_URL },
  openGraph: {
    title, description, url: MENU_URL, type: "website", locale: "ko_KR",
    siteName: "페이브헤어 FAV HAIR", images: [`${SITE_URL}/assets/guide/salon-hero.jpg`],
  },
};
const bookingGuide = new Map(services.map(service => [
  service.id, service.id === "color" && service.comparison ? service.comparison : service.guide,
]));
const data = {
  "@context": "https://schema.org", "@type": "CollectionPage",
  "@id": MENU_URL, url: MENU_URL, name: title, description, inLanguage: "ko-KR",
  dateModified: MENU_UPDATED, isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@type": "HairSalon", "@id": SALON_ID, name: "페이브헤어", url: `${SITE_URL}/`,
    address: salonAddress, telephone: "+82-31-511-7345", hasMap: GOOGLE_MAP,
    sameAs: [PLACE_URL, DAANGN_URL, GOOGLE_MAP],
    makesOffer: prices.flatMap(({ id, rows }) => rows.map(([name, amount]) => ({
      "@type": "Offer", url: MENU_URL + "#prices-" + id,
      itemOffered: { "@type": "Service", name, provider: { "@id": SALON_ID } },
      priceSpecification: { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "KRW" },
    }))),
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
        <h1>페이브헤어 시술 메뉴와 가격표</h1>
        <p className="guide-lead">남양주 호평동, 평내호평역 1번 출구에서 254m 거리에 있습니다.
          평소 머리를 손질할 때 가장 불편한 점부터 떠올려 보세요. 어떤 시술을 예약하면 좋을지 함께 살펴볼게요.</p>
        <nav aria-label="시술별 바로가기" className="menu-index">
          {services.map(s => <a key={s.id} href={`#${s.id}`}>{s.shortName}</a>)}
          <a href="#prices">가격표 ↓</a>
          <a href="#booking">예약 ↓</a>
          <Link href="/first-visit">첫 방문 · 요일별 예약 ↗</Link>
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
              <div className="advice-links">
                {s.comparison && <Link href={`/guide/${s.comparison}`}>{s.compareLabel} ↗</Link>}
                <Link href={`/guide/${s.guide}`}>{s.more} ↗</Link>
                <a href={`#prices-${s.id}`}>가격 보기 ↓</a>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="section-shell menu-visit price-sheet" id="prices" aria-labelledby="price-title">
        <p className="guide-eyebrow">PRICE LIST</p>
        <h2 id="price-title">시술별 기본가격</h2>
        <p>디자이너별 기본가격입니다. 금액이 하나인 메뉴는 시작가예요.
          여성 염색에 커트를 추가하실 땐 예약 요청사항에 적어 주세요. 커트 비용은 별도예요.</p>
        <p>여성 일반펌, 세팅디지털펌, 볼륨매직, 매직세팅펌, 전체염색 등은 어깨 아래 20,000원, 가슴 아래 40,000원의 기장 추가요금이 있습니다.
          약제와 시술 범위에 따라 달라질 수 있어 최종 금액은 예약 전에 확인해 주세요.</p>
        <FirstVisitTerms />
        <div className="price-grid">
          {prices.map(group => (
            <table key={group.id} id={`prices-${group.id}`}>
              <caption>{group.title}</caption>
              <thead><tr><th scope="col">시술</th><th scope="col">민서 실장</th><th scope="col">소정 원장</th></tr></thead>
              <tbody>{group.rows.map(([name, amount, director]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {director === undefined ? <td colSpan={2}>{won(amount)}부터</td>
                    : <><td>{won(amount)}</td><td>{won(director)}</td></>}
                </tr>
              ))}</tbody>
              {bookingGuide.has(group.id) && <tfoot><tr><td colSpan={3}>
                <Link href={`/guide/${bookingGuide.get(group.id)}#choose-stylist`}>
                  {group.id === "perm" ? "소정 원장 시그니처 펌 안내" : group.title + " 예약 메뉴와 일정 보기"} ↗
                </Link>
              </td></tr></tfoot>}
            </table>
          ))}
        </div>
        <p className="price-sources"><time dateTime={checked}>{checked.replaceAll("-", ". ")}</time> 확인　·　<a href={PRICE_URL} target="_blank" rel="noreferrer">네이버 가격표 ↗</a>　·　<a href={DAANGN_URL} target="_blank" rel="noreferrer">당근 매장 가격표 ↗</a></p>
      </section>
      <section className="section-shell menu-visit" id="booking">
        <p className="guide-eyebrow">RESERVATION</p>
        <h2>디자이너와 예약 시간 선택</h2>
        <p>네이버 예약에서 소정 대표원장 또는 민서 실장을 선택하면 시술별 가격과 가능한 시간을 볼 수 있어요.
          모발 길이에 따라 금액이 달라질 수 있습니다. 메뉴 선택이 어렵다면 <a href={PHONE_HREF}>031-511-7345</a>로 문의해 주세요.</p>
        <p>기본 영업시간 10:00~19:00 · 경기 남양주시 늘을2로 26 메인시네마타워 2층 203-1호</p>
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
