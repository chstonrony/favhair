// Naver Place and Daangn base menus, with lengths and inclusions from both Naver booking pages.
// Only split prices by stylist where the salon publishes both figures.
export const checked = "2026-12-21";
type Line = [name: string, ...amounts: [from: number] | [minseo: number, sojeong: number]];
type Group = { id: string; title: string; rows: Line[] };
export const prices: Group[] = [
  { id: "cut", title: "커트", rows: [
    ["여성컷", 22000, 25000], ["여성컷 + 샴푸", 27000, 30000],
    ["여성 디자인컷 + 샴푸", 32000, 33000], ["남성컷", 20000, 22000], ["학생컷", 17000, 19000],
  ] },
  { id: "down-perm", title: "다운펌과 남성 펌", rows: [
    ["다운펌 + 컷", 40000], ["다운펌 + 컷 (옆·뒤)", 50000], ["다운펌 + 컷 (전체)", 60000],
    ["남성 일반펌", 60000, 70000], ["남성 디자인펌", 70000, 80000],
  ] },
  { id: "perm", title: "뿌리펌과 웨이브 펌", rows: [
    ["일반 뿌리펌", 50000], ["팀스윙(열) 뿌리펌", 60000],
    ["여성 일반펌", 80000], ["세팅디지털펌", 100000, 120000],
  ] },
  { id: "magic", title: "매직", rows: [
    ["뿌리매직", 100000, 100000], ["남성 볼륨매직", 90000, 100000], ["볼륨매직", 120000, 140000], ["매직세팅펌", 140000, 150000],
  ] },
  { id: "color", title: "염색", rows: [
    ["여성 뿌리염색 (3cm 이내)", 50000, 50000], ["여성 전체염색 (숏컷)", 70000, 70000], ["여성 전체염색 (단발)", 80000, 80000],
    ["남성 뿌리염색 + 컷", 55000, 60000], ["남성 전체염색 + 컷", 65000, 70000],
  ] },
];

export const won = (amount: number) => amount.toLocaleString("ko-KR") + "원";

export function fee(name: string, director = false) {
  const row = prices.flatMap(group => group.rows).find(([item]) => item === name);
  const amount = row?.[director ? 2 : 1];
  if (!amount) throw new Error("Missing price for " + name);
  return won(amount);
}
