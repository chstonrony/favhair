import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, "http://localhost/"), { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the FAV HAIR trust story", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="ko">/i);
  assert.match(html, /페이브헤어 \| 남양주 호평동 미용실 · 평내호평역 1번 출구/);
  assert.match(html, /href="\/guide\/perm-aftercare"/);
  assert.match(html, /오래 머문다는 것은/);
  assert.match(html, /대표원장/);
  assert.match(html, /민서 실장/);
  assert.match(html, /MORE STYLES/);
  assert.match(html, /style-12\.png/);
  assert.match(html, /sojeong-enhanced\.png/);
  assert.match(html, /SOFT REGENT CUT/);
  assert.match(html, /실제 고객 후기 모두 보기/);
  assert.match(html, /함께 오래 성장할/);
  assert.doesNotMatch(html, /class="recruit-image"/);
  assert.match(html, /pf\.kakao\.com\/_xmxmhen/);
  assert.match(html, /031\. 511\. 7345/);
  assert.match(html, /m\.place\.naver\.com\/hairshop\/12857507\/stylist/);
  assert.match(html, /property="og:image" content="https:\/\/www\.favhair\.co\.kr\/og\.png"/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.favhair\.co\.kr\/"/);
  assert.match(html, /"@type":"HairSalon"/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/);
});

test("booking guides link to the right live calendars and publish only confirmed prices", async () => {
  for (const slug of ["visit-parking-booking", "signature-perms", "mens-haircut", "down-perm-cycle"]) {
    const response = await render("/guide/" + slug);
    assert.equal(response.status, 200);
    const html = await response.text();
    const panel = html.match(/<section id="choose-stylist"[\s\S]*?<\/section>/)?.[0];
    assert.ok(panel, slug);
    assert.ok(html.includes('href="#choose-stylist"'));
    assert.ok(panel.includes('items/5446852?area=ple"') && panel.includes("소정 원장"));
    assert.ok(!panel.includes("startDate="));
    if (slug === "signature-perms") {
      assert.doesNotMatch(panel, /5446859|[0-9],000원/);
    } else {
      assert.ok(panel.includes('items/5446859?area=ple"') && panel.includes("민서 실장"));
      assert.match(panel, /20,000원/);
      assert.match(panel, /22,000원/);
      if (slug !== "visit-parking-booking") {
        for (const price of ["40,000원", "50,000원", "60,000원"]) assert.ok(panel.includes(price));
      }
    }
    if (slug === "mens-haircut") {
      for (const id of ["101186939","100350327","100350328","101156967","101156968"]) {
        assert.ok(html.includes("/styleInfo/" + id));
      }
    }
  }
});

test("women's style links match the adjacent Naver calendars", async () => {
  for (const [slug, examples] of Object.entries({
    "visit-parking-booking": ["101481084", "101346010"],
    "layered-cut": ["101481083", "101383499"],
  })) {
    const html = await (await render("/guide/" + slug)).text();
    const panel = html.match(/<section id="choose-stylist"[\s\S]*?<\/section>/)?.[0];
    assert.ok(panel);
    const links = Array.from(panel.matchAll(/href="(https:\/\/m\.(?:place|booking)\.naver\.com\/[^"]+)"/g), m => m[1]);
    assert.deepEqual(links, ["5446859","5446852"].flatMap((id,i) => [
      "https://m.booking.naver.com/booking/13/bizes/1019974/items/" + id + "?area=ple",
      "https://m.place.naver.com/hairshop/12857507/styleInfo/" + examples[i],
    ]));
  }
});

test("layered cut guide distinguishes perm examples from cut-only bookings", async () => {
  const html = await (await render("/guide/layered-cut")).text();
  const section = html.match(/<section id="where"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  for (const id of ["101562801", "101562802"]) {
    assert.ok(section.includes('href="https://m.place.naver.com/hairshop/12857507/styleInfo/' + id + '"'));
  }
  assert.match(section, /둘 다 펌/);
  assert.match(section, /커트만 원하시면/);
});

test("menu and three comparison guides match both Naver calendars", async () => {
  const menu = await (await render("/services")).text();
  for (const [slug, labels] of Object.entries({
    "layered-cut": ["여성 디자인컷", "32,000원", "33,000원", "여성컷 + 샴푸", "27,000원", "30,000원"],
    "volume-magic-vs-magic-setting": ["매직 디지털/세팅펌", "120,000원", "140,000원", "150,000원", "90,000원"],
    "roots-or-full-color": ["3cm 이내", "숏컷", "70,000원", "단발", "80,000원", "55,000원", "남성뿌염+컷"],
  })) {
    assert.ok(menu.includes('href="/guide/' + slug + '#choose-stylist"'), slug);
    const html = await (await render("/guide/" + slug)).text();
    const panel = html.match(/<section id="choose-stylist"[\s\S]*?<\/section>/)?.[0];
    assert.ok(panel, slug);
    for (const label of [...labels, "5446852?area=ple", "5446859?area=ple"]) assert.ok(panel.includes(label), label);
    assert.doesNotMatch(panel, /startDate=|다운펌\+컷트/);
  }
});

test("first visit is reachable, with visible prices and real weekly schedules", async () => {
  const response = await render("/first-visit");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('rel="canonical" href="https://www.favhair.co.kr/first-visit"'));
  const article = html.match(/<article[\s\S]*?<\/article>/)?.[0];
  assert.ok(article);
  assert.equal(article.match(/<details/g)?.length, 5);
  for (const [off, id] of [["일요일","5446859"], ["월요일","5446852"]]) {
    assert.ok(article.includes('data-off="' + off + '" href="https://m.booking.naver.com/booking/13/bizes/1019974/items/' + id + '?area=ple"'));
  }
  for (const label of ["학생컷","17,000원","40,000원부터","여성컷","25,000원","뿌리매직","140,000원","임시 휴무"]) assert.ok(article.includes(label),label);
  for (const page of ["/","/guide","/services","/guide/layered-cut","/guide/down-perm-cycle"]) {
    assert.ok((await (await render(page)).text()).includes('href="/first-visit'),page);
  }
});

test("home stylist buttons skip the list and the first visit page leads with cut prices", async () => {
  const home = await (await render("/")).text();
  const team = home.match(/<section[^>]*id="team"[\s\S]*?<\/section>/)?.[0];
  assert.ok(team);
  for (const [name, id] of [["소정 원장", "5446852"], ["민서 실장", "5446859"]]) {
    assert.ok(team.includes('items/' + id + '?area=ple" target="_blank" rel="noreferrer">' + name + ' 예약'));
  }
  assert.ok(team.includes('href="/first-visit#days"'));
  const first = await (await render("/first-visit")).text();
  const initial = first.match(/<details[^>]*>[\s\S]*?<\/details>/)?.[0];
  assert.ok(initial?.includes("open=") && initial.includes("학생컷") && initial.includes("19,000원"));
  for (const id of ["cut-prices", "days"]) {
    assert.ok(first.includes('href="#' + id + '"') && first.includes('id="' + id + '"'));
  }
});

test("public coupon limits and price labels are visible before booking", async () => {
  for (const page of ["/first-visit", "/services"]) {
    const html = await (await render(page)).text();
    const note = html.match(/<aside[^>]+aria-label="네이버 첫 방문 쿠폰 사용 조건"[\s\S]*?<\/aside>/)?.[0];
    assert.ok(note, page);
    for (const text of ["5만 원 이상", "커트와 다운펌은 제외", "https://m.place.naver.com/hairshop/12857507/home"]) {
      assert.ok(note.includes(text), text);
    }
  }
  const visit = await (await render("/first-visit")).text();
  for (const text of ["17,000원은 민서 실장의 학생컷", "1세부터 19세", "펌 40,000원은 옆머리 다운펌", "날짜, 시간으로 검색"]) assert.ok(visit.includes(text), text);
  const days = visit.match(/<section id="days"[\s\S]*?<\/section>/)?.[0];
  assert.ok(days.includes('href="https://m.place.naver.com/hairshop/12857507/stylist"'));
  assert.ok(days.includes('href="tel:031-511-7345"'));
});

test("the salon's link hub connects each artist to their own calendar", async () => {
  const { readFile } = await import("node:fs/promises");
  const hub = await readFile(new URL("../public/hub/index.html", import.meta.url), "utf8");
  assert.ok(hub.includes('href="/first-visit#cut-prices"'));
  const cards = hub.match(/<article class="artist">[\s\S]*?<\/article>/g);
  assert.equal(cards.length, 2);
  for (const [name, id] of [["민서 실장", "5446859"], ["소정 원장", "5446852"]]) {
    const card = cards.find(c => c.includes('class="name">' + name + '</div>'));
    assert.ok(card.includes('items/' + id + '?area=ple"'));
  }
});
