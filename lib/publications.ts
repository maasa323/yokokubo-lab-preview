import cache from "@/lib/publications-cache.json";

/**
 * Google Scholar のプロフィール（新しい順・最大100件）から
 * scripts/fetch-scholar.mjs がビルド前に書き出したデータ。
 */
export type ScholarPub = {
  title: string;
  scholarUrl: string;
  authors: string;
  venue: string;
  /** 0 = 年が不明 */
  year: number;
  citedBy: number;
  type: string;
};

/** 空白をなくして小文字にする（「T Hamada」「t  hamada」を同じに扱う） */
const normalize = (s: string) => s.replace(/\s+/g, "").toLowerCase();

/**
 * 著者に names のどれかが入っている論文かどうか。
 * 欧文の名前は著者欄を「,」で区切った1人ずつと比べる（「A Yokokubo」が「MA Yokokubo」に当たらないように）。
 * 和文の名前は Scholar の区切りがまちまち（「横窪， 安奈」など）なので、空白と区切りを除いた著者欄に含まれるかで見る
 */
export function hasAuthor(p: ScholarPub, names: readonly string[]) {
  const people = p.authors.split(/[,，、]/).map(normalize);
  const joined = normalize(p.authors).replace(/[,，、]/g, "");
  return names.some((n) => {
    const name = normalize(n);
    return /[^\x00-\x7f]/.test(name) ? joined.includes(name) : people.includes(name);
  });
}

/**
 * 年ごとにまとめる（年が不明なものは最後）。
 * authorNames を渡すと、その人が著者に入っている論文だけにする（メンバーの個人ページ）
 */
export function getPublicationsByYear(authorNames?: readonly string[]): [string, ScholarPub[]][] {
  const map = new Map<number, ScholarPub[]>();
  for (const p of cache as ScholarPub[]) {
    if (authorNames && !hasAuthor(p, authorNames)) continue;
    const key = p.year || -1;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(p);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] === -1 ? 1 : b[0] === -1 ? -1 : b[0] - a[0]))
    .map(([y, pubs]) => [y === -1 ? "Others" : String(y), pubs]);
}

/** 受賞（Scholarにないので手で持つ） */
export const awards = [
  "ISC2 2024 Best Paper Award（ScaleCity）",
  "AHs 2025 Honorable Mention Poster（Happiness Finder）",
  "AIoT行動変容学会 第9回研究会 優秀発表賞（2025）",
  "総務省 異能vation ノミネート（TracKenzan）",
  "経済産業省 未踏ユース（2010年度、CADo）",
] as const;
