'use client';
// error.tsx はクライアント。ユーザー操作（再試行ボタン）を置ける。
import { Container, Alert, Button, Stack } from '@mui/material';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Alert severity="error">読み込みに失敗しました：{error.message}</Alert>
        <Button variant="outlined" onClick={() => reset()}>もう一度試す</Button>
      </Stack>
    </Container>
  );
}
