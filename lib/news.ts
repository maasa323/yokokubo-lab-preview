import data from "@/content/news.json";

/** 最後の「お知らせ」は、どれにも当てはまらないときに使う汎用の種類 */
export const newsCategories = [
  "受賞",
  "発表",
  "登壇",
  "出展",
  "メディア",
  "募集",
  "お知らせ",
] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type NewsItem = {
  /** YYYY.MM.DD。未定の部分は 00 */
  date: string;
  /** 省略すると「お知らせ」 */
  category: NewsCategory;
  /** 文の一部にリンクを貼るときは [文字](URL) と書く（いくつでも可） */
  title: string;
};

/** title を、ふつうの文字とリンクに分ける */
export function parseNewsTitle(title: string): { text: string; url?: string }[] {
  return title
    .split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/)
    .filter(Boolean)
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\((.+)\)$/);
      return link ? { text: link[1], url: link[2] } : { text: part };
    });
}

/** 新しい順に並べたお知らせ */
export function getNews(): NewsItem[] {
  return (data as (Omit<NewsItem, "category"> & { category?: NewsCategory | null })[])
    .map((item) => ({ ...item, category: item.category ?? "お知らせ" }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
