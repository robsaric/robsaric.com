// Keep these published addresses working for readers, RSS subscriptions and share cards.
export const migratedEssays = new Map([
  ['2026-10-18-building-with-ai-and-life-beyond-the-feed', 'i-want-my-analog-life-back'],
  ['2026-10-18-small-teams-deserve-their-time-back', 'help-me-know-what-to-ask-next'],
  ['2026-10-19-are-dashboards-dead', 'what-should-a-dashboard-do'],
]);

/** @param {string} id */
export function essaySlug(id) {
  return migratedEssays.get(id) ?? id.replace(/^\d{4}-\d{2}-\d{2}-/u, '');
}
