// app/events/page.tsx（フル版：並び替え・整形つき）
// このページはServer Component。DB無しのモックから"近い順10件"を取得して表示します。
import { Container, Typography, Stack, Button } from '@mui/material';
import { TextField, Box } from '@mui/material';
import { getNext10 } from "@/lib/mock";
import { EventItem } from "@/lib/types";
import { createEvent } from './actions';

async function getEvents(): Promise<EventItem[]> {
  // Node(サーバー)側の fetch は **絶対URLが必要**。相対パス '/api/events' だと
  // "Failed to parse URL from /api/events" になるため、ベースURLを明示する。
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/events`, {
    next: { revalidate: 60 }, // ← 60秒で再検証（ISR）
  });
  if (!res.ok) throw new Error('Failed to fetch events');
  const { events } = await res.json();
  return events as EventItem[];
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">直近のイベント（10件）</h1>

      {/* 空配列のときの分岐。ユーザーに状態を伝えるのがUX的に大切 */}
      {events.length === 0 ? (
        <p className="text-sm opacity-70">直近のイベントは見つかりませんでした。</p>
      ) : (
        <ul className="space-y-4">
          {events.map((e) => (
            <li key={e.id} className="border rounded-xl p-4 hover:shadow-sm transition">
              {/* 日付表示は一旦簡易関数。後でIntlに置き換えるとロケールに強い */}
              <div className="text-sm opacity-70">{formatDate(e.starts_on)}</div>
              <h2 className="text-lg font-semibold">{e.title}</h2>
              <div className="text-sm">{e.venue ?? "-"}</div>
              <a href={`/events/${e.id}`} className="inline-block mt-2 text-sm underline">
                詳細を見る
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
    <Box component="section" sx={{ mt: 4 }}>
    <Typography variant="h6" gutterBottom>イベントを追加（デモ）</Typography>
    {/* Server Action を直接 form に紐づける */}
    <form action={createEvent}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField name="title" label="タイトル" required fullWidth />
        <TextField name="venue" label="会場" fullWidth />
        <TextField name="starts_on" label="開催日(YYYY-MM-DD)" required fullWidth />
        <Button type="submit" variant="contained">追加</Button>
      </Stack>
    </form>
  </Box>
</Container>
  );
}

// 簡易フォーマッタ。演習ではまず素朴に実装し、次回Intlへ差し替えます。
function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}
