import { BOOKING_URL, KAKAO_URL, PHONE_HREF } from "../lib/guides";
import { STYLISTS } from "../lib/channels";
import { fee } from "../lib/prices";
import styles from "./GuideBooking.module.css";

// Each public style's booking button was checked against its stylist's calendar.
const naverLooks: Partial<Record<string, Record<string, [string, string]>>> = {
  "visit-parking-booking": {
    "민서 실장": ["페이스라인 허쉬컷", "101481084"],
    "소정 원장": ["에어리 태슬컷", "101346010"],
  },
  "layered-cut": {
    "민서 실장": ["롱 글램 웨이브펌", "101481083"],
    "소정 원장": ["리본 미디펌", "101383499"],
  },
};

const comparisons: Partial<Record<string, {
  heading: string;
  help: string;
  menus: string[];
  note: string;
}>> = {
  "volume-magic-vs-magic-setting": {
    heading: "뿌리만 펼까요, 끝에 컬도 넣을까요?",
    help: "네이버 예약에서 ‘펌’을 눌러 주세요. 새로 자란 부분만 펴려면 뿌리매직, 전체적으로 차분하게 펴려면 볼륨매직, 끝에 컬도 넣고 싶다면 ‘매직 디지털/세팅펌’을 선택해 주세요.",
    menus: ["뿌리매직", "볼륨매직", "매직세팅펌", "남성 볼륨매직"],
    note: "볼륨매직에는 디자인컷이 포함돼요. 기장과 약제에 따라 금액이 달라질 수 있어요.",
  },
  "layered-cut": {
    heading: "레이어드컷은 어떤 메뉴로 예약하나요?",
    help: "‘컷’ 탭에서 길이와 끝선만 다듬을 땐 여성컷을, 긴 머리를 단발이나 숏컷으로 바꿀 땐 여성 디자인컷 + 샴푸를 선택해 주세요.",
    menus: ["여성컷", "여성컷 + 샴푸", "여성 디자인컷 + 샴푸"],
    note: "길이는 유지하고 층을 새로 내고 싶다면 원하는 사진을 보내 주세요. 알맞은 메뉴를 안내해 드릴게요.",
  },
  "roots-or-full-color": {
    heading: "염색할 때 커트도 함께 하시나요?",
    help: "네이버 예약 ‘컬러’ 탭에서 여성 염색과 커트를 함께 원하시면 요청사항에 커트를 적어 주세요. 커트 비용은 별도예요. 남성은 ‘남성뿌염+컷’과 ‘남성전체염색+컷’에 커트가 포함돼요.",
    menus: ["여성 뿌리염색 (3cm 이내)", "여성 전체염색 (숏컷)", "여성 전체염색 (단발)", "남성 뿌리염색 + 컷", "남성 전체염색 + 컷"],
    note: "여성 전체염색은 어깨 아래 20,000원, 가슴 아래 40,000원의 기장 추가요금이 있어요.",
  },
};

export function GuideBooking({ slug }: { slug: string }) {
  const comparison = comparisons[slug];
  const signature = slug === "signature-perms";
  const first = slug === "visit-parking-booking";
  return (
    <section id="choose-stylist" aria-labelledby="booking-title" className={styles.booking}>
      <span>NAVER BOOKING</span>
      <h2 id="booking-title">
        {comparison ? comparison.heading : signature ? "소정 원장 시그니처 펌 예약" : first ? "처음 오시나요?" : "커트만 할까요, 다운펌도 할까요?"}
      </h2>
      {comparison ? (
        <>
          <p>{comparison.help}</p>
          <table className={styles.prices} aria-label="디자이너별 기본가격">
            <thead><tr><th scope="col">기본가격</th>{STYLISTS.map(({ name }) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
            <tbody>
              {comparison.menus.map(menu => (
                <tr key={menu}>
                  <th scope="row">{menu}</th>
                  {STYLISTS.map(({ name, director }) => (
                    <td key={name}>{fee(menu, director)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p>{comparison.note}</p>
        </>
      ) : signature ? (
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
        {STYLISTS.filter(person => !signature || person.director).map(({ name, url, closed, director }) => {
          const look = naverLooks[slug]?.[name];
          return (
            <div key={name}>
              <a href={url} target="_blank" rel="noreferrer">
                <strong>{name} 예약 <span aria-hidden="true">↗</span></strong>
                <small>{comparison || signature ? "네이버에서 시간 확인" : first
                  ? `남성컷 ${fee("남성컷", director)} · 여성컷 ${fee("여성컷", director)}`
                  : `남성컷 ${fee("남성컷", director)}`} · {closed} 휴무</small>
              </a>
              {look && (
                <a className={styles.look} href={`https://m.place.naver.com/hairshop/12857507/styleInfo/${look[1]}`} target="_blank" rel="noreferrer"
                  aria-label={`${name} · ${look[0]} 네이버 사진 보기`}>
                  {look[0]} 사진 보기 <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          );
        })}
      </div>
      <div className={styles.contact}>
        {signature && <a href={BOOKING_URL} target="_blank" rel="noreferrer">전체 디자이너 보기 ↗</a>}
        <a href={KAKAO_URL} target="_blank" rel="noreferrer">카카오톡 문의 ↗</a>
        <a href={PHONE_HREF}>매장에 전화하기</a>
      </div>
    </section>
  );
}
