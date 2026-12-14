// Examples from the salon's existing lookbook. They illustrate shapes and colours,
// not client results or a claim about the treatment used in each photo.
function look(id: string, title: string, alt: string, note: string) {
  return { src: `/assets/style-${id}.png`, title, alt, note };
}

const examples = {
  "layered-cut": [
    look("08", "얼굴 옆에 층을 내면", "광대 옆에서 바깥으로 이어지는 긴 머리 페이스라인 레이어드컷", "얼굴을 따라 흐르는 짧은 옆머리가 먼저 보여요. 머리를 묶었을 때도 이 부분을 남길지 생각해 보세요."),
    look("07", "아래쪽에 무게를 두면", "가슴선까지 이어지는 도톰한 초콜릿 브라운 롱 레이어드", "끝선이 도톰하게 모여요. 긴 머리를 자주 묶는다면 묶는 높이까지 닿는 길이를 남겨 두세요."),
  ],
  "signature-perms": [
    look("10", "볼 옆부터 보이는 웨이브", "볼 옆과 어깨에 볼륨이 모인 미디엄 웨이브", "어깨에 닿는 길이에서는 얼굴 양옆으로 컬이 얼마나 퍼지는지 살펴보세요."),
    look("03", "길게 흐르는 웨이브", "가슴선까지 가는 곡선이 이어지는 긴 머리 웨이브", "긴 머리에서 어느 높이부터 컬이 보이면 좋을지 사진에 손으로 짚어 보세요."),
  ],
  "volume-magic-vs-magic-setting": [
    look("02", "차분하게 떨어지는 결", "곧게 내려오다가 끝만 가볍게 안으로 감기는 긴 생머리", "말렸을 때 전체 윤곽을 매끈하게 정리하고 싶다면 이 사진처럼 끝이 살짝 모이는 모양을 참고하세요."),
    look("12", "선명하게 감기는 C컬", "쇄골 아래부터 안쪽으로 둥글게 감긴 브라운 레이어드 C컬", "머리끝에 둥근 선을 남기고 싶다면 어느 높이부터 휘어지면 좋을지 정해 보세요."),
  ],
  "mens-haircut": [
    look("06", "소프트 댄디컷", "앞머리가 양옆으로 부드럽게 갈라진 남자 소프트 댄디컷", "이마를 살짝만 열고 옆으로 넘긴 모양이에요. 앞머리를 내렸을 때 눈썹을 얼마나 덮을지도 정해 보세요."),
    look("11", "소프트 리젠트컷", "앞머리를 올리고 귀 주변을 짧게 정리한 남자 리젠트컷 옆모습", "이마를 드러내고 귀 위를 짧게 정리했어요. 앞머리를 세울 때는 뿌리부터 방향을 잡아요."),
  ],
  "roots-or-full-color": [
    look("07", "초콜릿 브라운", "짙은 초콜릿 브라운으로 차분하게 이어지는 긴 머리", "현재의 브라운 톤을 유지하고 싶다면 새로 자란 부분과 중간 길이의 색 차이를 살펴보세요."),
    look("09", "버건디", "붉은 와인빛이 도는 버건디 레이어드 헤어 컬러", "전체에 붉은 기를 더하고 싶다면 햇빛 아래에서 어느 정도로 보이길 원하는지 알려 주세요."),
  ],
};

type Look = ReturnType<typeof look>;
export function getExamples(slug: string): Look[] {
  return Object.hasOwn(examples, slug) ? examples[slug as keyof typeof examples] : [];
}
