// API層とUI層で同じ型を共有しておくと、後でSupabaseに置換しやすい
export type EventItem = {
    id: string;
    title: string;
    description?: string;
    venue?: string;
    starts_on: string; // YYYY-MM-DD
  };
  