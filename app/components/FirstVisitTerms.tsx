import { PLACE_URL } from "../lib/channels";
import styles from "./FirstVisitTerms.module.css";

export function FirstVisitTerms() {
  return (
    <aside className={styles.note} aria-label="네이버 첫 방문 쿠폰 사용 조건">
      <strong>첫 방문 10% 쿠폰은 언제 쓸 수 있나요?</strong>
      <p>네이버 예약 후 매장에서 5만 원 이상 시술을 결제할 때 쓰실 수 있어요. 커트와 다운펌은 제외돼요.</p>
      <a href={PLACE_URL} target="_blank" rel="noreferrer">네이버에서 쿠폰과 사용 조건 확인 ↗</a>
    </aside>
  );
}
