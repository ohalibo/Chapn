// 회고록 기본 설정.
// 주차 날짜는 이제 관리자 빌더(admin/)에서 편집한 값이 우선이고,
// 여기 FIRST_WEEK_START / WEEK_COUNT는 "처음 한 번 기본값 채우기"용 시드입니다.
export const FIRST_WEEK_START = "2026-07-01";
export const WEEK_COUNT = 12;

// 한 회고에 첨부할 수 있는 사진 장수 / 용량 가드 (Firestore 문서 1개 최대 1MB 제한 때문)
export const MAX_PHOTOS = 2;
export const MAX_PHOTO_BASE64_TOTAL = 700000; // 대략 700KB 상당의 문자 수
export const PHOTO_MAX_WIDTH = 1000;
export const PHOTO_JPEG_QUALITY = 0.72;

// 팀원 폴더 색상 (관리자 빌더의 컬러 피커, 공개 사이트의 폴더 아이콘이 함께 씀)
export const DEFAULT_MEMBER_COLOR = { h: 208, s: 65, l: 60 };

// "이번 주 회고" / "다음 주 다짐" 질문 은행. 어드민이 주차마다 여기서 하나씩
// 골라(또는 랜덤으로) 그 주의 질문으로 지정해요. 질문을 지정하지 않은
// 주차는 DEFAULT_RETRO_QUESTION / DEFAULT_COMMIT_QUESTION으로 보여줘요.
export const DEFAULT_RETRO_QUESTION = "이번 주를 돌아보면 어땠나요?";
export const DEFAULT_COMMIT_QUESTION = "다음 주 다짐을 적어보세요";

// 작성하는 사람이 질문을 마음에 안 들어 할 때 직접 "다른 질문"으로
// 바꿔볼 수 있는 횟수. 회고/다짐 칸마다 각각 이 횟수만큼 바꿀 수 있어요.
export const QUESTION_REROLL_LIMIT = 2;

export const RETRO_QUESTIONS = [
  "이번 주 가장 뿌듯했던 순간은?",
  "나를 웃게 만든 일 하나",
  "이번 주 스스로 나 좀 잘했는데? 싶었던 순간.",
  "누군가에게 칭찬받거나 고맙다는 말 들은 일",
  "이번 주 가장 맛있게 먹은 음식! (디저트도 가능)",
  "이번 주 가장 편안했던 시간은 언제였어?",
  "나만 아는 작은 성취 하나",
  "이번 주 좀 아쉬웠던 순간",
  "\"다시 돌아가면 다르게 할 걸\" 싶은 일",
  "이번 주 체력 관리는 잘 되었나요? 피곤했던 이유가 있다면?",
  "미루고 미루다 결국 못한 일",
  "이번 주 나를 힘들게 한 것 한 가지",
  "괜히 신경 쓰였던 일",
  "요즘 꽂힌 노래/드라마/영상",
  "이번 주 산 물건 중 맘에 드는 거",
  "요즘 자주 하는 생각",
  "이번 주를 한 단어로 표현하면?",
  "이번 주에 가장 대화를 많이 나눈 한 사람은?",
  "고마웠던 사람 한 명",
  "이번 주에 하고 싶었는데 못한게 있다면?",
  "이번 주 컨디션 점수 (1~10) + 이유",
  "요즘 자주 검색하는 것!",
  "이번 주 기꺼이 포기하길 잘했다고 생각하는 일은?",
  "(당첨) 질문 내가 만들어서 답변하기!",
];

export const COMMIT_QUESTIONS = [
  "다음 주에 해보고 싶은 작은 일 하나",
  "다음 주엔 이것만큼은 꼭 하기",
  "다음 주의 나에게 주고 싶은 보상이 있다면?",
  "다음 주 기대되는 일이 있나요?",
  "다음 주에 '이 사람'에게 연락해본다면? 누구에게?",
  "다음 주 \"이것만은 끝내자\" 하는 일",
  "다음 주 나를 위해 챙기고 싶은 시간",
  "다음 주에 줄일 수 있는 한 가지",
  "다음 주 컨디션 관리 다짐",
  "(깜짝 미션) 다음 주에는 책 '한 소절'도 좋으니 읽은 후 인증을 남겨주세요.",
  "(깜짝 미션) 핸드폰 없이 30분 산책해보는건 어때요? 도전하고 느낀 점 알려주세요. (날이 춥다면 독서도 좋겠다)",
  "(깜짝 미션) 책상 위에서 안쓰는 물건이 있다면, 정리해보는건 어때요?",
  "(깜짝 미션) 폰 사진첩에서 가장 마음에 드는 사진 한 장 골라서 공유해주세요.",
  "(깜짝 미션) 하루 10분이라도 스트레칭하고 인증샷 남겨주세요.",
  "(깜짝 미션) 자기 전 10분, 오늘 있었던 좋은 일 하나 적어보는건 어때요?",
];

export function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) => Math.round(255 * x).toString(16).padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`.toUpperCase();
}

export function parseISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function toISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function formatMD(date) {
  return `${date.getMonth() + 1}.${date.getDate()}`;
}

export function formatRange(startISO, endISO) {
  if (!startISO || !endISO) return "";
  return `${formatMD(parseISO(startISO))} - ${formatMD(parseISO(endISO))}`;
}

// 관리자가 "기본값으로 채우기"를 누르거나, 데모 모드가 처음 초기화될 때 쓰는 시드 데이터.
export function defaultWeeksSeed() {
  const start = parseISO(FIRST_WEEK_START);
  const weeks = [];
  for (let n = 1; n <= WEEK_COUNT; n++) {
    const weekStart = addDays(start, (n - 1) * 7);
    const weekEnd = addDays(weekStart, 6);
    weeks.push({
      id: String(n),
      n,
      label: `${n}주차`,
      start: toISO(weekStart),
      end: toISO(weekEnd),
    });
  }
  return weeks;
}
