// app/events/actions.ts
// Server Action：フォームから呼び出され、APIにPOST → /events を再検証
import { revalidatePath } from 'next/cache';

export async function createEvent(formData: FormData) {
  'use server'; // ← Server Action の合図
  const title = String(formData.get('title') ?? '');
  const venue = String(formData.get('venue') ?? '');
  const starts_on = String(formData.get('starts_on') ?? '');
  if (!title || !starts_on) return; // 超簡易バリデーション

  await fetch(`${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/api/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, venue, starts_on }),
  });

  revalidatePath('/events');
}
