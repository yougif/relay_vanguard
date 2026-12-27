/**
 * 화면 문구(내비게이션·버튼·라벨)를 언어별로 보관한다.
 * 콘텐츠 문장은 `relay-vanguard.ts`, 화면 틀에 붙는 문구는 이 파일에서 가져온다.
 */

import type { Locale } from "./relay-vanguard";

export type UI = {
  /** <title> 과 메타 설명 */
  metaTitle: string;
  metaDescription: string;
  /** 언어 전환 */
  languageLabel: string;
  languageAria: string;
  /** 내비게이션 */
  brandHome: string;
  navAria: string;
  navSectionsAria: string;
  mobileMenuAria: string;
  menuOpen: string;
  menuClose: string;
  navLabels: [string, string][];
  groupCta: string;
  groupJoinCta: string;
  /** 히어로 */
  heroKickerLang: string;
  heroLead: string;
  heroSecondaryCta: string;
  nextPractice: string;
  heroBarPractice: string;
  heroBarCode: string;
  heroBarStudio: string;
  heroBarStudioNote: string;
  /** 최신 소식 */
  newsTitle: string;
  newsLead: string;
  xFollow: string;
  xLatest: string;
  xNote: string;
  nextSessionEyebrow: string;
  practiceBadge: string;
  liveBadge: string;
  nextNote: string;
  groupOpen: string;
  followingPrefix: string;
  youtubeTitle: string;
  ytFallback: string;
  ytFallbackLink: string;
  ytChipsAria: string;
  highlightsLabel: string;
  highlightsSub: string;
  highlightsNote: string;
  highlightsNoteLink: string;
  videoKindLabel: string;
  /** 팀 */
  teamTitle: string;
  teamLead: string;
  nameMeaningLabel: string;
  nameMeaningLead: string;
  nameVanguardTerm: string;
  nameVanguardBody: string;
  nameRelayTerm: string;
  nameRelayBody: string;
  roleChipsAria: string;
  staffLabel: string;
  /** VRC Boxing */
  worldTitle: string;
  worldLead: string;
  officialLine: string;
  factOfficial: string;
  factOfficialValue: string;
  factSchedule: string;
  factScheduleValue: string;
  factDuration: string;
  factDurationValue: string;
  characterAlt: string;
  languageGuideTitle: string;
  languageTabsAria: string;
  /** 훈련 */
  trainingTitle: string;
  trainingLead: string;
  /** 갤러리 */
  galleryTitle: string;
  galleryLead: string;
  posterLabel: string;
  posterNote: string;
  floorLabel: string;
  floorNote: string;
  clipLabel: string;
  clipNote: string;
  gearLabel: string;
  gearNote: string;
  tileAriaSuffix: string;
  /** 참가 */
  joinTitle: string;
  joinLead: string;
  joinEyebrow: string;
  joinHeadline: string;
  shareButton: string;
  codeAria: string;
  copyButton: string;
  rulesTitle: string;
  contactTitle: string;
  contactLine: string;
  footerLinksAria: string;
  footerNote: string;
  /** 영상 모달 · 라이트박스 */
  videoClose: string;
  videoNote: string;
  videoNoteLink: string;
  videoNoteAfter: string;
  lbClose: string;
  lbPrev: string;
  lbNext: string;
  /** 토스트 · 상태 문구 */
  copiedCode: (code: string) => string;
  copyBlocked: (code: string) => string;
  pageCopied: string;
  pageCopyFailed: string;
  shareTitle: string;
  statusLoading: string;
  statusLive: string;
  statusOver: string;
  inHoursMinutes: (hours: number, minutes: number) => string;
  inMinutes: (minutes: number) => string;
  /** 날짜 표기용 */
  weekdays: string[];
  months: string[];
};

const ko: UI = {
  metaTitle: "Relay Vanguard | VRC Boxing 방송팀",
  metaDescription:
    "Relay Vanguard — VRC Boxing 방송팀. 정기 연습 일정, 로스터, 훈련 클립과 포스터 아카이브를 한곳에서 봅니다.",
  languageLabel: "언어",
  languageAria: "페이지 언어 선택",
  brandHome: "Relay Vanguard 처음으로",
  navAria: "Relay Vanguard 페이지 섹션",
  navSectionsAria: "Relay Vanguard 페이지 섹션",
  mobileMenuAria: "모바일 메뉴",
  menuOpen: "메뉴 열기",
  menuClose: "메뉴 닫기",
  navLabels: [
    ["01", "소식"],
    ["02", "팀"],
    ["03", "VRC Boxing"],
    ["04", "훈련"],
    ["05", "갤러리"],
    ["06", "참가"]
  ],
  groupCta: "VRChat 그룹",
  groupJoinCta: "VRChat 그룹 참가",
  heroKickerLang: "KOR",
  heroLead:
    "VRChat 복싱을 방송 가능한 오픈 스튜디오처럼 운영하는 한국어 팀. 링 위의 훈련이 그대로 클립이 되고, 그 클립이 다시 다음 연습의 기준이 됩니다. 이름에는 먼저 나서 도전하는 마음과, 그 경험을 다음으로 넘기는 마음을 함께 담았습니다.",
  heroSecondaryCta: "정기 연습·공지 보기",
  nextPractice: "다음 연습",
  heroBarPractice: "Regular Practice",
  heroBarCode: "Group Code",
  heroBarStudio: "Studio",
  heroBarStudioNote: "녹화 · 클립 편집 환영",
  newsTitle: "최신 소식과 다음 연습",
  newsLead:
    "공지는 X에서, 훈련 장면은 YouTube에서 이어집니다. 페이지를 벗어나지 않고 타임라인과 플레이어를 그대로 불러옵니다.",
  xFollow: "팔로우",
  xLatest: "최신 포스트",
  xNote:
    "최신 글은 X에서 바로 확인할 수 있습니다. 아래 타임라인은 불러오는 데 성공한 경우에만 표시됩니다.",
  nextSessionEyebrow: "Next Session",
  practiceBadge: "정기 연습",
  liveBadge: "LIVE",
  nextNote:
    "매주 토요일 15:00 – 17:00 (KST) 정기 연습입니다. Group+ 인스턴스에서 2시간 동안 진행됩니다. 처음이면 방송 동의와 훈련 수칙만 확인하고 그대로 들어오세요.",
  groupOpen: "그룹 열기",
  followingPrefix: "다음 회차",
  youtubeTitle: "훈련 하이라이트",
  ytFallback: "플레이어를 불러오지 못했습니다.",
  ytFallbackLink: "YouTube에서 보기 ↗",
  ytChipsAria: "다른 영상 선택",
  highlightsLabel: "Highlights",
  highlightsSub: "훈련 클립과 스파링 숏츠로 보는 링 위의 순간",
  highlightsNote:
    "카드를 누르면 이 자리에서 바로 재생됩니다. 플레이어가 막히는 환경에서는",
  highlightsNoteLink: "YouTube 채널에서 보기 ↗",
  videoKindLabel: "영상",
  teamTitle: "링과 방송을 함께 만드는 11명",
  teamLead:
    "팀장과 운영·코치진, 그리고 꾸준히 연습에 나오는 팀원. 실력보다 참여와 스포츠맨십을 기준으로 모였습니다.",
  nameMeaningLabel: "이름의 뜻",
  nameMeaningLead:
    "불가능하거나 어려운 것에 도전하고, 실패하더라도 그 노력을 다음 세대로 이어 전파하는 선봉대.",
  nameVanguardTerm: "선봉대",
  nameVanguardBody:
    "불가능하거나 어려운 것에도 두려워하지 않고, 새로운 시도의 선봉에 서서 도전합니다.",
  nameRelayTerm: "릴레이",
  nameRelayBody:
    "챔피언이 되지 못하고 실패하더라도, 우리가 쌓은 노력과 경험을 후대에 이어서 전파합니다.",
  roleChipsAria: "역할",
  staffLabel: "Staff",
  worldTitle: "우리가 하는 운동",
  worldLead:
    "VRC Boxing은 VRChat 안에서 몸을 움직여 복싱을 하는 활동입니다. Relay Vanguard는 이 활동을 한국어 훈련, 방송 화면, 숏폼 편집에 맞게 풀어냅니다.",
  officialLine: "2026.05.11 VRC BOXING 공식팀 승격",
  factOfficial: "공식팀",
  factOfficialValue: "2026.05.11 VRC BOXING",
  factSchedule: "토 15:00",
  factScheduleValue: "매주 토요일 정기 연습",
  factDuration: "2H",
  factDurationValue: "회당 연습 시간",
  characterAlt: "Relay Vanguard 캐릭터 비주얼",
  languageGuideTitle: "세 언어로 같은 안내",
  languageTabsAria: "안내 언어 선택",
  trainingTitle: "한 번의 연습이 남기는 것",
  trainingLead:
    "공지로 시작해 기록으로 끝납니다. 링 위에서 배운 것이 다음 연습과 다음 클립의 기준이 되도록 다섯 단계를 반복합니다.",
  galleryTitle: "포스터와 링 위의 기록",
  galleryLead:
    "10월에서 12월로 이어진 포스터 변천, 6월·10월·12월 연습회 단체 사진, 그리고 팀 글러브·유니폼·새 공식 로고까지. 이미지를 누르면 크게 열립니다.",
  posterLabel: "Poster Archive",
  posterNote: "모집 문구와 비주얼이 바뀐 순서대로",
  floorLabel: "Training Floor",
  floorNote: "연습회 단체 사진과 링 위의 장면",
  clipLabel: "Clip & Motion",
  clipNote: "카티노르님이 Discord에 올린 움짤",
  gearLabel: "Gear & Artwork",
  gearNote: "글러브, 인게임 착용샷, 유니폼, 공식 로고",
  tileAriaSuffix: "크게 보기",
  joinTitle: "링 위에서 기다립니다",
  joinLead:
    "처음이어도 괜찮습니다. 방송에 나올 수 있다는 점만 받아들이면, 그룹 코드 하나로 바로 들어올 수 있습니다.",
  joinEyebrow: "Open Studio",
  joinHeadline: "매주 토요일 15:00, Group+ 인스턴스에서 만납니다.",
  shareButton: "이 페이지 공유",
  codeAria: "그룹 코드",
  copyButton: "복사",
  rulesTitle: "참가 전에 확인할 것",
  contactTitle: "문의",
  contactLine: "가입 문의와 최종 승인은 Discord yougif 또는 REBINOA(@rebinoa)로 모읍니다.",
  footerLinksAria: "Relay Vanguard 링크",
  footerNote: "© 2026 Relay Vanguard · VRC BOXING",
  videoClose: "닫기 ✕",
  videoNote: "재생이 되지 않으면",
  videoNoteLink: "YouTube 채널",
  videoNoteAfter: "에서 확인하세요.",
  lbClose: "갤러리 닫기 (ESC)",
  lbPrev: "이전 이미지",
  lbNext: "다음 이미지",
  copiedCode: (code) => `그룹 코드 ${code} 복사됨`,
  copyBlocked: (code) => `복사가 막혔습니다. 코드: ${code}`,
  pageCopied: "페이지 주소를 복사했습니다",
  pageCopyFailed: "주소를 복사하지 못했습니다",
  shareTitle: "Relay Vanguard · VRC Boxing 방송팀",
  statusLoading: "일정 확인 중",
  statusLive: "진행 중",
  statusOver: "종료",
  inHoursMinutes: (h, m) => `${h}시간 ${m}분 뒤`,
  inMinutes: (m) => `${m}분 뒤`,
  weekdays: ["일", "월", "화", "수", "목", "금", "토"],
  months: [
    "1월",
    "2월",
    "3월",
    "4월",
    "5월",
    "6월",
    "7월",
    "8월",
    "9월",
    "10월",
    "11월",
    "12월"
  ]
};

const en: UI = {
  metaTitle: "Relay Vanguard | VRC Boxing broadcast team",
  metaDescription:
    "Relay Vanguard — a VRC Boxing broadcast team. Practice schedule, roster, training clips and poster archive in one place.",
  languageLabel: "Language",
  languageAria: "Choose page language",
  brandHome: "Relay Vanguard — back to top",
  navAria: "Relay Vanguard page sections",
  navSectionsAria: "Relay Vanguard page sections",
  mobileMenuAria: "Mobile menu",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  navLabels: [
    ["01", "News"],
    ["02", "Team"],
    ["03", "VRC Boxing"],
    ["04", "Training"],
    ["05", "Gallery"],
    ["06", "Join"]
  ],
  groupCta: "VRChat group",
  groupJoinCta: "Join the VRChat group",
  heroKickerLang: "ENG",
  heroLead:
    "A Korean team running VRChat boxing like a broadcast-ready open studio. Training on the ring becomes a clip, and the clip becomes the standard for the next practice. The name carries both the will to step up first and the will to pass what we learn on.",
  heroSecondaryCta: "See practice and notices",
  nextPractice: "Next practice",
  heroBarPractice: "Regular Practice",
  heroBarCode: "Group Code",
  heroBarStudio: "Studio",
  heroBarStudioNote: "Recording and clips welcome",
  newsTitle: "Latest news and the next practice",
  newsLead:
    "Notices live on X, training footage on YouTube. The timeline and player load right here without leaving the page.",
  xFollow: "Follow",
  xLatest: "Latest posts",
  xNote:
    "The newest posts are on X. The timeline below appears only when it loads successfully.",
  nextSessionEyebrow: "Next Session",
  practiceBadge: "Regular practice",
  liveBadge: "LIVE",
  nextNote:
    "Regular practice runs every Saturday, 15:00 – 17:00 KST, in a Group+ instance for two hours. If it is your first time, just check the broadcast consent and training rules and walk in.",
  groupOpen: "Open group",
  followingPrefix: "Then",
  youtubeTitle: "Training highlights",
  ytFallback: "The player could not be loaded.",
  ytFallbackLink: "Watch on YouTube ↗",
  ytChipsAria: "Choose another video",
  highlightsLabel: "Highlights",
  highlightsSub: "Training clips and sparring shorts, moment by moment",
  highlightsNote:
    "Tap a card and it plays right here. Where players are blocked, watch on the",
  highlightsNoteLink: "YouTube channel ↗",
  videoKindLabel: "Video",
  teamTitle: "Eleven people who make the ring and the broadcast",
  teamLead:
    "A team lead, the operations and coaching staff, and members who keep showing up to practice. Chosen for showing up and sportsmanship before skill.",
  nameMeaningLabel: "What the name means",
  nameMeaningLead:
    "A vanguard that takes on what seems impossible or hard, and a relay that passes that effort on to the next generation even when we fall short.",
  nameVanguardTerm: "",
  nameVanguardBody:
    "Standing at the front of a new attempt, unafraid of what is impossible or hard.",
  nameRelayTerm: "",
  nameRelayBody:
    "Whether or not we become champions, the effort and experience we build are passed on to those who come after.",
  roleChipsAria: "Roles",
  staffLabel: "Staff",
  worldTitle: "The sport we do",
  worldLead:
    "VRC Boxing is boxing with your body inside VRChat. Relay Vanguard translates it into Korean-language coaching, broadcast framing and short-form editing.",
  officialLine: "Promoted to an official VRC BOXING team on 2026.05.11",
  factOfficial: "Official team",
  factOfficialValue: "2026.05.11 VRC BOXING",
  factSchedule: "Sat 15:00",
  factScheduleValue: "Every Saturday",
  factDuration: "2H",
  factDurationValue: "Per practice",
  characterAlt: "Relay Vanguard character visual",
  languageGuideTitle: "The same guide in three languages",
  languageTabsAria: "Choose a guide language",
  trainingTitle: "What one practice leaves behind",
  trainingLead:
    "It starts with a notice and ends with a record. Five steps repeat so what you learn on the ring becomes the standard for the next practice and the next clip.",
  galleryTitle: "Posters and the record on the ring",
  galleryLead:
    "Posters from October into December, group photos from the June, October and December practices, and the team gloves, uniform and new official logo. Tap an image to open it.",
  posterLabel: "Poster Archive",
  posterNote: "In the order the copy and visuals changed",
  floorLabel: "Training Floor",
  floorNote: "Practice group photos and moments on the ring",
  clipLabel: "Clip & Motion",
  clipNote: "Loops Katinor posted on Discord",
  gearLabel: "Gear & Artwork",
  gearNote: "Gloves, in-game wearing shots, uniform, official logo",
  tileAriaSuffix: "open larger",
  joinTitle: "We are waiting on the ring",
  joinLead:
    "It is fine to be new. Accept that you may appear on stream and one group code gets you in.",
  joinEyebrow: "Open Studio",
  joinHeadline: "Every Saturday at 15:00, in a Group+ instance.",
  shareButton: "Share this page",
  codeAria: "Group code",
  copyButton: "Copy",
  rulesTitle: "Check before you join",
  contactTitle: "Contact",
  contactLine: "Membership questions and final approval go through Discord yougif or REBINOA (@rebinoa).",
  footerLinksAria: "Relay Vanguard links",
  footerNote: "© 2026 Relay Vanguard · VRC BOXING",
  videoClose: "Close ✕",
  videoNote: "If it will not play, check the",
  videoNoteLink: "YouTube channel",
  videoNoteAfter: ".",
  lbClose: "Close gallery (ESC)",
  lbPrev: "Previous image",
  lbNext: "Next image",
  copiedCode: (code) => `Group code ${code} copied`,
  copyBlocked: (code) => `Copy was blocked. Code: ${code}`,
  pageCopied: "Page address copied",
  pageCopyFailed: "Could not copy the address",
  shareTitle: "Relay Vanguard · VRC Boxing broadcast team",
  statusLoading: "Checking the schedule",
  statusLive: "Live now",
  statusOver: "Ended",
  inHoursMinutes: (h, m) => `in ${h}h ${m}m`,
  inMinutes: (m) => `in ${m}m`,
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};

const ja: UI = {
  metaTitle: "Relay Vanguard | VRCボクシング配信チーム",
  metaDescription:
    "Relay Vanguard — VRCボクシングの配信チーム。定期練習の予定、ロスター、練習クリップ、ポスターアーカイブを一か所で。",
  languageLabel: "言語",
  languageAria: "ページの言語を選ぶ",
  brandHome: "Relay Vanguard 先頭へ",
  navAria: "Relay Vanguard ページのセクション",
  navSectionsAria: "Relay Vanguard ページのセクション",
  mobileMenuAria: "モバイルメニュー",
  menuOpen: "メニューを開く",
  menuClose: "メニューを閉じる",
  navLabels: [
    ["01", "ニュース"],
    ["02", "チーム"],
    ["03", "VRC Boxing"],
    ["04", "練習"],
    ["05", "ギャラリー"],
    ["06", "参加"]
  ],
  groupCta: "VRChatグループ",
  groupJoinCta: "VRChatグループに参加",
  heroKickerLang: "JPN",
  heroLead:
    "VRChatボクシングを配信可能なオープンスタジオのように運営する韓国語チーム。リングでの練習がそのままクリップになり、そのクリップが次の練習の基準になります。名前には、先頭に立って挑む思いと、その経験を次へ渡す思いを込めています。",
  heroSecondaryCta: "定期練習・告知を見る",
  nextPractice: "次の練習",
  heroBarPractice: "Regular Practice",
  heroBarCode: "Group Code",
  heroBarStudio: "Studio",
  heroBarStudioNote: "録画・クリップ編集歓迎",
  newsTitle: "最新のお知らせと次の練習",
  newsLead:
    "告知はX、練習の映像はYouTube。ページを離れずにタイムラインとプレーヤーを読み込みます。",
  xFollow: "フォロー",
  xLatest: "最新の投稿",
  xNote: "最新の投稿はXですぐ確認できます。下のタイムラインは読み込みに成功した場合だけ表示されます。",
  nextSessionEyebrow: "Next Session",
  practiceBadge: "定期練習",
  liveBadge: "LIVE",
  nextNote:
    "定期練習は毎週土曜 15:00 – 17:00（KST）、Group+インスタンスで2時間行います。初めてなら配信の同意と練習ルールだけ確認してそのまま入ってください。",
  groupOpen: "グループを開く",
  followingPrefix: "次の回",
  youtubeTitle: "練習ハイライト",
  ytFallback: "プレーヤーを読み込めませんでした。",
  ytFallbackLink: "YouTubeで見る ↗",
  ytChipsAria: "別の動画を選ぶ",
  highlightsLabel: "Highlights",
  highlightsSub: "練習クリップとスパーリングショートで見るリングの瞬間",
  highlightsNote: "カードを押すとその場で再生されます。プレーヤーが遮断される環境では",
  highlightsNoteLink: "YouTubeチャンネルで見る ↗",
  videoKindLabel: "動画",
  teamTitle: "リングと配信を一緒につくる11人",
  teamLead:
    "チームリードと運営・コーチ陣、そしてこつこつ練習に来るメンバー。実力より参加とスポーツマンシップを基準に集まりました。",
  nameMeaningLabel: "名前の意味",
  nameMeaningLead:
    "不可能や困難にも挑み、失敗してもその努力を次代へ受け継ぎ伝える先鋒隊。",
  nameVanguardTerm: "先鋒隊",
  nameVanguardBody: "不可能や困難なことにも恐れず、新しい試みの先頭に立って挑戦します。",
  nameRelayTerm: "リレー",
  nameRelayBody:
    "チャンピオンになれず失敗しても、積み重ねた努力と経験を次代へ受け継ぎ伝えていきます。",
  roleChipsAria: "役割",
  staffLabel: "Staff",
  worldTitle: "私たちがやっているスポーツ",
  worldLead:
    "VRC BoxingはVRChatの中で体を動かしてボクシングをする活動です。Relay Vanguardはそれを韓国語の指導、配信画面、ショート動画の編集に合わせて届けます。",
  officialLine: "2026.05.11 VRC BOXING 公式チームに昇格",
  factOfficial: "公式チーム",
  factOfficialValue: "2026.05.11 VRC BOXING",
  factSchedule: "土 15:00",
  factScheduleValue: "毎週土曜に定期練習",
  factDuration: "2H",
  factDurationValue: "1回の練習時間",
  characterAlt: "Relay Vanguard キャラクタービジュアル",
  languageGuideTitle: "3言語で同じ案内",
  languageTabsAria: "案内の言語を選ぶ",
  trainingTitle: "1回の練習が残すもの",
  trainingLead:
    "告知から始まり記録で終わります。リングで学んだことが次の練習と次のクリップの基準になるよう、5つの段階を繰り返します。",
  galleryTitle: "ポスターとリングの記録",
  galleryLead:
    "10月から12月へ続くポスターの変遷、6月・10月・12月の練習会の集合写真、チームグローブ・ユニフォーム・新しい公式ロゴまで。画像を押すと大きく開きます。",
  posterLabel: "Poster Archive",
  posterNote: "募集の文言とビジュアルが変わった順に",
  floorLabel: "Training Floor",
  floorNote: "練習会の集合写真とリングの場面",
  clipLabel: "Clip & Motion",
  clipNote: "カティノールがDiscordに投稿したGIF",
  gearLabel: "Gear & Artwork",
  gearNote: "グローブ、インゲーム着用ショット、ユニフォーム、公式ロゴ",
  tileAriaSuffix: "大きく見る",
  joinTitle: "リングで待っています",
  joinLead:
    "初めてでも大丈夫です。配信に映る可能性を受け入れれば、グループコードひとつですぐ入れます。",
  joinEyebrow: "Open Studio",
  joinHeadline: "毎週土曜15:00、Group+インスタンスで集まります。",
  shareButton: "このページを共有",
  codeAria: "グループコード",
  copyButton: "コピー",
  rulesTitle: "参加前に確認すること",
  contactTitle: "お問い合わせ",
  contactLine: "参加の相談と最終承認はDiscord yougifまたはREBINOA(@rebinoa)で受け付けます。",
  footerLinksAria: "Relay Vanguard リンク",
  footerNote: "© 2026 Relay Vanguard · VRC BOXING",
  videoClose: "閉じる ✕",
  videoNote: "再生できない場合は",
  videoNoteLink: "YouTubeチャンネル",
  videoNoteAfter: "で確認してください。",
  lbClose: "ギャラリーを閉じる (ESC)",
  lbPrev: "前の画像",
  lbNext: "次の画像",
  copiedCode: (code) => `グループコード ${code} をコピーしました`,
  copyBlocked: (code) => `コピーできませんでした。コード: ${code}`,
  pageCopied: "ページのアドレスをコピーしました",
  pageCopyFailed: "アドレスをコピーできませんでした",
  shareTitle: "Relay Vanguard · VRCボクシング配信チーム",
  statusLoading: "予定を確認中",
  statusLive: "開催中",
  statusOver: "終了",
  inHoursMinutes: (h, m) => `${h}時間${m}分後`,
  inMinutes: (m) => `${m}分後`,
  weekdays: ["日", "月", "火", "水", "木", "金", "土"],
  months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
};

export const ui: Record<Locale, UI> = { ko, en, ja };
