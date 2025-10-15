export interface Run {
  start: Date;
  end: Date;
}

/*Takes a sorted list of dates and finds contiguous runs*/
export function findRuns(sorted_dates: Date[]): Run[] {
  if (sorted_dates.length == 0) return [];

  const result: Run[] = [];

  let start = sorted_dates[0];
  let prevDate = new Date(start);

  for (let i = 1; i < sorted_dates.length; i++) {
    const current = new Date(sorted_dates[i]);

    if (daysBetween(prevDate, current) > 1) {
      result.push({ start, end: prevDate });
      start = current;
    }

    prevDate = current;
  }

  // Add the last range.
  result.push({ start, end: prevDate });

  return result;
}

export function findLongestRun(runs: Run[]): number {
  if (runs.length == 0) return 0;

  return runs
    .map((run) => daysBetween(run.start, run.end) + 1)
    .reduce((prev, current) => Math.max(prev, current));
}

export function getCurrentRun(runs: Run[], now: Date): number {
  if (runs.length == 0) return 0;

  const today = new Date(now);

  const mostRecentRun = runs[runs.length - 1];

  if (daysBetween(mostRecentRun.end, today) <= 1) {
    return daysBetween(mostRecentRun.start, mostRecentRun.end) + 1;
  }

  return 0;
}

function daysBetween(start: Date, end: Date): number {
  const s = new Date(start);
  s.setUTCHours(0, 0, 0, 0);

  const e = new Date(end);
  e.setUTCHours(0, 0, 0, 0);

  return Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}
