// Inclusive dates. Axis runs Monday 11 January through Friday 12 February 2027.

export const AXIS_START = '2027-01-11';
export const AXIS_END = '2027-02-13';

export const TICKS = [
  { date: '2027-01-11', label: '11 Jan' },
  { date: '2027-01-18', label: '18 Jan' },
  { date: '2027-01-25', label: '25 Jan' },
  { date: '2027-02-01', label: '1 Feb' },
  { date: '2027-02-08', label: '8 Feb' },
];

export const TASKS = [
  { task: 'Decision doc', start: '2027-01-11', end: '2027-01-13', group: 'Yusuf' },
  { task: 'Empty gateway', start: '2027-01-20', end: '2027-01-22', group: 'Yusuf' },
  { task: 'Console', start: '2027-01-25', end: '2027-02-02', group: 'Yusuf' },
  { task: 'API wrap', start: '2027-02-02', end: '2027-02-05', group: 'Yusuf' },
  { task: 'SDK decision', start: '2027-01-11', end: '2027-01-13', group: 'Difta' },
  { task: 'LLM research', start: '2027-01-11', end: '2027-01-13', group: 'Difta' },
  { task: 'Chat UI', start: '2027-01-18', end: '2027-01-21', group: 'Difta' },
  { task: 'Connect chat', start: '2027-01-26', end: '2027-01-29', group: 'Difta' },
  { task: 'WebGIS PDF', start: '2027-02-03', end: '2027-02-05', group: 'Difta' },
  { task: 'Site scout', start: '2027-02-08', end: '2027-02-11', group: 'Difta' },
];

export const GROUPS = ['Yusuf', 'Difta'];

function utc(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

const START = utc(AXIS_START);
const SPAN = utc(AXIS_END) - START;

export function leftOf(iso) {
  return ((utc(iso) - START) / SPAN) * 100;
}

export function widthOf(start, end) {
  const [year, month, day] = end.split('-').map(Number);
  const after = Date.UTC(year, month - 1, day + 1);
  return ((after - utc(start)) / SPAN) * 100;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatRange(start, end) {
  const [, sm, sd] = start.split('-').map(Number);
  const [, em, ed] = end.split('-').map(Number);
  if (sm === em) return `${sd}–${ed} ${MONTHS[sm - 1]}`;
  return `${sd} ${MONTHS[sm - 1]} – ${ed} ${MONTHS[em - 1]}`;
}
