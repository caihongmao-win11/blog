// 粗略估算阅读时长（分钟）：中文按字符、英文按单词，代码块不计入。
export function readingTime(body: string | undefined | null): number {
  if (!body) return 1;
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~!\[\]()|-]/g, ' ');
  const cjk = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (cleaned.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || [])
    .length;
  const minutes = cjk / 400 + words / 200;
  return Math.max(1, Math.round(minutes));
}

// 2026-12-21 这样的展示格式
export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}
