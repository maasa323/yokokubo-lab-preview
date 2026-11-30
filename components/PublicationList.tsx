import type { ScholarPub } from "@/lib/publications";

/**
 * 年ごとの論文・発表の一覧（業績ページとメンバーの個人ページ）。
 * 2カラム（Row stickyLeft）の右側に置く前提。
 */
export default function PublicationList({ byYear }: { byYear: [string, ScholarPub[]][] }) {
  return (
    <div className="flex flex-col gap-16">
      {byYear.map(([year, pubs]) => (
        <section key={year} className="flex flex-col gap-6 md:flex-row md:gap-12">
          {/*
            年は、その年の一覧をスクロールしている間、左の見出しと同じ高さに留める。
            行の高さを見出し（32px × 1.45）とそろえ、見出しに対して上下中央に来るようにする。
            書体の違いで文字の見た目の中心が1.5px上にずれるので、その分下げる
          */}
          <h3 className="shrink-0 font-display text-[28px] leading-[1.45] tracking-[0.02em] md:sticky md:top-[136px] md:w-24 md:translate-y-[1.5px] md:self-start md:text-[32px]">
            {year}
          </h3>
          <ul className="flex min-w-0 flex-1 flex-col">
            {pubs.map((p) => (
              <li key={p.scholarUrl} className="flex flex-col gap-2 border-t border-line py-6 first:border-t-0 first:pt-0">
                <a
                  href={p.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mincho text-[16px] leading-[1.6] font-semibold tracking-[0.02em] underline-offset-4 hover:underline md:text-[18px]"
                >
                  {p.title}
                </a>
                <p className="text-[14px] leading-[1.7] tracking-[0.03em]">{p.authors}</p>
                {p.venue && (
                  <p className="text-[14px] leading-[1.7] tracking-[0.03em] text-ink-muted">{p.venue}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
