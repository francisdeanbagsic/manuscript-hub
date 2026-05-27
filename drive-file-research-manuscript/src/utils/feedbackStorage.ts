export const FEEDBACK_STORAGE_KEY = 'feedbackHistory';

export interface FeedbackItem {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface FeedbackThreadMessage {
  role: 'user' | 'admin';
  body: string;
  createdAt: string;
}

interface StoredFeedbackThread {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  messages: FeedbackThreadMessage[];
}

function createId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isThread(value: unknown): value is StoredFeedbackThread {
  return (
    typeof value === 'object' &&
    value !== null &&
    'messages' in value &&
    Array.isArray((value as StoredFeedbackThread).messages)
  );
}

function threadToItem(thread: StoredFeedbackThread): FeedbackItem {
  const firstUser = thread.messages.find((m) => m.role === 'user');
  return {
    id: thread.id,
    name: thread.name,
    email: thread.email,
    message: firstUser?.body ?? thread.messages[0]?.body ?? '',
    createdAt: thread.createdAt,
  };
}

function normalizeItem(raw: unknown): FeedbackItem | null {
  if (typeof raw !== 'object' || raw === null) return null;

  if (isThread(raw)) {
    return threadToItem(raw);
  }

  const item = raw as Partial<FeedbackItem>;
  if (!item.name || !item.email || !item.message) return null;

  return {
    id: item.id || createId(),
    name: item.name,
    email: item.email,
    message: item.message,
    createdAt: item.createdAt || new Date().toISOString(),
  };
}

export function loadFeedbackHistory(): FeedbackItem[] {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    const items = parsed
      .map(normalizeItem)
      .filter((item): item is FeedbackItem => item !== null);

    saveFeedbackHistory(items);
    return items;
  } catch (err) {
    console.error('Failed to load feedback history:', err);
    return [];
  }
}

export function saveFeedbackHistory(items: FeedbackItem[]): void {
  localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items));
}

export function addFeedback(input: {
  name: string;
  email: string;
  message: string;
}): FeedbackItem {
  const item: FeedbackItem = {
    id: createId(),
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  const items = loadFeedbackHistory();
  saveFeedbackHistory([...items, item]);
  return item;
}

export function clearAllFeedbackHistory(): void {
  localStorage.removeItem(FEEDBACK_STORAGE_KEY);
}
