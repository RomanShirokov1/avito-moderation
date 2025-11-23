export function downloadBlob(content: BlobPart, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function periodLabel(p: string) {
  switch (p) {
    case 'today':
      return 'today';
    case 'week':
      return '7days';
    case 'month':
      return '30days';
    default:
      return p;
  }
}

export function makeStatsCsv(opts: {
  summary: any;
  activity: any[];
  decisions: any;
  categories: Record<string, number> | null;
}) {
  const { summary, activity, decisions, categories } = opts;

  const lines: string[] = [];

  lines.push('SUMMARY');
  lines.push('metric;value');
  lines.push(`totalReviewed;${summary?.totalReviewed ?? 0}`);
  lines.push(`approvedPercentage;${summary?.approvedPercentage?.toFixed?.(1) ?? 0}`);
  lines.push(`rejectedPercentage;${summary?.rejectedPercentage?.toFixed?.(1) ?? 0}`);
  lines.push(`requestChangesPercentage;${summary?.requestChangesPercentage?.toFixed?.(1) ?? 0}`);
  lines.push(`averageReviewTimeSec;${summary?.averageReviewTime ?? 0}`);
  lines.push('');

  lines.push('ACTIVITY_BY_DAY');
  lines.push('date;approved;rejected;requestChanges;total');
  activity.forEach((d) => {
    const approved = d.approved ?? 0;
    const rejected = d.rejected ?? 0;
    const requestChanges = d.requestChanges ?? 0;
    const total = approved + rejected + requestChanges;
    lines.push(`${d.date};${approved};${rejected};${requestChanges};${total}`);
  });
  lines.push('');

  lines.push('DECISIONS');
  lines.push('type;value');
  lines.push(`approved;${decisions?.approved ?? 0}`);
  lines.push(`rejected;${decisions?.rejected ?? 0}`);
  lines.push(`requestChanges;${decisions?.requestChanges ?? 0}`);
  lines.push('');

  lines.push('CATEGORIES');
  lines.push('category;count');
  if (categories) {
    Object.entries(categories).forEach(([cat, count]) => {
      lines.push(`${cat};${count}`);
    });
  }

  return lines.join('\n');
}
