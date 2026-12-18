// Inclusive dates. Axis runs Monday 11 January through Friday 12 February 2027.
// Kickoff stays 11 January. Yusuf and Difta both finish 11 February.

export const AXIS_START = '2027-01-11';
export const AXIS_END = '2027-02-13';

export const TICKS = [
  { date: '2027-01-11', label: '11 Jan' },
  { date: '2027-01-18', label: '18 Jan' },
  { date: '2027-01-25', label: '25 Jan' },
  { date: '2027-02-01', label: '1 Feb' },
  { date: '2027-02-08', label: '8 Feb' },
];

export const SOURCE = 'MAPID Platform kickoff plan, draft v2, 18 December 2026. Both finish 11 February.';

export const TASKS = [
  {
    task: 'Decision doc',
    start: '2027-01-11',
    end: '2027-01-22',
    group: 'Yusuf',
    do: 'Write the architecture decision. The server is stateless. The transport is Streamable HTTP. The key goes in the header, plus OAuth.',
    source: 'Architecture decisions. Stateless server, Streamable HTTP, key in header, plus OAuth.',
  },
  {
    task: 'Empty gateway',
    start: '2027-01-20',
    end: '2027-02-02',
    group: 'Yusuf',
    do: 'Make the gateway live. A wrong key is rejected. The tool list may still be empty.',
    source: 'Gateway live, still empty. Wrong keys are rejected. The tool list may still be empty.',
  },
  {
    task: 'Console',
    start: '2027-01-25',
    end: '2027-02-11',
    group: 'Yusuf',
    do: 'Issue keys, show usage from the same wallet, add OAuth for Claude, and put the counter in this week. Pro stays at 2,000 credits per month. Deductions are 1, 10, and 40. Site analysis is not in the first month.',
    source: 'Console. Issue keys, usage from the same wallet, OAuth for Claude, counter. Credits: Pro stays at 2,000 credits per month. Deductions of 1, 10, and 40. Site analysis is not in the first month. The counter goes in during Console week.',
  },
  {
    task: 'API wrap',
    start: '2027-02-02',
    end: '2027-02-11',
    group: 'Yusuf',
    do: 'Wrap only internal APIs that already have a path. One path, one tool. No path, not on the list. Guessed names are not listed. Paid sources are left out. If GEO paths are late, only this week moves. Gateway and Console keep going. OAuth for Claude stays on schedule, since header keys in Claude are still beta.',
    source: 'Wrap APIs that have a path. One path, one tool. No path, not on the list. Scope of the tool list: only internal APIs that already have a path. If GEO paths are late: only the API wrap week moves.',
  },
  {
    task: 'SDK decision',
    start: '2027-01-11',
    end: '2027-01-22',
    group: 'Difta',
    do: 'Stay on Mastra, or write down why the chat switches.',
    source: 'SDK decision. Stay on Mastra, or write down why we switch.',
  },
  {
    task: 'LLM research',
    start: '2027-01-11',
    end: '2027-01-22',
    group: 'Difta',
    do: 'Choose which model fits this chat.',
    source: 'LLM model research. Which model fits this chat.',
  },
  {
    task: 'Chat UI',
    start: '2027-01-18',
    end: '2027-02-02',
    group: 'Difta',
    do: 'Build the chat screen on sample data.',
    source: 'Chat screen. Built on sample data.',
  },
  {
    task: 'Connect chat',
    start: '2027-01-26',
    end: '2027-02-08',
    group: 'Difta',
    do: 'Connect the chat once the tool list can be read.',
    waits: 'Empty gateway',
    source: 'Connect chat. Once the tool list can be read. Needs the step before: the gateway, so the tool list can be read.',
  },
  {
    task: 'WebGIS PDF',
    start: '2027-02-03',
    end: '2027-02-11',
    group: 'Difta',
    do: 'Finish WebGIS, the infographic, and the PDF first, before any skill.',
    source: 'WebGIS, infographic, and PDF. Finished first. Before any skill.',
  },
  {
    task: 'Site scout',
    start: '2027-02-08',
    end: '2027-02-11',
    group: 'Difta',
    do: 'Build skill 1, site scout, on Yusuf’s MCP. Start only once one tool answers.',
    waits: 'API wrap',
    source: 'Skill 1: site scout. On Yusuf’s MCP. Starts only once one tool answers.',
  },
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
