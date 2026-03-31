import Parse from '../parseConfig';

export async function getOrCreateStats(user) {
  const Stats = Parse.Object.extend('Stats');
  const query = new Parse.Query(Stats);
  query.equalTo('user', user);
  let stats = await query.first();
  if (!stats) {
    stats = new Stats();
    stats.set('user', user);
    stats.set('totalPomodoros', 0);
    stats.set('completedTasks', 0);
  }
  return stats;
}

export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

export function formatDate(date) {
  if (!date) return '';
  return date.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
}
