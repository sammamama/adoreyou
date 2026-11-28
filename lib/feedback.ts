// Feedback form definition — single source of truth for the rated items
// (shared by FeedbackForm and /api/feedback validation).

export const FEEDBACK_ITEMS = [
  { key: 'lyrics', label: 'Lyrics' },
  { key: 'genre', label: 'Genre' },
  { key: 'value', label: 'Value for money' },
  { key: 'overall', label: 'Overall experience' },
] as const;

export const FEEDBACK_KEYS: readonly string[] = FEEDBACK_ITEMS.map((i) => i.key);

export const FEEDBACK_TEXT_MAX = 2000;
