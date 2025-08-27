// app/events/loading.tsx
// ルートが読み込み中の間に表示。MUIのSkeletonで“読み込み中”を伝える。
import { Container, Stack, Skeleton } from '@mui/material';

export default function Loading() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Skeleton variant="text" width={240} height={40} />
      <Stack spacing={2} sx={{ mt: 2 }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} variant="rounded" height={96} />
        ))}
      </Stack>
    </Container>
  );
}
