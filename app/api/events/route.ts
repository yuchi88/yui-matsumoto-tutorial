// app/api/events/route.ts
// ▼ 注意：このファイルは Server 側で動きます。DBの代わりにメモリ配列を使う簡易実装。
import { NextResponse } from 'next/server';
import type { EventItem } from '@/lib/types';
import { mockEvents } from '@/lib/mock';

// 実際のDBの代わりに、モジュールスコープにコピーを置く（デモ用）
const eventsDb: EventItem[] = [...mockEvents]; // constでもOK: 参照の再代入は禁止だが、配列の中身（push等）は変更できる

// GET /api/events?limit=10&from=today
export async function GET() {
  // 近い順で最大10件（今日以降）
  const today = new Date(new Date().toDateString());
  const data = eventsDb
    .filter((e) => new Date(e.starts_on) >= today)
    .sort((a, b) => +new Date(a.starts_on) - +new Date(b.starts_on))
    .slice(0, 10);
  return NextResponse.json({ events: data });
}

// POST /api/events  { title, venue, starts_on }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !body.title || !body.starts_on) {
    return NextResponse.json({ error: 'title と starts_on は必須です' }, { status: 400 });
  }
  const newEvent: EventItem = {
    id: `e${Date.now()}`,
    title: String(body.title),
    venue: body.venue ? String(body.venue) : undefined,
    starts_on: String(body.starts_on),
  };
  eventsDb.push(newEvent);
  return NextResponse.json({ ok: true, event: newEvent }, { status: 201 });
}
