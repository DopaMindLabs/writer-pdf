const DAY = 86_400_000;

const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0);

export const formatLastSync = (time?: number, now = Date.now()) => {
  if (!time) return 'Not yet';
  const date = new Date(time);
  const clock = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const days = Math.round((startOfDay(now) - startOfDay(time)) / DAY);
  if (days === 0) return `Today, ${clock}`;
  if (days === 1) return `Yesterday, ${clock}`;
  return `${date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}, ${clock}`;
};
