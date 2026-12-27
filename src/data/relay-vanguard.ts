/**
 * Relay Vanguard 페이지 콘텐츠.
 *
 * 이 파일과 `src/pages/*`, `src/components/relay/*`,
 * `public/assets/media/relay-vanguard/*` 만으로 페이지가 동작하도록 유지한다.
 * (별도 Cloudflare Pages 프로젝트 루트로 옮겨도 그대로 배포 가능해야 한다.)
 *
 * 화면에 보이는 문장은 한국어/영어/일본어 세 벌을 함께 보관하고,
 * 페이지는 현재 언어(locale)에 맞는 값만 골라 쓴다.
 */

export type Locale = "ko" | "en" | "ja";

export type Tri = { ko: string; en: string; ja: string };

export const locales: Locale[] = ["ko", "en", "ja"];

/** 언어별 페이지 경로. 한국어가 기본(`/`)이고 나머지는 하위 경로다. */
export const localePaths: Record<Locale, string> = {
  ko: "/",
  en: "/en/",
  ja: "/ja/"
};

export const localeNames: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語"
};

export const localeTags: Record<Locale, string> = {
  ko: "ko-KR",
  en: "en",
  ja: "ja"
};

export const pickText = (value: Tri, locale: Locale): string => value[locale] ?? value.ko;

const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const media = (path: string) => `${base}assets/media/relay-vanguard/${path}`;

export const site = {
  name: "Relay Vanguard",
  korean: "릴레이 뱅가드",
  tagline: "Signal is ON. The Ring is Yours.",
  slogan: {
    ko: "모든 펀치는 전파를 타고 흐릅니다",
    en: "Every punch travels on the signal",
    ja: "すべてのパンチは電波に乗って流れる"
  },
  motto: {
    ko: "One Ring, Many Voices.",
    en: "One Ring, Many Voices.",
    ja: "One Ring, Many Voices."
  },
  kicker: {
    ko: "VRC Boxing 방송팀",
    en: "VRC Boxing broadcast team",
    ja: "VRCボクシング配信チーム"
  },
  description: {
    ko: "Relay Vanguard는 VRChat 복싱(VRC Boxing)을 방송 가능한 오픈 스튜디오처럼 운영하는 한국어 팀입니다. 정기 연습은 매주 토요일 15:00 (KST) Group+ 인스턴스에서 열립니다.",
    en: "Relay Vanguard is a Korean VRC Boxing team that runs like a broadcast-ready open studio. Regular practice runs every Saturday at 15:00 KST in a Group+ instance.",
    ja: "Relay Vanguardは、VRChatボクシング(VRC Boxing)を配信可能なオープンスタジオのように運営する韓国語チームです。定期練習は毎週土曜15:00(KST)、Group+インスタンスで開催します。"
  },
  groupCode: "RLYVG.8352",
  scheduleText: {
    ko: "매주 토 15:00 (KST)",
    en: "Every Sat 15:00 (KST)",
    ja: "毎週土曜 15:00 (KST)"
  },
  scheduleNote: {
    ko: "매주 토요일 15:00 – 17:00 (2시간)",
    en: "Every Saturday, 15:00 – 17:00 (2 hours)",
    ja: "毎週土曜 15:00 – 17:00（2時間）"
  },
  joinScheduleLine: {
    ko: "정기 연습은 매주 토요일 15:00 – 17:00 (KST) · 2시간 · 방송 노출 동의 필수",
    en: "Regular practice every Saturday, 15:00 – 17:00 KST · 2 hours · broadcast consent required",
    ja: "定期練習は毎週土曜 15:00 – 17:00（KST）・2時間・配信への映り込みの同意が必要"
  },
  officialSince: {
    ko: "2026.05.11 VRC BOXING 공식팀",
    en: "Official VRC BOXING team since 2026.05.11",
    ja: "2026.05.11 VRC BOXING 公式チーム"
  },
  contact: "Discord yougif · REBINOA",
  studioLine: {
    ko: "방송 친화형 오픈 스튜디오",
    en: "A broadcast-friendly open studio",
    ja: "配信フレンドリーなオープンスタジオ"
  }
};

export const links = {
  group: "https://vrchat.com/home/group/grp_1cf18497-a232-4847-ba68-eea5b168a56e",
  groupMembers: "https://vrchat.com/home/group/grp_1cf18497-a232-4847-ba68-eea5b168a56e/members",
  groupShort: "https://vrc.group/RLYVG.8352",
  yougifVrchat: "https://vrchat.com/home/user/usr_7d6ccbbb-95d3-4416-8e1d-8c5c1f8374d6",
  rebinoaVrchat: "https://vrchat.com/home/user/usr_91d006cb-f8f3-4acd-a914-3e027f63fadf",
  yougifChzzk: "https://chzzk.naver.com/9b3c8f69447bed843261721afb6a96f4",
  yougifX: "https://x.com/vrc_yougif",
  cime: "https://ci.me/@yougif",
  relayX: "https://x.com/relay_vanguard",
  relayYoutube: "https://www.youtube.com/@RelayVanguard",
  instagram: "https://www.instagram.com/vrc_yougif/",
  discord: "https://discord.com/users/yougif",
  katinorChzzk: "https://chzzk.naver.com/live/b84b8caa552b148c4386229fdeb76e7d",
  leedoraChzzk: "https://chzzk.naver.com/703ac32bfe9fa3200bda5a2477ef20a2",
  rapiyaChzzk: "https://chzzk.naver.com/3d3aeb6baff8270c257053c5993648fd"
};

export const images = {
  hero: media("hero-ring.webp"),
  emblem: media("emblem.webp"),
  banner: media("brand-banner.webp"),
  avatar: media("yougif-avatar.webp"),
  glove: media("glove-onair.webp"),
  gloveIngame: media("glove-ingame.webp"),
  uniform: media("team-uniform.webp"),
  practice: media("practice-20260602.webp"),
  practice1031: media("practice-20261031.webp"),
  practice1019: media("practice-20261019.webp"),
  practice1226a: media("practice-20261226-group1.webp"),
  practice1226b: media("practice-20261226-group2.webp"),
  practice1226c: media("practice-20261226-glove.webp"),
  practice1226d: media("practice-20261226-seated.webp"),
  logo2026: media("logo-2026-12-06.webp"),
  character: media("character.webp"),
  wordmark: media("relay-vanguard-wordmark.webp"),
  og: media("og-relay-vanguard.jpg")
};

/* ---------------------------------------------------------------- 일정 */

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const SESSION_HOURS = 15;
const SESSION_MINUTES = 120;

/**
 * 2026-12-20 공지 이후 일정 운영 방식.
 * 정기 연습은 매주 토요일 15:00 (KST) 2시간.
 */
export const scheduleRule = {
  weekday: 6,
  time: "15:00",
  durationMinutes: SESSION_MINUTES,
  label: {
    ko: "매주 토 15:00",
    en: "Every Sat 15:00",
    ja: "毎週土曜 15:00"
  },
  note: {
    ko: "매주 토요일 15:00 – 17:00 (2시간)",
    en: "Every Saturday, 15:00 – 17:00 (2 hours)",
    ja: "毎週土曜 15:00 – 17:00（2時間）"
  }
};

export function isPracticeDay(utcWeekday: number): boolean {
  return utcWeekday === scheduleRule.weekday;
}

export type Session = {
  /** ISO 문자열 (UTC) */
  startIso: string;
  /** 2026-12-05 */
  dateKey: string;
  /** 12월 5일 (토) / Dec 5 (Sat) / 12月5日 (土) */
  label: string;
  weekday: string;
};

const WEEKDAYS: Record<Locale, string[]> = {
  ko: ["일", "월", "화", "수", "목", "금", "토"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ja: ["日", "月", "火", "水", "木", "金", "土"]
};

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

/** KST 기준 날짜 표기. 기준 시각과 해가 다르면 앞에 연도를 붙인다(예: 2027년 1월 2일 (토)). */
export function formatSessionLabel(
  date: Date,
  locale: Locale,
  reference: Date = new Date()
): Pick<Session, "dateKey" | "label" | "weekday"> {
  const kst = new Date(date.getTime() + KST_OFFSET_MS);
  const refKst = new Date(reference.getTime() + KST_OFFSET_MS);
  const weekdayNames = WEEKDAYS[locale] ?? WEEKDAYS.ko;
  const year = kst.getUTCFullYear();
  const month = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const day = String(kst.getUTCDate()).padStart(2, "0");
  const wd = weekdayNames[kst.getUTCDay()];
  const m = kst.getUTCMonth() + 1;
  const d = kst.getUTCDate();
  const crossYear = year !== refKst.getUTCFullYear();
  const label =
    locale === "en"
      ? crossYear
        ? `${MONTHS_EN[m - 1]} ${d}, ${year} (${wd})`
        : `${MONTHS_EN[m - 1]} ${d} (${wd})`
      : locale === "ja"
        ? crossYear
          ? `${year}年${m}月${d}日 (${wd})`
          : `${m}月${d}日 (${wd})`
        : crossYear
          ? `${year}년 ${m}월 ${d}일 (${wd})`
          : `${m}월 ${d}일 (${wd})`;
  return {
    dateKey: `${year}-${month}-${day}`,
    label,
    weekday: wd
  };
}

/** KST 기준 정기 연습 다음 회차를 계산한다(매주 토요일 15:00). */
export function upcomingSessions(locale: Locale, from: Date = new Date(), count = 3): Session[] {
  const sessions: Session[] = [];
  const day = new Date(from.getTime() + KST_OFFSET_MS);
  day.setUTCHours(0, 0, 0, 0);
  // 매주 토요일 1회라 다음 회차 3개를 찾으려면 최소 3주 이상 날짜를 넘겨야 한다.
  for (let i = -1; i < count * 7 + 8 && sessions.length < count; i += 1) {
    const cursor = new Date(day.getTime() + i * 24 * 60 * 60 * 1000);
    const weekday = cursor.getUTCDay();
    if (!isPracticeDay(weekday)) continue;
    // KST 15:00 = UTC 06:00 (같은 날짜)
    const start = new Date(cursor.getTime() + (SESSION_HOURS - 9) * 60 * 60 * 1000);
    const end = new Date(start.getTime() + SESSION_MINUTES * 60 * 1000);
    if (end.getTime() <= from.getTime()) continue;
    sessions.push({ startIso: start.toISOString(), ...formatSessionLabel(start, locale, from) });
  }
  return sessions;
}

/* ---------------------------------------------------------------- 로스터 */

export type Member = {
  id: string;
  role: Tri;
  name: string;
  alias?: string;
  body: Tri;
  href?: string;
  cta?: string;
  discord?: string;
  avatar?: string;
  avatarPosition?: string;
  initials: string;
  streamHref?: string;
  streamCta?: string;
  extraLinks?: [string, string][];
  badges: string[];
  lead?: boolean;
};

export const members: Member[] = [
  {
    id: "yougif",
    role: { ko: "팀장", en: "Team lead", ja: "チームリード" },
    name: "유 기 프",
    alias: "yougif",
    body: {
      ko: "Relay Vanguard 팀장. 팀 운영 전반, 방송 세팅, 녹화본 관리, Shorts/Reels 검수 흐름을 총괄한다. 훈련 장면이 그대로 콘텐츠로 이어지도록 링과 방송 화면을 함께 설계한다.",
      en: "Team lead of Relay Vanguard. Runs operations, broadcast setup, archive management and the Shorts/Reels review flow, and designs the ring together with the camera so training turns straight into content.",
      ja: "Relay Vanguardのチームリード。チーム運営全般、配信セッティング、録画の管理、Shorts/Reelsの確認フローを統括する。練習の場面がそのままコンテンツになるよう、リングと配信画面を一緒に設計する。"
    },
    href: links.yougifVrchat,
    cta: "VRChat",
    avatar: images.avatar,
    avatarPosition: "center 20%",
    initials: "YG",
    streamHref: links.yougifChzzk,
    streamCta: "치지직",
    extraLinks: [
      ["X", links.yougifX],
      ["CIME", links.cime]
    ],
    badges: ["Leader", "Operation", "Coach"],
    lead: true
  },
  {
    id: "katinor",
    role: { ko: "운영·코치", en: "Ops · coach", ja: "運営・コーチ" },
    name: "Katinor",
    alias: "카티노르",
    body: {
      ko: "버츄얼 아티스트이자 스트리머. Relay Vanguard 운영팀과 코치진으로 훈련 피드백과 팀 활동을 이끈다. 방송으로 훈련을 보여주는 일에 익숙하다.",
      en: "Virtual artist and streamer. Leads training feedback and team activity as part of the Relay Vanguard operations and coaching staff, and is used to showing practice on stream.",
      ja: "バーチャルアーティスト兼ストリーマー。Relay Vanguardの運営・コーチ陣として練習のフィードバックとチーム活動を導く。練習を配信で見せることに慣れている。"
    },
    href: "https://x.com/KatinorRayner",
    cta: "X",
    avatar: media("member-katinor.webp"),
    avatarPosition: "72% center",
    initials: "KA",
    streamHref: links.katinorChzzk,
    streamCta: "치지직",
    badges: ["Streamer", "Operation", "Coach"]
  },
  {
    id: "sandy",
    role: { ko: "운영팀", en: "Operations", ja: "運営" },
    name: "sandy_it",
    alias: "샌디",
    body: {
      ko: "네트워크 운영을 업으로 하는 엔지니어. 커뮤니티가 끊기지 않게 디스코드와 서버 흐름을 관리하고, 팀 운영의 뒷단을 단단하게 받친다.",
      en: "An engineer whose day job is network operations. Keeps the community from dropping by running the Discord and server flow, and holds up the back end of team operations.",
      ja: "ネットワーク運用を本業とするエンジニア。コミュニティが途切れないようDiscordとサーバーの流れを管理し、チーム運営の土台を支える。"
    },
    href: "https://x.com/sandy_it05",
    cta: "X",
    avatar: media("member-sandy.webp"),
    avatarPosition: "center 35%",
    initials: "SD",
    streamHref: "https://snrd.net",
    streamCta: "SNRD",
    extraLinks: [["VSTYLE X LINK", "https://vstylelink.com"]],
    badges: ["Operation", "Network", "Discord"]
  },
  {
    id: "rebinoa",
    role: { ko: "운영팀", en: "Operations", ja: "運営" },
    name: "レビノア",
    alias: "레비노아",
    body: {
      ko: "Relay Vanguard 운영팀. 신규 참가 문의와 팀 연락 창구를 맡고, 팀 활동과 훈련 흐름이 끊기지 않게 챙긴다.",
      en: "Relay Vanguard operations. Handles new-joiner questions and the team's contact window, keeping team activity and practice flow on track.",
      ja: "Relay Vanguardの運営。新規参加の問い合わせとチームの連絡窓口を担当し、チーム活動と練習の流れが途切れないよう支える。"
    },
    href: links.rebinoaVrchat,
    cta: "VRChat",
    avatar: media("member-rebinoa.webp"),
    avatarPosition: "64% center",
    initials: "RN",
    extraLinks: [["X", "https://x.com/Rebinoa_Phesyu"]],
    badges: ["Operation", "Contact", "Player"]
  },
  {
    id: "rapiya",
    role: { ko: "운영·코치", en: "Ops · coach", ja: "運営・コーチ" },
    name: "Rapiya",
    alias: "라피야",
    body: {
      ko: "VRC Main과 Boxing을 중심으로 활동하는 스트리머. 스파링 감각과 훈련 방향을 함께 잡고, 실전에서 통하는 움직임을 만든다.",
      en: "A streamer working mainly in VRC Main and Boxing. Sets the sparring feel and training direction together, building movement that works in a real match.",
      ja: "VRC MainとBoxingを中心に活動するストリーマー。スパーリングの感覚と練習の方向性を一緒に定め、実戦で通じる動きをつくる。"
    },
    href: "https://x.com/Rape_ya",
    cta: "X",
    avatar: media("member-rapiya.webp"),
    avatarPosition: "center 30%",
    initials: "RA",
    streamHref: links.rapiyaChzzk,
    streamCta: "치지직",
    badges: ["Streamer", "Operation", "Coach"]
  },
  {
    id: "yeonmuzi",
    role: { ko: "운영팀", en: "Operations", ja: "運営" },
    name: "yeonmuzi_연무지",
    alias: "연무지",
    body: {
      ko: "팀 비주얼 리드. 포스터와 팀 이미지의 방향을 잡고, 처음 오는 사람이 부담 없이 들어올 수 있는 연습 분위기와 코칭 흐름을 만든다.",
      en: "Visual lead on the team. Sets the direction of posters and team imagery, and shapes a practice mood and coaching flow that lets a first-timer walk in without pressure.",
      ja: "チームのビジュアルリード。ポスターとチームイメージの方向性を決め、初めて来る人が気負わず入れる練習の雰囲気とコーチングの流れをつくる。"
    },
    href: links.relayX,
    cta: "팀 X",
    avatar: media("member-yeonmuzi.webp"),
    avatarPosition: "center 30%",
    initials: "YM",
    badges: ["Visual", "Operation", "Coach"]
  },
  {
    id: "binyang",
    role: { ko: "운영·코치", en: "Ops · coach", ja: "運営・コーチ" },
    name: "☞★빈남입니다☆☜",
    alias: "빈냥",
    body: {
      ko: "훈련과 팀 활동에 꾸준히 함께하는 멤버. 링 위에서의 기록을 개인 채널로도 이어가며 팀 분위기를 밝게 만든다.",
      en: "A member who shows up to practice and team activity consistently. Carries ring records onto their own channel and keeps the team mood bright.",
      ja: "練習とチーム活動にこつこつ参加するメンバー。リングでの記録を個人チャンネルでも続け、チームの雰囲気を明るくする。"
    },
    href: "https://x.com/vrcBinMaen",
    cta: "X",
    avatar: media("member-binyang.webp"),
    avatarPosition: "center 24%",
    initials: "BN",
    badges: ["Player", "Operation", "Coach"]
  },
  {
    id: "siro",
    role: { ko: "팀원", en: "Member", ja: "メンバー" },
    name: "시로",
    alias: "aosorasiho",
    body: {
      ko: "훈련과 팀 활동에 함께하는 멤버. 팀 공지와 활동 흐름은 Relay Vanguard X와 개인 X에서 이어서 확인할 수 있다.",
      en: "A member training and taking part in team activity. Team notices and activity continue on Relay Vanguard X and personal X.",
      ja: "練習とチーム活動に参加するメンバー。チームの告知と活動の流れはRelay VanguardのXと個人のXで続けて確認できる。"
    },
    href: "https://x.com/aosorasiho",
    cta: "X",
    avatar: media("member-siro.webp"),
    avatarPosition: "center 30%",
    initials: "SR",
    badges: ["Player"]
  },
  {
    id: "leedora",
    role: { ko: "팀원", en: "Member", ja: "メンバー" },
    name: "LEEDORA",
    alias: "이도라",
    body: {
      ko: "마작·테이블탑 방송을 하는 스트리머. 복싱이 처음인 사람에게도 편하게 말을 거는 진행자로, 팀 방송의 온도를 맞춘다.",
      en: "A streamer who broadcasts mahjong and tabletop. The host who talks easily to people new to boxing, setting the temperature of the team's broadcast.",
      ja: "麻雀・テーブルトップ配信を行うストリーマー。ボクシングが初めての人にも気軽に声をかける進行役として、チーム配信の温度を整える。"
    },
    href: "https://x.com/IngMajag",
    cta: "X",
    avatar: media("member-leedora.webp"),
    avatarPosition: "center 28%",
    initials: "LD",
    streamHref: links.leedoraChzzk,
    streamCta: "치지직",
    badges: ["Player", "Streamer"]
  },
  {
    id: "kuro",
    role: { ko: "팀원", en: "Member", ja: "メンバー" },
    name: "Kuro",
    alias: "kuro_439",
    body: {
      ko: "Discord 선수방에서 함께하는 선수. 팀 스파링 영상의 주인공으로 자주 등장하는 링 위의 얼굴이다.",
      en: "A player from the Discord players' channel, and a face on the ring who often takes the lead in the team's sparring videos.",
      ja: "Discordの選手部屋で一緒に活動する選手。チームのスパーリング動画でよく主役を務めるリングの顔です。"
    },
    cta: "Discord",
    discord: "kuro_439",
    avatar: media("avatars/member-kuro.webp"),
    avatarPosition: "center 30%",
    initials: "KU",
    badges: ["Player"]
  },
  {
    id: "saram",
    role: { ko: "팀원", en: "Member", ja: "メンバー" },
    name: "사람",
    alias: "_sa_ram",
    body: {
      ko: "Discord 선수방에서 함께하는 선수. 정기 연습과 팀 스파링에 참여하며 링 위에서 함께한다.",
      en: "A player from the Discord players' channel who joins regular practice and team sparring on the ring.",
      ja: "Discordの選手部屋で一緒に活動する選手。定期練習とチームのスパーリングに参加し、リングで共にします。"
    },
    cta: "Discord",
    discord: "_sa_ram",
    avatar: media("avatars/member-saram.webp"),
    avatarPosition: "center 40%",
    initials: "SA",
    badges: ["Player"]
  }
];

/* ---------------------------------------------------------------- 언어 안내 */

export type LanguageGuide = {
  id: Locale;
  label: string;
  name: string;
  title: string;
  body: string;
  points: string[];
  cta: string;
  lang: string;
};

export const languageGuides: LanguageGuide[] = [
  {
    id: "ko",
    label: "KO",
    name: "한국어",
    lang: "ko",
    title: "하나의 링, 여러 목소리",
    body:
      "누구나 쉽게 시작하고 오래 즐기는 VR 복싱 문화를 만듭니다. 실력의 우열보다 꾸준함과 스포츠맨십을 중요하게 여기고, 시행착오와 작은 깨달음을 함께 나누는 오픈 스튜디오를 지향합니다.",
    points: [
      "정기 연습은 매주 토요일 15:00 (KST), VRChat Group+ 인스턴스에서 열립니다.",
      "방송·녹화·클립 공개에 동의하면 누구나 참여할 수 있습니다.",
      "가입 문의와 최종 승인은 Discord yougif로 받습니다."
    ],
    cta: "VRChat 그룹 참가"
  },
  {
    id: "en",
    label: "EN",
    name: "English",
    lang: "en",
    title: "One Ring, Many Voices",
    body:
      "A broadcast-friendly open studio for VRC Boxing. We value consistency and sportsmanship over raw skill, and we grow together through trial and error — the small realizations matter as much as the wins.",
    points: [
      "Regular practice runs every Saturday at 15:00 KST in a Group+ instance.",
      "Anyone may join as long as you agree to being streamed, recorded and clipped.",
      "Membership questions and final approval go through Discord yougif."
    ],
    cta: "Join the VRChat group"
  },
  {
    id: "ja",
    label: "JA",
    name: "日本語",
    lang: "ja",
    title: "一つのリング、多くの声",
    body:
      "誰もが気軽に始められ、長く楽しめるVRボクシング文化を目指します。実力より継続とスポーツマンシップを重視し、試行錯誤と小さな気づきを分かち合いながら一緒に成長するオープンスタジオです。",
    points: [
      "定期練習は毎週土曜の15時（KST）、VRChatのGroup+インスタンスで開催します。",
      "配信・録画・クリップ公開に同意いただければ、どなたでも参加できます。",
      "参加のご相談と最終承認はDiscord yougifまでお願いします。"
    ],
    cta: "VRChatグループに参加"
  }
];

/* ---------------------------------------------------------------- 훈련 · 안내 */

export const vrcBoxingPoints: Tri[] = [
  {
    ko: "잽과 스트레이트의 차이, 카운터 타이밍, 바디 블로우까지 기본기에서 실전 기술로 이어서 다룹니다.",
    en: "From the difference between a jab and a straight, to counter timing and body blows — basics lead into live technique.",
    ja: "ジャブとストレートの違い、カウンターのタイミング、ボディブローまで、基本から実戦技術へとつなげて扱います。"
  },
  {
    ko: "공격 후 즉시 가드로 돌아오는 리커버리와 링을 넓게 쓰는 U자 스텝을 기초 훈련의 핵심으로 삼습니다.",
    en: "Recovery that returns straight to guard after a punch, and U-shaped steps that use the whole ring, are the core of our basics.",
    ja: "攻撃後すぐガードに戻るリカバリーと、リングを広く使うU字ステップを基礎練習の核としています。"
  },
  {
    ko: "샌드백 치기, 거리 조절, 상대 움직임 읽기처럼 링 위에서 바로 쓰이는 감각을 함께 익힙니다.",
    en: "We build the senses that work on the ring right away: hitting the sandbag, managing distance, reading the opponent's movement.",
    ja: "サンドバッグ打ち、距離の調整、相手の動きを読むことなど、リングでそのまま使える感覚を一緒に身につけます。"
  }
];

export const operatingLoop: { step: string; name: Tri; body: Tri }[] = [
  {
    step: "01",
    name: { ko: "공지", en: "Notice", ja: "告知" },
    body: {
      ko: "X(@relay_vanguard)로 정기 연습 일정과 그날의 훈련 테마를 알립니다.",
      en: "We post the practice schedule and that day's training theme on X (@relay_vanguard).",
      ja: "X(@relay_vanguard)で定期練習の日程とその日の練習テーマを告知します。"
    }
  },
  {
    step: "02",
    name: { ko: "입장", en: "Join", ja: "入場" },
    body: {
      ko: "VRChat Group+ 인스턴스에 들어와 방송 동의와 훈련 수칙을 확인합니다.",
      en: "You join the VRChat Group+ instance and check the broadcast consent and training rules.",
      ja: "VRChatのGroup+インスタンスに入り、配信の同意と練習ルールを確認します。"
    }
  },
  {
    step: "03",
    name: { ko: "기초", en: "Basics", ja: "基礎" },
    body: {
      ko: "잽, 스트레이트, 리커버리, U자 스텝을 반복해서 몸에 붙입니다.",
      en: "Jab, straight, recovery and the U-step are repeated until they stick in the body.",
      ja: "ジャブ、ストレート、リカバリー、U字ステップを繰り返して体に覚えさせます。"
    }
  },
  {
    step: "04",
    name: { ko: "응용", en: "Apply", ja: "応用" },
    body: {
      ko: "샌드백, 거리 조절, 카운터 타이밍을 피드백과 함께 맞춰 봅니다.",
      en: "Sandbag work, distance control and counter timing are tuned with feedback.",
      ja: "サンドバッグ、距離の調整、カウンターのタイミングをフィードバックとともに合わせていきます。"
    }
  },
  {
    step: "05",
    name: { ko: "기록", en: "Record", ja: "記録" },
    body: {
      ko: "훈련 하이라이트를 Shorts와 X 아카이브로 남겨 다음 연습의 기준으로 삼습니다.",
      en: "Training highlights are kept as Shorts and an X archive and become the reference for the next practice.",
      ja: "練習のハイライトをShortsとXのアーカイブに残し、次の練習の基準にします。"
    }
  }
];

export const rules: Tri[] = [
  {
    ko: "그룹 규칙은 한국어 소통과 연습회 참석입니다. 그룹 전용 인스턴스에서 만납니다.",
    en: "The group rules are Korean-language communication and attending practice. We meet in the group-only instance.",
    ja: "グループのルールは韓国語でのやり取りと練習会への参加です。グループ専用インスタンスで集まります。"
  },
  {
    ko: "인스턴스는 상시 방송·녹화·클립 송출이 허용되는 방송 친화형 오픈 스튜디오입니다.",
    en: "The instance is a broadcast-friendly open studio where streaming, recording and clipping are always allowed.",
    ja: "インスタンスは常時配信・録画・クリップ公開が許される配信フレンドリーなオープンスタジオです。"
  },
  {
    ko: "정식 팀원은 실력보다 꾸준함, 소통, 스포츠맨십을 우선으로 선발합니다.",
    en: "Official members are chosen for consistency, communication and sportsmanship before skill.",
    ja: "正式メンバーは実力よりも継続、コミュニケーション、スポーツマンシップを優先して選びます。"
  },
  {
    ko: "스트리머가 아니거나 다른 팀 소속이어도, 방송 송출에 동의하면 정기 연습에 참여할 수 있습니다.",
    en: "You do not have to be a streamer or be unaffiliated: agree to being broadcast and you can join regular practice.",
    ja: "ストリーマーでなくても、他のチーム所属でも、配信への同意があれば定期練習に参加できます。"
  },
  {
    ko: "과도한 친목보다 운동과 실력 향상에 집중합니다. 모두가 소외되지 않는 분위기를 지킵니다.",
    en: "We focus on training and improvement over socializing, and keep everyone from being left out.",
    ja: "過度な親睦よりも運動と上達に集中します。誰も取り残されない雰囲気を守ります。"
  },
  {
    ko: "참가자는 방송·녹화·클립 공개에 동의한 것으로 봅니다.",
    en: "Joining means you agree to being streamed, recorded and clipped.",
    ja: "参加者は配信・録画・クリップ公開に同意したものとみなします。"
  },
  {
    ko: "방송·녹화 중인 연습회에 들어올 때는 팀장에게 직접 말해 주세요. 그 자리에서 안내합니다.",
    en: "When you enter a practice that is being streamed or recorded, tell the team lead directly and we will guide you on the spot.",
    ja: "配信・録画中の練習会に入るときは、チームリードに直接伝えてください。その場で案内します。"
  },
  {
    ko: "월드 소개가 필요하면 미리 요청해 주세요. 연습 전후로 짧게 안내합니다.",
    en: "Ask in advance if you need a world tour; we walk you through it briefly before or after practice.",
    ja: "ワールドの紹介が必要なら事前に依頼してください。練習の前後に短く案内します。"
  }
];

/** 11월 2일 Discord 공지 원문에서 정리한 운영 방식. */
export const coachingNotes: { kicker: string; title: Tri; body: Tri }[] = [
  {
    kicker: "1:1 Coaching",
    title: { ko: "링 위에서 한 사람씩", en: "One at a time on the ring", ja: "リングで一人ずつ" },
    body: {
      ko: "단체 강의가 필요한 날에는 함께 하지만, 대부분은 링 위에서 1:1로 실력에 맞춰 코칭합니다. 무엇을 왜 그렇게 하는지까지 짚고 넘어갑니다.",
      en: "Some days call for a group session, but most coaching happens 1:1 on the ring, matched to your level, down to what you are doing and why.",
      ja: "団体のレクチャーが必要な日は一緒にやりますが、ほとんどはリングの上で1:1、実力に合わせてコーチングします。何をなぜそうするのかまで確認します。"
    }
  },
  {
    kicker: "Newcomer",
    title: { ko: "처음이면 더 자세히", en: "More detail if it is your first time", ja: "初めてならもっと詳しく" },
    body: {
      ko: "원투·훅·어퍼의 원리, 스텝과 자세가 왜 그렇게 되는지까지 설명합니다. 링 위에서 \"뉴비\"라고 한 번만 말해 주세요.",
      en: "We explain the principle of the one-two, hook and uppercut, and why the steps and posture work that way. Just say \"newbie\" once on the ring.",
      ja: "ワンツー・フック・アッパーの原理、ステップと姿勢がなぜそうなるのかまで説明します。リングの上で「ニュービー」と一度言ってください。"
    }
  },
  {
    kicker: "Open Studio",
    title: { ko: "누구나 주는 피드백", en: "Feedback from anyone", ja: "誰でもくれるフィードバック" },
    body: {
      ko: "팀 소속과 상관없이 각자의 시선으로 편하게 피드백을 주고받습니다. 배우는 사람도 가르치는 사람도 같은 링 위에 있습니다.",
      en: "Team member or not, everyone swaps feedback from their own point of view. The learner and the teacher stand on the same ring.",
      ja: "チーム所属に関係なく、それぞれの視点で気軽にフィードバックを交わします。学ぶ人も教える人も同じリングの上にいます。"
    }
  }
];

/* ---------------------------------------------------------------- 갤러리 */

export type GalleryItem = {
  id: string;
  src: string;
  alt: Tri;
  title: Tri;
  meta: Tri;
  caption: Tri;
  kind: "poster" | "field" | "gear" | "clip";
  span?: boolean;
};

export const posters: GalleryItem[] = [
  {
    id: "poster-1224",
    src: media("poster-2026-12-24-sat15.webp"),
    alt: {
      ko: "Relay Vanguard 2026년 12월 24일 정기 연습 공지 포스터 — 매주 토요일 15시",
      en: "Relay Vanguard notice poster for 24 December 2026 — regular practice every Saturday at 15:00",
      ja: "Relay Vanguard 2026年12月24日の定期練習告知ポスター — 毎週土曜15時"
    },
    title: { ko: "토요일 15시 정기 연습 공지", en: "Saturday 15:00 practice notice", ja: "土曜15時の定期練習告知" },
    meta: { ko: "2026.12.24", en: "2026.12.24", ja: "2026.12.24" },
    caption: {
      ko: "새 RV 불꽃 로고와 5대 플랫폼 공식 로고(YouTube·치지직·SOOP·씨미·Twitch)로 다시 만든 세로형 포스터. 정기 연습은 매주 토요일 15:00 (KST)입니다.",
      en: "The vertical poster rebuilt with the new RV flame logo and the official logos of five platforms (YouTube, CHZZK, SOOP, CIME, Twitch). Regular practice is every Saturday at 15:00 KST.",
      ja: "新しいRV炎ロゴと5プラットフォームの公式ロゴ（YouTube・CHZZK・SOOP・CIME・Twitch）で作り直した縦型ポスター。定期練習は毎週土曜15:00（KST）です。"
    },
    kind: "poster",
    span: true
  },
  {
    id: "poster-1112",
    src: media("poster-2026-11-07-notice.webp"),
    alt: {
      ko: "Relay Vanguard 2026년 11월 7일 팀원 모집 공지 포스터",
      en: "Relay Vanguard member recruitment notice poster for 7 November 2026",
      ja: "Relay Vanguard 2026年11月7日のメンバー募集告知ポスター"
    },
    title: { ko: "팀원 모집 공지", en: "Recruitment notice", ja: "メンバー募集告知" },
    meta: { ko: "2026.11.07", en: "2026.11.07", ja: "2026.11.07" },
    caption: {
      ko: "정기 연습 시간과 방송 노출 동의, 문의 경로를 한 장에 담은 11월 공지 포스터. 2026-11-05 공지로 연습 일정은 1월 초까지 토요일 21시로 바뀌었습니다(이후 12.24 공지로 매주 토 15:00 변경).",
      en: "The November notice poster collecting practice times, consent to being on stream and where to ask, in one sheet. The 2026-11-05 notice moved practice to Saturdays at 21:00 until early January (changed to Saturdays 15:00 by the 12.24 notice).",
      ja: "定期練習の時間、配信への映り込みの同意、問い合わせ先を1枚にまとめた11月の告知ポスター。2026-11-05の告知で、練習は1月初旬まで土曜21時になりました（12.24の告知で毎週土曜15:00に変更）。"
    },
    kind: "poster",
    span: true
  },
  {
    id: "poster-1031",
    src: media("poster-2026-10-31.webp"),
    alt: {
      ko: "Relay Vanguard 10월 31일에서 11월 2일 자유 방송 안내 포스터",
      en: "Relay Vanguard free-broadcast poster for 31 October to 2 November",
      ja: "Relay Vanguard 10月31日から11月2日の自由配信案内ポスター"
    },
    title: { ko: "우리 그룹은 자유 방송", en: "Our group streams freely", ja: "このグループは自由に配信" },
    meta: { ko: "2026.10.31 – 11.02", en: "2026.10.31 – 11.02", ja: "2026.10.31 – 11.02" },
    caption: {
      ko: "그룹 인스턴스에서 자유롭게 방송할 수 있다는 점을 앞세운 버전. 연습·문의 시간이 카드로 나뉘어 있다.",
      en: "A version that leads with streaming freely in the group instance, with practice and inquiry times split into cards.",
      ja: "グループインスタンスで自由に配信できることを前面に出した版。練習と問い合わせの時間がカードで分かれている。"
    },
    kind: "poster"
  },
  {
    id: "poster-1017",
    src: media("poster-2026-10-17.webp"),
    alt: {
      ko: "Relay Vanguard 10월 17일에서 24일 팀원 모집 포스터",
      en: "Relay Vanguard member recruitment poster for 17 to 24 October",
      ja: "Relay Vanguard 10月17日から24日のメンバー募集ポスター"
    },
    title: { ko: "첫 리뉴얼 포스터", en: "First renewal poster", ja: "最初のリニューアルポスター" },
    meta: { ko: "2026.10.17 – 10.24", en: "2026.10.17 – 10.24", ja: "2026.10.17 – 10.24" },
    caption: {
      ko: "팀 컬러를 무광 블랙과 레드 네온으로 정리하고, 모집 문구를 한눈에 보이게 바꾼 첫 버전.",
      en: "The first version that set the team colours to matte black and red neon and made the recruiting line readable at a glance.",
      ja: "チームカラーをマットブラックとレッドネオンに整理し、募集の文言を一目で読めるようにした最初の版。"
    },
    kind: "poster"
  },
  {
    id: "poster-a4",
    src: media("poster-a4.webp"),
    alt: {
      ko: "Relay Vanguard A4 비율 대표 포스터",
      en: "Relay Vanguard main poster in A4 ratio",
      ja: "Relay Vanguard A4比率の代表ポスター"
    },
    title: { ko: "대표 A4 포스터", en: "Main A4 poster", ja: "代表A4ポスター" },
    meta: { ko: "A4 · 864 × 1232", en: "A4 · 864 × 1232", ja: "A4 · 864 × 1232" },
    caption: {
      ko: "팀 소개와 참가 동선을 인쇄용 비율로 정리한 대표 포스터.",
      en: "The main poster laying out the team introduction and how to join at print ratio.",
      ja: "チーム紹介と参加の流れを印刷用の比率でまとめた代表ポスター。"
    },
    kind: "poster"
  }
];

export const fieldShots: GalleryItem[] = [
  {
    id: "field-practice-1226-a",
    src: images.practice1226a,
    alt: {
      ko: "12월 26일 정기 연습회를 마치고 링 위에 모인 참가자들의 단체 사진",
      en: "Group photo of participants gathered on the ring after the 26 December regular practice",
      ja: "12月26日の定期練習会を終えてリングに集まった参加者の集合写真"
    },
    title: { ko: "12월 26일 정기 연습회 단체 ①", en: "Dec 26 practice group ①", ja: "12月26日の練習会 集合①" },
    meta: { ko: "2026.12.26", en: "2026.12.26", ja: "2026.12.26" },
    caption: {
      ko: "토요일 정기 연습회를 마치고 링 위에 모인 참가자들. 스파링과 피드백, 단체 사진까지 함께한 하루였습니다. @relay_vanguard X에 12월 27일 게시한 사진입니다.",
      en: "Participants gathered on the ring after Saturday's regular practice — a day of sparring, feedback and group photos. Posted on @relay_vanguard X on 27 December.",
      ja: "土曜の定期練習会を終えてリングに集まった参加者たち。スパーリングとフィードバック、集合写真まで一緒に過ごした一日でした。@relay_vanguard Xに12月27日投稿の写真です。"
    },
    kind: "field",
    span: true
  },
  {
    id: "field-practice-1226-b",
    src: images.practice1226b,
    alt: {
      ko: "12월 26일 정기 연습회 단체 사진 두 번째 컷 — 앞줄 참가자가 양손으로 브이를 한 포즈",
      en: "Second group photo from the 26 December regular practice, with a front-row participant making double peace signs",
      ja: "12月26日の定期練習会の集合写真2枚目 — 前列の参加者が両手でピースをしたポーズ"
    },
    title: { ko: "12월 26일 정기 연습회 단체 ②", en: "Dec 26 practice group ②", ja: "12月26日の練習会 集合②" },
    meta: { ko: "2026.12.26", en: "2026.12.26", ja: "2026.12.26" },
    caption: {
      ko: "같은 날 이어진 두 번째 단체 컷. 앞줄 참가자가 양손으로 브이를 한 포즈입니다.",
      en: "The second group shot from the same day, with a front-row participant making double peace signs.",
      ja: "同じ日の2枚目の集合カット。前列の参加者が両手でピースをしたポーズです。"
    },
    kind: "field"
  },
  {
    id: "field-practice-1226-glove",
    src: images.practice1226c,
    alt: {
      ko: "샌드백 앞에서 글러브를 낀 채 스파링을 기다리는 참가자",
      en: "A participant wearing gloves waiting to spar beside the punching bags",
      ja: "サンドバッグの前でグローブを着けてスパーリングを待つ参加者"
    },
    title: { ko: "스파링 준비", en: "Ready to spar", ja: "スパーリング準備" },
    meta: { ko: "2026.12.26", en: "2026.12.26", ja: "2026.12.26" },
    caption: {
      ko: "샌드백 옆에서 글러브를 끼고 스파링을 기다리는 한 컷. 12월 26일 연습회 사진입니다.",
      en: "A moment beside the punching bags, gloves on and waiting to spar. From the 26 December practice.",
      ja: "サンドバッグの横でグローブを着け、スパーリングを待つワンカット。12月26日の練習会の写真です。"
    },
    kind: "field"
  },
  {
    id: "field-practice-1226-seated",
    src: images.practice1226d,
    alt: {
      ko: "12월 26일 연습회에서 링 옆에 앉아 있는 참가자",
      en: "A participant seated beside the ring at the 26 December practice",
      ja: "12月26日の練習会でリングの横に座っている参加者"
    },
    title: { ko: "링 옆에서 한 컷", en: "A seat by the ring", ja: "リング脇でワンカット" },
    meta: { ko: "2026.12.26", en: "2026.12.26", ja: "2026.12.26" },
    caption: {
      ko: "연습회 중 링 옆에 앉아 잠시 쉬는 순간. 12월 26일 연습회 사진입니다.",
      en: "A short break beside the ring during practice, from the 26 December session.",
      ja: "練習会の合間にリングの横で一休みする瞬間。12月26日の練習会の写真です。"
    },
    kind: "field"
  },
  {
    id: "field-practice",
    src: images.practice,
    alt: {
      ko: "Relay Vanguard 연습회 단체 사진",
      en: "Relay Vanguard practice group photo",
      ja: "Relay Vanguard 練習会の集合写真"
    },
    title: { ko: "연습회 단체", en: "Practice group", ja: "練習会の集合" },
    meta: { ko: "2026.06.02", en: "2026.06.02", ja: "2026.06.02" },
    caption: {
      ko: "링 위에 모인 팀원들. 훈련이 끝나면 이렇게 한 장씩 남겨 팀의 시간을 쌓는다.",
      en: "Members gathered on the ring. After practice they take one shot like this to stack up the team's time.",
      ja: "リングに集まったメンバー。練習が終わるとこうして1枚ずつ残し、チームの時間を積み重ねる。"
    },
    kind: "field",
    span: true
  },
  {
    id: "field-practice-1031",
    src: images.practice1031,
    alt: {
      ko: "10월 31일 연습회를 마치고 무대에 모인 Relay Vanguard 팀원들",
      en: "Relay Vanguard members gathered on stage after the 31 October practice",
      ja: "10月31日の練習会を終えてステージに集まったRelay Vanguardのメンバー"
    },
    title: { ko: "10월 마지막 연습회", en: "Last practice of October", ja: "10月最後の練習会" },
    meta: { ko: "2026.10.31", en: "2026.10.31", ja: "2026.10.31" },
    caption: {
      ko: "10월의 마지막 연습일이었던 10월 31일 토요일, 훈련을 마치고 무대에 모인 팀원들. 링에 오른 시간을 한 장으로 남겼습니다.",
      en: "Saturday 31 October, the last practice day of the month: members gathered on stage once training was done, keeping the time spent on the ring in one shot.",
      ja: "10月最後の練習日だった10月31日（土）、練習を終えてステージに集まったメンバー。リングに上がった時間を1枚に残しました。"
    },
    kind: "field"
  },
  {
    id: "field-practice-1019",
    src: images.practice1019,
    alt: {
      ko: "월요일 연습회에서 메가폰을 든 팀원과 함께 모인 Relay Vanguard 팀원들",
      en: "Relay Vanguard members together with a member holding a megaphone at the Monday practice",
      ja: "月曜の練習会でメガホンを持ったメンバーと一緒に集まったRelay Vanguardのメンバー"
    },
    title: { ko: "월요일 연습회", en: "Monday practice", ja: "月曜の練習会" },
    meta: { ko: "2026.10.19 (월)", en: "2026.10.19 (Mon)", ja: "2026.10.19 (月)" },
    caption: {
      ko: "월요일 연습회에서 모인 팀원들. 11월 5일 공지 전까지는 월·토 21:00에 함께 링에 올랐습니다.",
      en: "Members gathered at a Monday practice. Until the 5 November notice, the team stepped on the ring on Monday and Saturday at 21:00.",
      ja: "月曜の練習会で集まったメンバー。11月5日の告知までは月・土21:00に一緒にリングへ上がっていました。"
    },
    kind: "field"
  },
  {
    id: "field-rabbit",
    src: media("yeonmuzi-rabbit.webp"),
    alt: {
      ko: "연무지 토끼폼 아바타와 링 비주얼",
      en: "Yeonmuzi's rabbit-form avatar and the ring visual",
      ja: "ヨンムジのうさぎフォームアバターとリングのビジュアル"
    },
    title: { ko: "토끼폼 비주얼", en: "Rabbit-form visual", ja: "うさぎフォームのビジュアル" },
    meta: { ko: "2026.05.23", en: "2026.05.23", ja: "2026.05.23" },
    caption: {
      ko: "연무지의 토끼폼. 팀 비주얼과 방송 장면에 같이 남기는 캐릭터.",
      en: "Yeonmuzi's rabbit form, a character kept alongside the team visual and broadcast scenes.",
      ja: "ヨンムジのうさぎフォーム。チームビジュアルと配信画面に一緒に残すキャラクター。"
    },
    kind: "field"
  },
  {
    id: "field-katinor",
    src: media("member-katinor.webp"),
    alt: {
      ko: "Katinor 아바타가 링에 서 있는 장면",
      en: "Katinor's avatar standing on the ring",
      ja: "リングに立つKatinorのアバター"
    },
    title: { ko: "링 위의 카티노르", en: "Katinor on the ring", ja: "リングの上のカティノール" },
    meta: { ko: "2026.05.18", en: "2026.05.18", ja: "2026.05.18" },
    caption: {
      ko: "코치진으로 훈련 피드백을 맡는 카티노르. 방송 화면에도 자주 등장한다.",
      en: "Katinor leads training feedback as part of the coaching staff and appears often on the broadcast.",
      ja: "コーチ陣として練習のフィードバックを担うカティノール。配信画面にもよく登場する。"
    },
    kind: "field"
  }
];

/** 카티노르님이 Discord #사진및영상에 올린 움짤. GIF 그대로 재생한다. */
export const motionShots: GalleryItem[] = [
  {
    id: "clip-0609-1",
    src: media("boxing-20260609-s-1.gif"),
    alt: {
      ko: "2026년 6월 9일 링 위 스파링 장면 움짤",
      en: "Animated clip of a sparring scene on the ring, 9 June 2026",
      ja: "2026年6月9日のリング上のスパーリング場面のGIF"
    },
    title: { ko: "6월 9일 스파링 ①", en: "Sparring, Jun 9 ①", ja: "6月9日のスパーリング①" },
    meta: { ko: "2026.06.09 · GIF", en: "2026.06.09 · GIF", ja: "2026.06.09 · GIF" },
    caption: {
      ko: "카티노르님이 Discord #사진및영상에 올린 6월 9일 스파링 장면. 짧게 잘라 둔 움짤이라 링 위 흐름이 그대로 보입니다.",
      en: "A sparring scene from 9 June that Katinor posted in Discord #photos-and-videos. A short loop, so the flow on the ring shows as it is.",
      ja: "カティノールがDiscord #写真と動画 に投稿した6月9日のスパーリング場面。短く切り取ったGIFなので、リング上の流れがそのまま見えます。"
    },
    kind: "clip"
  },
  {
    id: "clip-0609-2",
    src: media("boxing-20260609-s-2.gif"),
    alt: {
      ko: "2026년 6월 9일 링 위 스파링 장면 움짤 (두 번째)",
      en: "Second animated clip of a sparring scene on the ring, 9 June 2026",
      ja: "2026年6月9日のリング上のスパーリング場面のGIF（2本目）"
    },
    title: { ko: "6월 9일 스파링 ②", en: "Sparring, Jun 9 ②", ja: "6月9日のスパーリング②" },
    meta: { ko: "2026.06.09 · GIF", en: "2026.06.09 · GIF", ja: "2026.06.09 · GIF" },
    caption: {
      ko: "같은 날 이어진 스파링의 다른 장면. 연습회에서 오간 공방을 짧게 담았습니다.",
      en: "Another moment from the same day's sparring, a short capture of the exchanges at practice.",
      ja: "同じ日のスパーリングの別の場面。練習会で交わされた攻防を短く収めています。"
    },
    kind: "clip"
  },
  {
    id: "clip-0526",
    src: media("katinor-20260526-1.gif"),
    alt: {
      ko: "2026년 5월 26일 링 위 장면 움짤",
      en: "Animated clip of a ring scene, 26 May 2026",
      ja: "2026年5月26日のリング上の場面のGIF"
    },
    title: { ko: "5월 26일 링 위", en: "On the ring, May 26", ja: "5月26日のリング" },
    meta: { ko: "2026.05.26 · GIF", en: "2026.05.26 · GIF", ja: "2026.05.26 · GIF" },
    caption: {
      ko: "5월 26일 연습회의 한 장면. 훈련이 끝난 뒤에도 링 위에서 이어진 공방을 그대로 남겼습니다.",
      en: "A moment from the 26 May practice, keeping the exchanges that continued on the ring after training.",
      ja: "5月26日の練習会の一場面。練習が終わったあともリングの上で続いた攻防をそのまま残しました。"
    },
    kind: "clip"
  }
];

export const gearShots: GalleryItem[] = [
  {
    id: "gear-logo-1206",
    src: images.logo2026,
    alt: {
      ko: "Relay Vanguard 2026년 12월 6일 확정 신형 공식 RV 불꽃 로고",
      en: "Relay Vanguard's new official RV flame logo, confirmed on 6 December 2026",
      ja: "Relay Vanguard 2026年12月6日確定の新しい公式RV炎ロゴ"
    },
    title: { ko: "신형 공식 RV 불꽃 로고", en: "New official RV flame logo", ja: "新公式 RV 炎ロゴ" },
    meta: { ko: "2026.12.06 · 공식 로고", en: "2026.12.06 · official logo", ja: "2026.12.06・公式ロゴ" },
    caption: {
      ko: "2026년 12월 6일 확정한 신형 공식 로고. 올림픽 성화(Relay)와 선봉 창끝(Vanguard) 모양 안에 R·V 이니셜을 결합하고 아치형 RELAY VANGUARD 워드마크로 통일했습니다. 같은 날 대회용 글러브 디자인 v2도 확정했습니다.",
      en: "The new official logo confirmed on 6 December 2026: the R·V initials set inside an Olympic torch (Relay) and vanguard spearhead (Vanguard) shape, unified with the arched RELAY VANGUARD wordmark. The tournament glove design v2 was confirmed the same day.",
      ja: "2026年12月6日に確定した新しい公式ロゴ。オリンピックの聖火（Relay）と先鋒の穂先（Vanguard）の形の中にR・Vのイニシャルを組み合わせ、アーチ型のRELAY VANGUARDワードマークに統一しました。同じ日に大会用グローブデザインv2も確定しています。"
    },
    kind: "gear",
    span: true
  },
  {
    id: "gear-glove",
    src: images.glove,
    alt: {
      ko: "ON AIR 밴드가 달린 Relay Vanguard 복싱 글러브",
      en: "Relay Vanguard boxing gloves with the ON AIR band",
      ja: "ON AIRバンド付きのRelay Vanguardボクシンググローブ"
    },
    title: { ko: "ON AIR 글러브", en: "ON AIR glove", ja: "ON AIRグローブ" },
    meta: { ko: "3D · 인게임 적용", en: "3D · in-game", ja: "3D・ゲーム内適用" },
    caption: {
      ko: "무광 블랙과 화이트 두 가지로 만든 팀 글러브. 손목의 ON AIR 밴드와 방패 로고가 방송 화면의 표식이 된다.",
      en: "Team gloves made in matte black and white. The ON AIR band at the wrist and the shield logo mark the broadcast.",
      ja: "マットブラックとホワイトの2色で作ったチームグローブ。手首のON AIRバンドとシールドロゴが配信画面の目印になる。"
    },
    kind: "gear",
    span: true
  },
  {
    id: "gear-ingame",
    src: images.gloveIngame,
    alt: {
      ko: "VRChat 인게임에서 팀 글러브를 낀 아바타",
      en: "An avatar wearing the team gloves in VRChat",
      ja: "VRChat内でチームグローブを着用したアバター"
    },
    title: { ko: "인게임 착용샷", en: "In-game wearing shot", ja: "インゲーム着用ショット" },
    meta: { ko: "2026.05.15 · VRChat", en: "2026.05.15 · VRChat", ja: "2026.05.15 · VRChat" },
    caption: {
      ko: "2026년 5월 15일 VRChat에서 직접 착용해 찍은 컷. 흰 왼손에는 방패 로고와 ON AIR 밴드, 검은 오른손에는 RELAY VANGUARD 각인이 올라가 있습니다.",
      en: "A wearing shot taken in VRChat on 15 May 2026: the shield mark and the ON AIR band on the white left glove, the RELAY VANGUARD lettering on the black right glove.",
      ja: "2026年5月15日にVRChat内で実際に着用して撮ったカット。白い左グローブにはシールドロゴとON AIRバンド、黒い右グローブにはRELAY VANGUARDの刻印が入っています。"
    },
    kind: "gear"
  },
  {
    id: "gear-uniform",
    src: images.uniform,
    alt: {
      ko: "Relay Vanguard 팀 유니폼을 입은 아바타",
      en: "An avatar wearing the Relay Vanguard team uniform",
      ja: "Relay Vanguardのチームユニフォームを着たアバター"
    },
    title: { ko: "팀 유니폼", en: "Team uniform", ja: "チームユニフォーム" },
    meta: { ko: "2026 · 적용 테스트", en: "2026 · fitting test", ja: "2026・適用テスト" },
    caption: {
      ko: "가슴의 팀 로고와 반바지의 LIVE 라벨까지 맞춘 팀 유니폼 적용 컷.",
      en: "A uniform cut with the team logo on the chest and a LIVE label on the shorts.",
      ja: "胸のチームロゴとショーツのLIVEラベルまで合わせたユニフォームの着用カット。"
    },
    kind: "gear"
  }
];

export const gallery: GalleryItem[] = [...posters, ...fieldShots, ...motionShots, ...gearShots];

/* ---------------------------------------------------------------- 영상 · 소식 */

export type Video = {
  id: string;
  title: Tri;
  note: Tri;
  thumb: string;
  kind: "Shorts" | "영상";
  date?: string;
};

/**
 * 공식 채널(@RelayVanguard)과 팀원 채널에서 확인한 하이라이트. 썸네일은 로컬에 저장해 둔다.
 * 첫 항목이 YouTube 패널의 기본 재생 화면이 되므로 훈련 클립을 맨 앞에 둔다.
 */
export const videos: Video[] = [
  {
    id: "4ZHtmbQDv18",
    title: { ko: "짧게 치고 복귀", en: "Short punch, back to guard", ja: "打ってすぐ戻る" },
    note: {
      ko: "기본기 훈련 · 치고 바로 가드로",
      en: "Fundamentals · punch and reset",
      ja: "基本練習・打ったらすぐガードへ"
    },
    thumb: media("yt-train-recover.webp"),
    kind: "Shorts",
    date: "2026.06.02"
  },
  {
    id: "cZ6hrw6kKjA",
    title: {
      ko: "예선 3위에서 우승까지 | RBC 3rd 홍당무 원정대",
      en: "From 3rd in the qualifiers to champion | RBC 3rd Hongdangmu Expedition",
      ja: "予選3位から優勝まで｜RBC 3rd ホンダンム遠征隊"
    },
    note: {
      ko: "RBC 3rd 합본 · 예선 → 4강 → 결승",
      en: "RBC 3rd full highlight · qualifier → semifinal → final",
      ja: "RBC 3rd まとめハイライト・予選→準決勝→決勝"
    },
    thumb: media("yt-rbc3-long.webp"),
    kind: "영상",
    date: "2026.12.21"
  },
  {
    id: "Ziw6_sMxKs8",
    title: { ko: "RBC 3rd 결승전", en: "RBC 3rd final", ja: "RBC 3rd 決勝戦" },
    note: {
      ko: "결승 마지막 공방과 최종 판정",
      en: "The final exchanges and the last call",
      ja: "決勝最後の攻防と最終判定"
    },
    thumb: media("yt-rbc3-final.webp"),
    kind: "Shorts",
    date: "2026.12.21"
  },
  {
    id: "p0Jt6b8iynI",
    title: { ko: "RBC 3rd 우승 인터뷰", en: "RBC 3rd champion interview", ja: "RBC 3rd 優勝インタビュー" },
    note: {
      ko: "한국 대회에 참가한 이유",
      en: "Why we entered the Korean tournament",
      ja: "韓国の大会に出場した理由"
    },
    thumb: media("yt-rbc3-interview.webp"),
    kind: "Shorts",
    date: "2026.12.21"
  },
  {
    id: "yF_YwcE91ug",
    title: {
      ko: "RBC 3rd 4강전 공방 하이라이트",
      en: "RBC 3rd semifinal exchange highlights",
      ja: "RBC 3rd 準決勝 攻防ハイライト"
    },
    note: {
      ko: "유 기 프 vs 오그림 · 4강 공방",
      en: "Round highlights from the semifinal",
      ja: "準決勝の攻防をまとめて"
    },
    thumb: media("yt-rbc3-semi.webp"),
    kind: "Shorts",
    date: "2026.12.21"
  },
  {
    id: "z76LHXLCxws",
    title: {
      ko: "RBC 3rd 예선전 공방 하이라이트",
      en: "RBC 3rd qualifier exchange highlights",
      ja: "RBC 3rd 予選 攻防ハイライト"
    },
    note: {
      ko: "유 기 프 vs 돗챠 · 예선 공방",
      en: "Round highlights from the qualifier",
      ja: "予選の攻防をまとめて"
    },
    thumb: media("yt-rbc3-qualifier.webp"),
    kind: "Shorts",
    date: "2026.12.21"
  },
  {
    id: "i94nBGJY5sM",
    title: { ko: "안전하게 움직이는 U자 스텝", en: "Safe U-step footwork", ja: "安全に動くU字ステップ" },
    note: {
      ko: "스텝 기초 · 각을 만드는 발놀림",
      en: "Footwork basics · angle-making steps",
      ja: "ステップ基礎・角度をつくる足運び"
    },
    thumb: media("yt-step-ushape.webp"),
    kind: "Shorts",
    date: "2026.03.23"
  },
  {
    id: "CIi_WXxH3A4",
    title: { ko: "카티노르 · 이도라 스파링", en: "Katinor · LeeDora sparring", ja: "カティノール・イドラのスパーリング" },
    note: {
      ko: "카티노르 채널 · 링 위의 실전",
      en: "Katinor's channel · live on the ring",
      ja: "カティノールのチャンネル・リングでの実戦"
    },
    thumb: media("yt-katinor-sparring.webp"),
    kind: "영상",
    date: "2026.04.11"
  },
  {
    id: "pOpGdTYHBC0",
    title: { ko: "직관 중 터진 DOWN 판정", en: "A ringside DOWN decision", ja: "リングサイドで決まったDOWN判定" },
    note: {
      ko: "종료 직전까지 간 명승부",
      en: "A thriller down to the final bell",
      ja: "終了間際までもつれた名勝負"
    },
    thumb: media("yt-ringsidedown.webp"),
    kind: "Shorts",
    date: "2026.11.09"
  },
  {
    id: "3QXPWZkjcqk",
    title: { ko: "카호님과의 첫 스파링", en: "First sparring with Kaho", ja: "カホさんとの初スパーリング" },
    note: {
      ko: "정면 난타전 · DOWN 명승부",
      en: "Head-on exchange · a DOWN thriller",
      ja: "正面の打ち合い・DOWNの名勝負"
    },
    thumb: media("yt-first-sparring.webp"),
    kind: "Shorts",
    date: "2026.11.09"
  },
  {
    id: "NLSTLYkIpko",
    title: {
      ko: "슬립 연습",
      en: "Slip practice",
      ja: "スリップ練習"
    },
    note: {
      ko: "직선 공격을 흘리는 상체 움직임",
      en: "Slipping straight punches with the upper body",
      ja: "ストレートをかわす上体の動き"
    },
    thumb: media("yt-knockdown.webp"),
    kind: "Shorts",
    date: "2026.11.08"
  },
  {
    id: "zjGTy3mgLFI",
    title: { ko: "복싱 실전 원투", en: "One-two in live boxing", ja: "実戦のワンツー" },
    note: {
      ko: "잽 다음에 오는 오른손",
      en: "The right hand after the jab",
      ja: "ジャブのあとに来る右"
    },
    thumb: media("yt-one-two.webp"),
    kind: "영상"
  },
  {
    id: "4AB63pV9-PA",
    title: { ko: "Relay Vanguard 첫 연습회", en: "Relay Vanguard's first practice", ja: "Relay Vanguard 初練習会" },
    note: {
      ko: "팀이 시작된 날의 링",
      en: "The ring on the day the team began",
      ja: "チームが始まった日のリング"
    },
    thumb: media("yt-first-practice.webp"),
    kind: "영상"
  }
];

export const notices: { date: Tri; title: Tri; body: Tri; href: string }[] = [
  {
    date: { ko: "2026.12.26", en: "2026.12.26", ja: "2026.12.26" },
    title: {
      ko: "12/26 정기 연습회 후기 사진 공개",
      en: "Dec 26 practice recap photos",
      ja: "12/26 定期練習の振り返り写真を公開"
    },
    body: {
      ko: "토요일 정기 연습회를 마치고 스파링·피드백·단체 사진까지 함께한 하루를 @relay_vanguard X에 사진 4장으로 정리했습니다. 다음 정기 연습은 2027년 1월 2일 (토) 15:00 (KST)입니다.",
      en: "Saturday's regular practice — sparring, feedback and group photos — is up as four photos on @relay_vanguard X. The next regular practice is Saturday 2 January 2027, 15:00 KST.",
      ja: "土曜の定期練習会の模様を、スパーリング・フィードバック・集合写真の4枚の写真で@relay_vanguard Xにまとめました。次の定期練習は2027年1月2日（土）15:00（KST）です。"
    },
    href: "https://x.com/relay_vanguard/status/2137055809129660821"
  },
  {
    date: { ko: "2026.12.24", en: "2026.12.24", ja: "2026.12.24" },
    title: {
      ko: "정기 연습 매주 토요일 15:00 변경 · 새 포스터 공개",
      en: "Practice moves to Saturdays 15:00 · new poster",
      ja: "定期練習が毎週土曜15:00に変更・新ポスター公開"
    },
    body: {
      ko: "정기 연습이 매주 토요일 15:00 – 17:00 (KST)로 바뀌었습니다. 5대 플랫폼 동시송출(YouTube · 치지직 · SOOP · 씨미 · Twitch) 로고와 VRChat 유 기 프 (조인) 안내를 넣은 새 세로형 포스터를 포스터 아카이브 맨 앞에 올렸습니다.",
      en: "Regular practice now runs every Saturday, 15:00 – 17:00 KST. The new vertical poster — with the five simulcast platforms (YouTube, CHZZK, SOOP, CIME, Twitch) and VRChat 유 기 프 (조인) — is at the front of the poster archive.",
      ja: "定期練習が毎週土曜 15:00 – 17:00（KST）に変わりました。5プラットフォーム同時配信（YouTube・CHZZK・SOOP・CIME・Twitch）のロゴと「VRChat 유 기 프 (조인)」の案内を入れた新しい縦型ポスターを、ポスターアーカイブの先頭に追加しました。"
    },
    href: "https://x.com/relay_vanguard/status/2136047772310872543"
  },
  {
    date: { ko: "2026.12.20", en: "2026.12.20", ja: "2026.12.20" },
    title: {
      ko: "RBC 3rd: 2 vs 2 Tag Match 우승",
      en: "RBC 3rd: 2 vs 2 Tag Match champions",
      ja: "RBC 3rd: 2 vs 2 タッグマッチ優勝"
    },
    body: {
      ko: "4팀 홍당무 원정대(유 기 프 · 스티나)가 결승에서 총점 165.5 대 143.6으로 우승했습니다. 예선 3위로 올라와 4강과 결승을 모두 잡았습니다. 하이라이트 롱폼과 쇼츠 4편을 공개했습니다.",
      en: "Team 4 Hongdangmu Expedition (유 기 프 · Stina) won the final 165.5 to 143.6, coming up from third in the qualifiers to take both the semifinal and the final. The longform highlight and four shorts are out now.",
      ja: "4チーム「ホンダンム遠征隊」（유 기 프・スティナ）が決勝で合計165.5対143.6で優勝しました。予選3位から勝ち上がり、準決勝と決勝を制しました。まとめハイライトの長編とショート4本を公開しました。"
    },
    href: "https://www.youtube.com/watch?v=cZ6hrw6kKjA"
  },
  {
    date: { ko: "2026.12.06", en: "2026.12.06", ja: "2026.12.06" },
    title: {
      ko: "신형 공식 RV 불꽃 로고 · 대회용 글러브 디자인 v2 확정",
      en: "New official RV flame logo · tournament glove design v2",
      ja: "新公式RV炎ロゴ・大会用グローブデザインv2確定"
    },
    body: {
      ko: "올림픽 성화(Relay)와 선봉 창끝(Vanguard) 모양 안에 R·V 이니셜을 결합한 신형 공식 심볼 로고를 확정했습니다. 같은 날 대회용 글러브 디자인 v2도 확정했고, Gear & Artwork에 새 로고를 올렸습니다.",
      en: "We finalized the new official symbol logo, combining the Olympic torch (Relay) and vanguard spearhead (Vanguard) shapes around the R·V initials. The tournament glove design v2 was confirmed the same day, and the new logo is up in Gear & Artwork.",
      ja: "オリンピックの聖火（Relay）と先鋒の穂先（Vanguard）の形の中にR・Vのイニシャルを組み合わせた新しい公式シンボルロゴを確定しました。同じ日に大会用グローブデザインv2も確定し、新しいロゴをGear & Artworkに追加しました。"
    },
    href: links.relayX
  },
  {
    date: { ko: "2026.11.30", en: "2026.11.30", ja: "2026.11.30" },
    title: { ko: "공식 페이지 오픈", en: "Official page open", ja: "公式ページ公開" },
    body: {
      ko: "relay-vanguard.pages.dev로 팀 페이지를 열었습니다. 로스터, 훈련 방식, 하이라이트 클립, 정기 연습 일정을 한곳에서 봅니다.",
      en: "The team page is open at relay-vanguard.pages.dev, gathering the roster, how we train, highlight clips and the practice schedule.",
      ja: "relay-vanguard.pages.dev でチームページを公開しました。ロスター、練習方法、ハイライトクリップ、定期練習の予定を一か所で見られます。"
    },
    href: "https://relay-vanguard.pages.dev/"
  },
  {
    date: { ko: "2026.11.09", en: "2026.11.09", ja: "2026.11.09" },
    title: { ko: "훈련 숏츠 3편 공개", en: "Three training shorts", ja: "練習ショート3本を公開" },
    body: {
      ko: "링 중앙 카운터, 코너 몰이, 불기둥 각성 장면을 Shorts로 올렸습니다. 훈련이 클립이 되는 과정을 그대로 봅니다.",
      en: "Ring-centre counters, corner pressure and the fire-pillar awakening went up as Shorts, showing training turn into clips as it happens.",
      ja: "リング中央のカウンター、コーナー追い込み、火柱の覚醒場面をShortsに上げました。練習がクリップになる過程をそのまま見られます。"
    },
    href: links.relayYoutube
  },
  {
    date: { ko: "2026.11.07", en: "2026.11.07", ja: "2026.11.07" },
    title: { ko: "신규 팀원 모집", en: "Recruiting new members", ja: "新メンバー募集" },
    body: {
      ko: "방송·YouTube 클립 대환영. 방송 노출 동의는 필수입니다.",
      en: "Broadcast and YouTube clips very welcome. Consent to being on stream is required.",
      ja: "配信・YouTubeクリップ大歓迎。配信への映り込みの同意は必須です。"
    },
    href: "https://x.com/relay_vanguard/status/2037382268763992209"
  },
  {
    date: { ko: "2026.11.05", en: "2026.11.05", ja: "2026.11.05" },
    title: { ko: "연습회 일정 변경 (변경 전)", en: "Practice schedule change (previous schedule)", ja: "練習会スケジュール変更（変更前）" },
    body: {
      ko: "1월 초까지 정기 연습을 토요일 21:00로 집중 운영합니다. 이후 월·토 병행으로 돌아갑니다. — 변경 전 일정입니다. 12.24 공지로 매주 토요일 15:00 – 17:00 (KST)로 바뀌었습니다.",
      en: "Regular practice focuses on Saturday 21:00 until early January, then returns to Monday and Saturday. — Previous schedule; the 12.24 notice moved it to every Saturday, 15:00 – 17:00 KST.",
      ja: "1月初旬まで定期練習を土曜21:00に集中して運営します。その後は月・土の並行に戻ります。— 変更前の予定です。12.24の告知で毎週土曜 15:00 – 17:00（KST）に変わりました。"
    },
    href: links.relayX
  },
  {
    date: { ko: "상시", en: "Ongoing", ja: "常時" },
    title: { ko: "방송 친화형 오픈 스튜디오", en: "A broadcast-friendly open studio", ja: "配信フレンドリーなオープンスタジオ" },
    body: {
      ko: "그룹 전용 인스턴스는 상시 방송·녹화·클립 송출이 허용되는 공간입니다.",
      en: "The group-only instance is a space where streaming, recording and clipping are always allowed.",
      ja: "グループ専用インスタンスは、常時配信・録画・クリップ公開が許される空間です。"
    },
    href: links.group
  }
];

/** 로스터 카드로 만들지 않는 스태프 — X 공지에서 확인된 이름만 적는다. */
export type StaffMember = {
  name: string;
  role: Tri;
  links?: { label: string; href: string }[];
  discord?: string;
};

export const staffNote: StaffMember[] = [
  {
    name: "잇링",
    role: { ko: "엔지니어", en: "Engineer", ja: "エンジニア" },
    links: [{ label: "@itring11", href: "https://x.com/itring11" }],
    discord: "itling"
  }
];

export const promoChannels: {
  label: string;
  value: string;
  note: Tri;
  href: string;
  action: Tri;
}[] = [
  {
    label: "VRChat 그룹",
    value: `${site.groupCode}`,
    note: { ko: "Group+ 정기 연습 입장", en: "Enter the Group+ practice", ja: "Group+定期練習に入場" },
    href: links.group,
    action: { ko: "참가", en: "Join", ja: "参加" }
  },
  {
    label: "vrc.group",
    value: "vrc.group/RLYVG.8352",
    note: { ko: "짧은 주소로 바로 공유", en: "Share with the short link", ja: "短いアドレスですぐ共有" },
    href: links.groupShort,
    action: { ko: "열기", en: "Open", ja: "開く" }
  },
  {
    label: "X",
    value: "@relay_vanguard",
    note: { ko: "공지와 활동 기록", en: "Notices and activity", ja: "告知と活動の記録" },
    href: links.relayX,
    action: { ko: "팔로우", en: "Follow", ja: "フォロー" }
  },
  {
    label: "YouTube",
    value: "@RelayVanguard",
    note: { ko: "훈련 영상과 Shorts", en: "Training videos and Shorts", ja: "練習映像とShorts" },
    href: links.relayYoutube,
    action: { ko: "보기", en: "Watch", ja: "見る" }
  },
  {
    label: "Instagram",
    value: "@vrc_yougif",
    note: { ko: "Reels와 팀 비주얼", en: "Reels and team visuals", ja: "Reelsとチームビジュアル" },
    href: links.instagram,
    action: { ko: "보기", en: "Watch", ja: "見る" }
  },
  {
    label: "Discord",
    value: "yougif",
    note: { ko: "가입 문의와 최종 승인", en: "Membership and approval", ja: "参加の相談と最終承認" },
    href: links.discord,
    action: { ko: "문의", en: "Ask", ja: "相談" }
  }
];
