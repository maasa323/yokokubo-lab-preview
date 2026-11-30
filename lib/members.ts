import { asset } from "./site";

/**
 * メンバーのデータ。メンバーページ（/members）と学生の個人ページ（/members/[slug]）で使う。
 * 教員はメンバーページにプロフィールをそのまま出す。学生はカード（写真・名前）で並べ、個人ページで業績を見せる。
 * 人を増やすときは、ここに1件足して写真を public/images/members に置く。
 */
export type Member = {
  /** 個人ページのURL（/members/taro-yamada）。英小文字とハイフン。個人ページを作るのは学生だけ */
  slug: string;
  group: "faculty" | "student";
  /** 役職・学年（准教授、修士1年など） */
  role?: string;
  name: string;
  nameEn: string;
  /** まだない人は省略（仮の枠を出す） */
  photo?: { src: string; width: number; height: number };
  affiliation?: string;
  specialty?: string;
  /** 経歴（新しい順） */
  career?: string[];
  books?: string[];
  /**
   * 業績の絞り込みに使う、Google Scholar の著者欄での書き方（例：["T Hamada", "濱田 健夫"]）。
   * 研究室の業績（Scholar）の中から、著者にこの表記がある論文だけを出す。
   * 省略すると研究室の業績をすべて出す（研究室の Scholar は横窪先生のプロフィールなので、先生だけ省略）
   */
  authorNames?: string[];
};

export const GROUP_LABEL: Record<Member["group"], string> = {
  faculty: "教員",
  student: "学生",
};

export const members: Member[] = [
  {
    slug: "anna-yokokubo",
    group: "faculty",
    role: "准教授",
    name: "横窪 安奈",
    nameEn: "Anna Yokokubo, PhD",
    photo: { src: asset("/images/members/anna-yokokubo.jpg"), width: 480, height: 640 },
    affiliation: "東京大学大学院情報学環・学際情報学府 総合分析情報学コース",
    specialty:
      "HCI、エンタテインメントコンピューティング、文化コンピューティング、行動変容、AI、スマートシティ",
    // 新しい順（11/30 横窪先生のご指定の順と文言。読点だけサイトの表記「、」にそろえる）
    career: [
      "博士（理学）、お茶の水女子大学",
      "東京大学大学院情報学環 准教授（2026年〜現在）",
      "東京大学大学院情報学環 助教（2023〜2026年）",
      "青山学院大学 理工学部 情報テクノロジー学科 助教（2020〜2023年）",
      "青山学院大学 理工学部 情報テクノロジー学科 助手（2017〜2020年）",
      "Turku University of Applied Sciences (Finland), Visiting Researcher（2015年）",
      "キヤノン株式会社（2012〜2017年）",
    ],
    books: ["『東京計画2030』（インプレス、2026年）（仮）"],
  },
];

export const faculty = members.filter((m) => m.group === "faculty");
export const students = members.filter((m) => m.group === "student");
export const getStudent = (slug: string) => students.find((m) => m.slug === slug);
