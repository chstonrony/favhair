import type { Metadata } from "next";
import "./editorial.css";
import StyleGallery from "./components/StyleGallery";
import { guides, BOOKING_URL, KAKAO_URL, SITE_URL, MAP_URL } from "./lib/guides";
import { catalog, GOOGLE_MAP, INSTAGRAM_URL, PLACE_URL, SALON_ID, salonAddress } from "./lib/salon";
import { customerReviews } from "./lib/reviews";
import { DAANGN_URL, SOJEONG_BOOKING, MINSEO_BOOKING } from "./lib/channels";
import { visitQuestions } from "./lib/visit-questions";
import Link from "next/link";

const REVIEW_URL = "https://m.place.naver.com/hairshop/12857507/review/visitor";
const BLOG_URL = "https://blog.naver.com/idhair8104";

const styles = [
  { src: "/assets/style-01.png", alt: "소프트 브라운 레이어드 C컬", name: "소프트 브라운 레이어드", english: "SOFT BROWN LAYERED" },
  { src: "/assets/style-02.png", alt: "코퍼 오렌지 레이어드 컷", name: "코퍼 오렌지 레이어드", english: "COPPER ORANGE LAYERED" },
  { src: "/assets/style-03.png", alt: "내추럴 롱 웨이브 펌", name: "내추럴 롱 웨이브", english: "NATURAL LONG WAVE" },
  { src: "/assets/style-04.png", alt: "라벤더 애쉬 컬러", name: "라벤더 애쉬", english: "LAVENDER ASH" },
  { src: "/assets/style-05.png", alt: "다크 애쉬 허쉬컷", name: "다크 애쉬 허쉬컷", english: "DARK ASH HUSH CUT" },
  { src: "/assets/style-06.png", alt: "소프트 댄디 컷", name: "소프트 댄디", english: "SOFT DANDY CUT" },
  { src: "/assets/style-07.png", alt: "초콜릿 브라운 롱 레이어드", name: "초콜릿 브라운 레이어드", english: "CHOCOLATE BROWN LAYERED" },
  { src: "/assets/style-08.png", alt: "페이스라인 롱 레이어드", name: "페이스라인 레이어드", english: "FACE LINE LAYERED" },
  { src: "/assets/style-09.png", alt: "버건디 레이어드 컬러", name: "버건디 레이어드", english: "BURGUNDY LAYERED" },
  { src: "/assets/style-10.png", alt: "내추럴 미디엄 웨이브 펌", name: "내추럴 미디엄 웨이브", english: "NATURAL MEDIUM WAVE" },
  { src: "/assets/style-11.png", alt: "남성 소프트 리젠트 컷", name: "소프트 리젠트", english: "SOFT REGENT CUT" },
  { src: "/assets/style-12.png", alt: "브라운 롱 레이어드 C컬", name: "브라운 레이어드 C컬", english: "BROWN LAYERED C-CURL" },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: "페이브헤어 | 남양주 호평동 미용실 · 평내호평역 1번 출구",
  },
  description: "평내호평역 1번 출구 254m, 주차 가능한 호평동 미용실 페이브헤어입니다. 일요일은 소정 원장, 월요일은 민서 실장이 근무해요. 남자 커트와 다운펌, 레이어드컷, 볼륨매직 가격과 네이버 예약 시간을 확인하세요.",
  keywords: ["페이브헤어", "FAV HAIR", "평내호평 미용실", "평내호평역 미용실", "호평동 미용실", "남양주 호평동 미용실", "남양주 미용실", "소정 원장"],
  alternates: { canonical: `${SITE_URL}/` },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "페이브헤어 | 한 자리에서, 열일곱 해",
    description: "평내호평에서 17년의 시간으로 증명한 헤어살롱, FAV HAIR.",
    url: `${SITE_URL}/`,
    siteName: "페이브헤어 FAV HAIR",
    locale: "ko_KR",
    type: "website",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "페이브헤어 FAV HAIR — 한 자리에서, 열일곱 해" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "페이브헤어 | 한 자리에서, 열일곱 해",
    description: "평내호평에서 17년의 시간으로 증명한 헤어살롱, FAV HAIR.",
    images: [`${SITE_URL}/og.png`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": SALON_ID,
  name: "페이브헤어",
  alternateName: ["FAV HAIR", "페이브 헤어", "페이브헤어 호평"],
  description: "남양주 호평동, 평내호평역 인근 헤어살롱. 소정 원장과 민서 실장이 커트, 펌, 볼륨매직과 염색을 상담합니다.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.png`,
  telephone: "+82-31-511-7345",
  address: salonAddress,
  logo: `${SITE_URL}/icon-512.png`,
  employee: [
    { "@type": "Person", name: "소정", jobTitle: "대표원장", url: `${SITE_URL}/#team` },
    { "@type": "Person", name: "민서", jobTitle: "실장", url: `${SITE_URL}/#team` },
  ],
  geo: { "@type": "GeoCoordinates", latitude: 37.655146, longitude: 127.2442238 },
  hasMap: [MAP_URL, GOOGLE_MAP],
  hasOfferCatalog: catalog,
  areaServed: ["남양주시 호평동", "남양주시 평내동"],
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "19:00",
  }],
  sameAs: [PLACE_URL, GOOGLE_MAP, KAKAO_URL, BLOG_URL, INSTAGRAM_URL, DAANGN_URL],
  potentialAction: {
    "@type": "ReserveAction",
    target: { "@type": "EntryPoint", urlTemplate: BOOKING_URL, inLanguage: "ko-KR" },
    result: { "@type": "Reservation", name: "헤어 시술 예약" },
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([
          structuredData,
          { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "페이브헤어", alternateName: "FAV HAIR", inLanguage: "ko-KR", publisher: { "@id": SALON_ID } },
          { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${SITE_URL}/#visit-questions`, mainEntity: visitQuestions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
        ]) }}
      />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="FAV HAIR 홈">
          <img src="/assets/favhair-wordmark-transparent.png" alt="FAV HAIR" />
        </a>
        <nav className="desktop-nav" aria-label="주요 메뉴">
          <a href="#story">Brand</a>
          <a href="#owner-note">Owner&apos;s note</a>
          <a href="#team">Artists</a>
          <a href="#style">Style</a>
          <Link href="/guide">Guide</Link>
          <a href="#visit">Visit</a>
        </nav>
        <a className="header-booking" href={BOOKING_URL} target="_blank" rel="noreferrer">
          예약하기 <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <img className="hero-image" src="/assets/salon-hero.jpg" alt="밝고 편안한 페이브 헤어 내부" />
        <div className="hero-wash" />
        <div className="signature-light" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">HAIR SALON · PYEONGNAE HOPYEONG</p>
          <div className="hero-title-lockup">
            <h1 id="hero-title" aria-label="FAV HAIR">
              <span>FAV</span>
              <span className="hero-title-accent">HAIR</span>
            </h1>
          </div>
          <p className="hero-description">
            <strong>한 자리에서 열일곱 해.</strong>
            <span>당신의 취향을 오래 기억하는 헤어살롱.</span>
          </p>
          <a className="hero-booking" href={BOOKING_URL} target="_blank" rel="noreferrer">
            네이버로 예약하기 <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="hero-note">PYEONGNAE · HOPYEONG</p>
        <a className="scroll-cue" href="#story" aria-label="브랜드 스토리로 이동">
          Scroll <span aria-hidden="true">↓</span>
        </a>
      </section>

      <div className="home-editorial">
      <section className="trust-intro section-shell" id="story">
        <div className="section-label">
          <span>01</span>
          <p>TRUST, OVER TIME</p>
        </div>
        <div className="trust-copy">
          <p className="kicker">17년의 시간 위에 새롭게 시작하는 헤어살롱</p>
          <h2>
            오래 머문다는 것은
            <br />
            매일의 <em>신뢰</em>를 쌓는 일.
          </h2>
          <p className="body-copy">
            한 자리에서 디자이너로 시작해 대표가 되기까지. 소정 원장은 17년 동안 같은 공간에서
            고객의 계절과 취향을 기억해왔습니다. 페이브헤어는 그 오랜 관계 위에서 시작한 헤어살롱입니다.
          </p>
          <aside className="owner-note" id="owner-note" aria-label="소정 대표원장의 말">
            <p>
              “페이브는 새로운 이름이지만, 오래 지켜온 태도는 달라지지 않습니다.
              충분히 듣고, 오래 어울리는 아름다움을 찾겠습니다.”
            </p>
            <div>
              <span>FROM THE OWNER</span>
              <strong>소정 대표원장</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="trust-numbers" aria-label="페이브의 신뢰를 보여주는 숫자">
        <a className="trust-number-link" href="#owner-note" aria-label="17년의 브랜드 이야기 보기">
          <strong>17</strong>
          <span>YEARS</span>
          <p>한 자리에서 쌓아온 시간</p>
          <small>이야기 보기 <b aria-hidden="true">↘</b></small>
        </a>
        <a className="trust-number-link" href="#space" aria-label="페이브 헤어 공간 보기">
          <strong>01</strong>
          <span>PLACE</span>
          <p>변하지 않고 지켜온 자리</p>
          <small>공간 보기 <b aria-hidden="true">↘</b></small>
        </a>
        <a className="trust-number-link" href="#reviews" aria-label="고객 후기 보기">
          <strong>∞</strong>
          <span>RETURN</span>
          <p>다시 찾고 싶은 편안함</p>
          <small>고객 후기 <b aria-hidden="true">↘</b></small>
        </a>
      </section>

      <section className="team-section" id="team">
        <div className="section-shell team-heading">
          <div className="section-label">
            <span>02</span>
            <p>MEET THE ARTISTS</p>
          </div>
          <div>
            <h2>당신의 시간을 이해하는 사람들</h2>
            <div className="guide-options">
              <Link href="/first-visit">첫 방문 · 학생컷과 성인 커트 가격 보기 ↗</Link>
              <Link href="/first-visit#days">요일별 담당자 찾기 ↗</Link>
            </div>
          </div>
        </div>
        <div className="team-grid">
          <article className="team-card">
            <div className="team-photo">
              <img src="/assets/sojeong-enhanced.png" width={1137} height={1383} decoding="async" alt="대표원장 소정" loading="lazy" />
            </div>
            <div className="team-meta">
              <div>
                <p>OWNER DIRECTOR</p>
                <h3>소정</h3>
              </div>
              <span>17 YEARS · ONE PLACE</span>
            </div>
            <p className="team-description">오래 보아야 알 수 있는 취향까지 기억하고, 자연스럽게 오래가는 스타일을 제안합니다.</p>
            <a className="text-link" href={SOJEONG_BOOKING} target="_blank" rel="noreferrer">소정 원장 예약 ↗</a>
          </article>
          <article className="team-card">
            <div className="team-photo minseo-photo">
              <img src="/assets/minseo.jpeg" width={1075} height={1531} decoding="async" alt="실장 민서" loading="lazy" />
            </div>
            <div className="team-meta">
              <div>
                <p>HAIR DESIGNER</p>
                <h3>민서 실장</h3>
              </div>
              <span>FAV HAIR ARTIST</span>
            </div>
            <p className="team-description">고객의 분위기와 일상에 섬세하게 어울리는, 편안하고 감각적인 디자인을 함께 찾습니다.</p>
            <a className="text-link" href={MINSEO_BOOKING} target="_blank" rel="noreferrer">민서 실장 예약 ↗</a>
          </article>
        </div>
      </section>

      <section className="style-section section-shell" id="style">
        <div className="style-heading">
          <div className="section-label">
            <span>03</span>
            <p>OUR STYLE</p>
          </div>
          <div>
            <h2>Natural, with intention.</h2>
            <p>남양주 호평동 페이브헤어에서 제안하는 레이어드컷, 웨이브 펌, 남자 커트와 컬러를 살펴보세요.</p>
          </div>
        </div>
        <StyleGallery styles={styles} />
        <Link className="text-link" href="/services">시술 메뉴와 디자이너별 가격표 <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="space-section" id="space">
        <div className="space-image">
          <img src="/assets/interior-02.png" width={1280} height={937} decoding="async" alt="창가와 거울 조명이 어우러진 페이브 헤어 공간" loading="lazy" />
        </div>
        <div className="space-panel">
          <div className="section-label compact light-label">
            <span>04</span>
            <p>OUR SPACE</p>
          </div>
          <p className="space-kicker">A ROOM FOR YOUR OWN PACE</p>
          <h2>빛과 여백이<br />머무는 곳.</h2>
          <p className="space-description">환한 창가와 차분한 거울 앞에서, 서두르지 않고 당신의 이야기에 집중합니다.</p>
          <div className="space-details">
            <span>NATURAL LIGHT</span>
            <span>CALM &amp; PRIVATE</span>
          </div>
          <div className="space-actions">
            <a href="#space-gallery">공간 더 보기 <span aria-hidden="true">↓</span></a>
            <a href="#visit">오시는 길 <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </section>

      <section className="space-gallery section-shell" id="space-gallery" aria-label="페이브 헤어 공간 사진">
        <div className="space-gallery-heading">
          <span className="feed-avatar">F</span>
          <span className="feed-account"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><strong>@favhair.official</strong></a><small>THE SALON, IN DETAIL</small></span>
          <span className="feed-count">01 — 03</span>
        </div>
        <div className="space-gallery-track">
          <figure>
            <img src="/assets/interior-03.png" width={1280} height={937} decoding="async" alt="페이브 헤어의 차분한 시술 공간" loading="lazy" />
            <figcaption>01 · WELCOME LOUNGE</figcaption>
          </figure>
          <figure>
            <img src="/assets/salon-detail.jpg" width={1280} height={960} decoding="async" alt="페이브 헤어의 조명과 거울 디테일" loading="lazy" />
            <figcaption>02 · LIGHT &amp; MIRROR</figcaption>
          </figure>
          <figure>
            <img src="/assets/interior-01.png" width={1280} height={937} decoding="async" alt="자연광이 들어오는 페이브 헤어 내부" loading="lazy" />
            <figcaption>03 · NATURAL LIGHT</figcaption>
          </figure>
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="section-shell reviews-inner">
          <div className="section-label light-label">
            <span>05</span>
            <p>CUSTOMER REVIEWS</p>
          </div>
          <div className="reviews-heading">
            <p>TRUST, IN THEIR WORDS</p>
            <h2>다시 찾는 이유는<br />고객의 이야기에 남습니다.</h2>
          </div>
          <div className="customer-reviews" aria-label="네이버 방문자 후기 발췌">
            {customerReviews.map((review) => (
              <figure className="customer-review" key={review.author}>
                <span className="review-topic">{review.topic}</span>
                <blockquote><p>“{review.excerpt}”</p></blockquote>
                <figcaption>
                  <span className="review-author">{review.author}</span>
                  <span className="review-visit">
                    <time dateTime={review.visitedAt}>{review.visitedAt.replaceAll("-", ".")}</time>
                    {" · "}{review.visitCount}번째 방문
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="reviews-source-note">네이버 방문자 리뷰를 발췌했으며, 의미를 바꾸지 않고 맞춤법과 띄어쓰기를 일부 정리했습니다.</p>
          <a className="review-link" href={REVIEW_URL} target="_blank" rel="noreferrer">
            <span>
              <small>NAVER PLACE</small>
              실제 고객 후기 모두 보기
            </span>
            <b aria-hidden="true">↗</b>
          </a>
        </div>
      </section>

      <section className="visit-section section-shell" id="visit">
        <div className="visit-intro">
          <div className="section-label">
            <span>06</span>
            <p>VISIT FAV</p>
          </div>
          <h2>오래 알고 지낸 듯,<br />편안하게 만나겠습니다.</h2>
        </div>
        <div className="visit-grid">
          <article>
            <p className="visit-label">ADDRESS</p>
            <p>경기 남양주시 늘을2로 26<br />메인시네마타워 2층 203-1호</p>
            <p className="visit-note">남양주 호평동 · 평내호평역 1번 출구에서 254m</p>
            <div className="link-row">
              <a href={MAP_URL} target="_blank" rel="noreferrer">네이버 지도 ↗</a>
              <a href={GOOGLE_MAP} target="_blank" rel="noreferrer">구글 지도 ↗</a>
              <a href="https://kko.to/m-lv-U-bkt" target="_blank" rel="noreferrer">카카오맵 ↗</a>
            </div>
          </article>
          <article>
            <p className="visit-label">OPENING HOURS</p>
            <p>매일 10:00 — 19:00</p>
            <div className="link-row"><Link href="/first-visit#days">일요일·월요일 담당자와 예약 시간 확인 ↗</Link></div>
            <p className="visit-note">건물 지하와 뒤편에 주차할 수 있습니다.<br />지하주차장 주차권은 매장에서 드립니다.</p>
          </article>
          <article>
            <p className="visit-label">CONTACT</p>
            <a className="phone-number" href="tel:031-511-7345">031. 511. 7345</a>
            <div className="link-row stacked">
              <a href={KAKAO_URL} target="_blank" rel="noreferrer">카카오 문의 ↗</a>
              <a href={DAANGN_URL} target="_blank" rel="noreferrer">당근에서 매장 소식 보기 ↗</a>
              <a href="sms:01025634639">문자 문의 ↗</a>
            </div>
          </article>
        </div>
        <a className="booking-banner" href={BOOKING_URL} target="_blank" rel="noreferrer">
          <span>
            <small>ONLINE RESERVATION</small>
            지금, 나에게 어울리는 시간을 예약하세요.
          </span>
          <strong aria-hidden="true">↗</strong>
        </a>
      </section>

      <section className="home-faq section-shell" id="visit-questions" aria-labelledby="visit-questions-title">
        <div className="home-faq-heading">
          <p className="kicker">BEFORE YOUR VISIT</p>
          <h2 id="visit-questions-title">처음 오시는 분께.</h2>
          <p>호평동에서 나에게 맞는 미용실을 찾고 계신다면,<br />방문 전 궁금한 이야기를 먼저 살펴보세요.</p>
        </div>
        <div className="home-faq-list">
          {visitQuestions.map(({ question, answer, link, linkLabel }) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
              <a href={link} {...(link.startsWith("https:") ? { target: "_blank", rel: "noreferrer" } : {})}>{linkLabel} ↗</a>
            </details>
          ))}
        </div>
      </section>

      <section className="home-guide section-shell" id="guide" aria-labelledby="home-guide-title">
        <div className="home-guide-heading">
          <div className="section-label">
            <span>07</span>
            <p>HAIR GUIDE</p>
          </div>
          <div>
            <h2 id="home-guide-title">미용실을 나선 뒤의 아침까지.</h2>
            <p>호평동 미용실 페이브헤어가 상담에서 자주 드리는 이야기를 가이드로 정리했습니다.</p>
          </div>
        </div>
        <div className="guide-index-list">
          {guides.map((guide) => (
            <Link className="guide-card" key={guide.slug} href={`/guide/${guide.slug}`}>
              <span className="guide-card-body">
                <small>{guide.category}</small>
                <strong>{guide.title}</strong>
              </span>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
        <div className="home-guide-actions">
          <Link className="text-link" href="/guide">헤어 가이드 모두 보기 <span aria-hidden="true">↗</span></Link>
          <a className="text-link" href={BLOG_URL} target="_blank" rel="noreferrer">네이버 블로그 · 매장 소식 <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="recruit-section" id="recruit" aria-labelledby="recruit-title">
        <div className="recruit-compact section-shell">
          <div>
            <p className="recruit-kicker">CAREERS AT FAV</p>
            <h2 id="recruit-title">함께 오래 성장할<br />디자이너를 기다립니다.</h2>
          </div>
          <p className="recruit-description">
            고객 한 분 한 분에게 집중하며 서로 존중하는 환경에서 함께 성장할 동료를 기다립니다.
          </p>
          <div className="recruit-actions">
            <a href={KAKAO_URL} target="_blank" rel="noreferrer">채용 문의 ↗</a>
            <a href="sms:01025634639">문자 지원 ↗</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-mark">FAV HAIR</div>
        <p>TIME BUILDS TRUST.</p>
        <nav className="footer-channels" aria-label="페이브헤어 공식 채널">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">인스타그램 ↗</a>
          <a href={BLOG_URL} target="_blank" rel="noreferrer">네이버 블로그 ↗</a>
          <a href={REVIEW_URL} target="_blank" rel="noreferrer">네이버 플레이스 ↗</a>
          <a href={KAKAO_URL} target="_blank" rel="noreferrer">카카오 문의 ↗</a>
        </nav>
        <div className="footer-bottom">
          <span>© 2026 FAV HAIR</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>

      </div>

      <nav className="mobile-actions" aria-label="빠른 메뉴">
        <a href="tel:031-511-7345">전화</a>
        <a href={BOOKING_URL} target="_blank" rel="noreferrer">네이버 예약</a>
      </nav>
    </main>
  );
}
