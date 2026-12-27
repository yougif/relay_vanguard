/**
 * Relay Vanguard 동적 상태.
 *
 * 정적 빌드는 빌드 시각 기준 일정을 미리 계산해 두고, 이 엔드포인트는
 * Cloudflare Pages Functions 런타임에서 현재 시각 기준 일정을 다시 돌려준다.
 * (GitHub Pages 정적 배포처럼 함수가 없는 환경에서는 페이지가 빌드 값으로 조용히 대체한다.)
 */

type Session = {
  startIso: string;
  endIso: string;
  dateKey: string;
  label: string;
  weekday: string;
};

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const SESSION_HOURS = 15;
const SESSION_MINUTES = 120;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 2026-12-20 공지: 정기 연습은 매주 토요일 15:00 (KST) 2시간
function isPracticeDay(weekday: number): boolean {
  return weekday === 6;
}

function toSession(startMs: number, now: Date): Session {
  const kstStart = new Date(startMs + KST_OFFSET_MS);
  const kstEnd = new Date(startMs + SESSION_MINUTES * 60 * 1000 + KST_OFFSET_MS);
  const year = kstStart.getUTCFullYear();
  const month = String(kstStart.getUTCMonth() + 1).padStart(2, "0");
  const day = String(kstStart.getUTCDate()).padStart(2, "0");
  // 기준 연도와 다른 해의 회차는 연도를 붙인다(예: 2027년 1월 2일 (토)).
  const refYear = new Date(now.getTime() + KST_OFFSET_MS).getUTCFullYear();
  const dateLabel = `${kstStart.getUTCMonth() + 1}월 ${kstStart.getUTCDate()}일 (${WEEKDAYS[kstStart.getUTCDay()]})`;
  return {
    startIso: new Date(startMs).toISOString(),
    endIso: new Date(startMs + SESSION_MINUTES * 60 * 1000).toISOString(),
    dateKey: `${year}-${month}-${day}`,
    label: year !== refYear ? `${year}년 ${dateLabel}` : dateLabel,
    weekday: WEEKDAYS[kstStart.getUTCDay()]
  };
}

function upcomingSessions(now: Date, count = 3): Session[] {
  const sessions: Session[] = [];
  const dayStart = new Date(now.getTime() + KST_OFFSET_MS);
  dayStart.setUTCHours(0, 0, 0, 0);

  for (let i = 0; i < 28 && sessions.length < count; i += 1) {
    const cursor = dayStart.getTime() + i * 24 * 60 * 60 * 1000;
    const weekday = new Date(cursor).getUTCDay();
    if (!isPracticeDay(weekday)) continue;
    // KST 15:00 == UTC 06:00 (같은 날짜)
    const startMs = cursor + (SESSION_HOURS - 9) * 60 * 60 * 1000;
    if (startMs + SESSION_MINUTES * 60 * 1000 <= now.getTime()) continue;
    sessions.push(toSession(startMs, now));
  }

  return sessions;
}

export const onRequestGet: PagesFunction = async () => {
  const now = new Date();
  const sessions = upcomingSessions(now, 3);

  return Response.json(
    {
      ok: true,
      team: "Relay Vanguard",
      groupCode: "RLYVG.8352",
      timezone: "Asia/Seoul",
      schedule: {
        weekdays: ["토"],
        time: "15:00",
        durationMinutes: SESSION_MINUTES,
        instance: "VRChat Group+"
      },
      nextSession: sessions[0] ?? null,
      sessions,
      languages: ["ko", "en", "ja"],
      generatedAt: now.toISOString()
    },
    {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=60",
        "access-control-allow-origin": "*"
      }
    }
  );
};
