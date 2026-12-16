import { BOOKING_URL, KAKAO_URL, PHONE_HREF } from "../lib/guides";
import { STYLISTS } from "../lib/channels";
import { fee } from "../lib/prices";
import styles from "./GuideBooking.module.css";

export function GuideBooking({ slug }: { slug: string }) {
  const signature = slug === "signature-perms";
  const first = slug === "visit-parking-booking";
  return (
    <section id="choose-stylist" aria-labelledby="booking-title" className={styles.booking}>
      <span>NAVER BOOKING</span>
      <h2 id="booking-title">
        {signature ? "소정 원장 시그니처 펌 예약" : first ? "처음 오시나요?" : "커트만 할까요, 다운펌도 할까요?"}
      </h2>
      {signature ? (
        <p>예약창에서 날짜와 시간을 고른 뒤 ‘펌’을 눌러 주세요. 원하는 스타일과 같은 이름이 없다면 머리 길이와 스타일 사진을 카카오톡으로 보내 주세요. 어떤 메뉴를 고를지 함께 확인해 드릴게요.</p>
      ) : first ? (
        <p>두 디자이너의 가능한 시간을 비교해 보세요. 날짜와 시간을 고른 다음 시술 메뉴를 선택하시면 돼요. 날짜를 바꾸셨다면 선택한 메뉴도 한 번 더 확인해 주세요.</p>
      ) : (
        <>
          <p>커트만 하실 땐 ‘컷’에서 ‘남성컷’을, 뜨는 머리도 누르고 싶다면 ‘펌’에서 ‘다운펌+컷트’를 고르세요. 아래 세 메뉴는 디자인컷이 포함돼요.</p>
          <dl>
            {[
              ["귀 위 옆머리만", "다운펌 + 컷"],
              ["옆머리와 뒷머리", "다운펌 + 컷 (옆·뒤)"],
              ["앞머리와 윗머리까지 전체", "다운펌 + 컷 (전체)"],
            ].map(([area, name]) => <div key={name}><dt>{area}</dt><dd>{fee(name)}</dd></div>)}
          </dl>
        </>
      )}
      <div className={styles.choices}>
        {STYLISTS.filter(person => !signature || person.director).map(({ name, url, closed, director }) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            <strong>{name} 예약 <span aria-hidden="true">↗</span></strong>
            <small>{signature ? "네이버에서 시간 확인" : first
              ? `남성컷 ${fee("남성컷", director)} · 여성컷 ${fee("여성컷", director)}`
              : `남성컷 ${fee("남성컷", director)}`} · {closed} 휴무</small>
          </a>
        ))}
      </div>
      <div className={styles.contact}>
        {signature && <a href={BOOKING_URL} target="_blank" rel="noreferrer">전체 디자이너 보기 ↗</a>}
        <a href={KAKAO_URL} target="_blank" rel="noreferrer">카카오톡 문의 ↗</a>
        <a href={PHONE_HREF}>매장에 전화하기</a>
      </div>
    </section>
  );
}
