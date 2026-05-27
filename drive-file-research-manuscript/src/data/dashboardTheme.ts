export const DASHBOARD_THEME = {
  primary: '#6366f1',
  accent: '#8b5cf6',
  sidebarBg: '#0f172a',
  sidebarBorder: 'rgba(99, 102, 241, 0.2)',
  contentBg: '#f1f5f9',
  cardBg: '#ffffff',
  text: '#0f172a',
  textMuted: '#64748b',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
};

export type HistoryCardTone = 'neutral' | 'success' | 'danger' | 'warning' | 'info';

export const HISTORY_CARD_TONE: Record<
  HistoryCardTone,
  { accent: string; badgeBg: string; badgeColor: string; avatarBg: string }
> = {
  neutral: {
    accent: DASHBOARD_THEME.primary,
    badgeBg: `${DASHBOARD_THEME.primary}18`,
    badgeColor: DASHBOARD_THEME.primary,
    avatarBg: `${DASHBOARD_THEME.primary}20`,
  },
  success: {
    accent: DASHBOARD_THEME.success,
    badgeBg: `${DASHBOARD_THEME.success}18`,
    badgeColor: '#047857',
    avatarBg: `${DASHBOARD_THEME.success}20`,
  },
  danger: {
    accent: DASHBOARD_THEME.danger,
    badgeBg: `${DASHBOARD_THEME.danger}18`,
    badgeColor: '#b91c1c',
    avatarBg: `${DASHBOARD_THEME.danger}20`,
  },
  warning: {
    accent: DASHBOARD_THEME.warning,
    badgeBg: `${DASHBOARD_THEME.warning}22`,
    badgeColor: '#b45309',
    avatarBg: `${DASHBOARD_THEME.warning}22`,
  },
  info: {
    accent: '#0284c7',
    badgeBg: 'rgba(2, 132, 199, 0.12)',
    badgeColor: '#0369a1',
    avatarBg: 'rgba(2, 132, 199, 0.14)',
  },
};

export const SECTION_LABELS: Record<string, { title: string; subtitle: string }> = {
  overview: {
    title: 'Overview',
    subtitle: 'Summary of documents and approval activity',
  },
  approvals: {
    title: 'Pending approvals',
    subtitle: 'Review and respond to download requests',
  },
  approvalHistory: {
    title: 'Approval history',
    subtitle: 'Previously approved or rejected download requests',
  },
  feedbackHistory: {
    title: 'Feedback history',
    subtitle: 'Messages submitted through the site feedback form',
  },
  upload: {
    title: 'Upload manuscript',
    subtitle: 'Add a new research document to the library',
  },
  uploaded: {
    title: 'Document library',
    subtitle: 'Browse, search, and manage uploaded research manuscripts',
  },
  account: {
    title: 'Account settings',
    subtitle: 'Manage your admin email and password',
  },
};
