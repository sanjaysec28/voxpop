import type { ActivityPoint, RecentPollItem } from '../types/dashboard';

export interface ChartPointCoord {
  x: number;
  y: number;
  day: string;
  votes: number;
}

export function filterPollsByQuery(
  polls: RecentPollItem[],
  query: string,
): RecentPollItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return polls;
  return polls.filter(
    (poll) =>
      poll.title.toLowerCase().includes(normalized) ||
      poll.status.toLowerCase().includes(normalized) ||
      poll.topic.toLowerCase().includes(normalized),
  );
}

export function buildSmoothLinePath(coords: ChartPointCoord[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;

  let path = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = (curr.x + next.x) / 2;
    path += ` C ${midX.toFixed(2)} ${curr.y.toFixed(2)}, ${midX.toFixed(2)} ${next.y.toFixed(2)}, ${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
  }
  return path;
}

export function buildActivityChartGeometry(
  points: ActivityPoint[],
  options: {
    width: number;
    height: number;
    padLeft: number;
    padRight: number;
    padTop: number;
    padBottom: number;
    maxY?: number;
  },
): {
  coords: ChartPointCoord[];
  linePath: string;
  areaPath: string;
  baselineY: number;
} {
  const maxY = options.maxY ?? 2000;
  const plotW = Math.max(1, options.width - options.padLeft - options.padRight);
  const plotH = Math.max(1, options.height - options.padTop - options.padBottom);
  const baselineY = options.padTop + plotH;

  if (points.length === 0) {
    return { coords: [], linePath: '', areaPath: '', baselineY };
  }

  const coords: ChartPointCoord[] = points.map((pt, index) => {
    const ratioX = points.length === 1 ? 0.5 : index / (points.length - 1);
    const clampedVotes = Math.max(0, Math.min(maxY, pt.votes));
    const ratioY = clampedVotes / maxY;
    return {
      x: options.padLeft + ratioX * plotW,
      y: baselineY - ratioY * plotH,
      day: pt.day,
      votes: pt.votes,
    };
  });

  const linePath = buildSmoothLinePath(coords);
  const first = coords[0];
  const last = coords[coords.length - 1];
  const areaPath = `${linePath} L ${last.x.toFixed(2)} ${baselineY.toFixed(2)} L ${first.x.toFixed(2)} ${baselineY.toFixed(2)} Z`;

  return { coords, linePath, areaPath, baselineY };
}
