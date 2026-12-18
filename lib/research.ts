import { asset } from "./site";
/** 研究ページとトップで使う、研究領域と研究の文言（Google Docs「研究」タブより） */

/** 研究の代表的な論文（著者名は論文の表記どおり） */
export type Paper = {
  authors: string;
  year: number;
  /** 発表した会議・論文誌 */
  venue: string;
  /** 論文のページ（DOI など） */
  url: string;
};

export type Project = {
  title: string;
  description: string;
  paper: Paper;
  /** 受賞・採択など（あれば） */
  award?: string;
  /** 写真（public/images/research）。図のように切り抜きたくないものは fit: "contain" */
  image?: {
    src: string;
    width: number;
    height: number;
    fit?: "cover" | "contain";
    /** 写真の右下に小さく重ねる図（あれば） */
    inset?: { src: string; width: number; height: number };
  };
};

export type Area = {
  id: string;
  number: string;
  en: string;
  ja: string;
  description: string;
  tags: string[];
  /** 領域のアイコン（120×120。Figma: TOP 320:1534） */
  icon: string;
  projects: Project[];
};

export const areas: Area[] = [
  {
    id: "cultural-computing",
    number: "01",
    en: "Cultural Computing",
    ja: "文化コンピューティング",
    description:
      "華道・香道・茶道など，日本の伝統芸道をより身近に，日々の暮らしの中で楽しめる道具や体験をつくっています．\nHCIやAI・IoTを用いた行動変容の視点から，人の感性や創造性を育むテクノロジーを探ります．",
    tags: ["伝統芸道", "HCI・HAI", "AI+IoT", "行動変容", "人とAIの共創"],
    icon: asset("/images/top/icon-cultural-computing.svg"),
    projects: [
      {
        title: "Ikebana GAI：生成AIによるいけばなの創作支援",
        image: {
          src: asset("/images/research/ikebana-gai.png"),
          width: 764,
          height: 482,
          fit: "contain",
        },
        description:
          "生成AIを用いていけばなの作品案を生成し，創作者の発想や表現の幅を広げる創作支援手法を提案しました．VRChat上のいけばなコミュニティにおける作品展示を通じて，生成AIが指導者と初心者の創造性に与える影響を評価しました．",
        paper: {
          authors: "Anna Yokokubo, Kazuma Taketani, Seiichiro Ishida, Noboru Koshizuka",
          year: 2025,
          venue: "IEEE GCCE",
          url: "https://doi.org/10.1109/GCCE65946.2025.11274581",
        },
        award: "AIoT行動変容学会 第9回研究会 優秀発表賞（2025）",
      },
      {
        title: "4Dデジタルアーカイブ",
        image: {
          src: asset("/images/research/4d-archive.jpg"),
          width: 1440,
          height: 960,
        },
        description:
          "いけばなの創作過程における作品の形状変化を，時間情報を含む4次元データとして記録するデジタルアーカイブ手法を提案しました．創作者の視線情報と作品の時系列的な変化を統合することで，創作過程における知覚や意思決定の解明を目指しています．",
        paper: {
          authors: "Anna Yokokubo, Yoshio Ishiguro, Kazuma Taketani, Chisaki Hori, Jun Rekimoto, Noboru Koshizuka",
          year: 2025,
          venue: "IASDR",
          url: "https://doi.org/10.21606/iasdr.2025.807",
        },
      },
      {
        title: "TracKenzan",
        image: {
          src: asset("/images/research/trackenzan.gif"),
          width: 740,
          height: 534,
        },
        description:
          "花材に見立てたペンと剣山に見立てたトラックパッドを用いて，いけばなの身体操作を3次元仮想空間に反映するインタフェースを開発しました．実際のいけばなに近い操作性を取り入れることで，花材の消費を伴わずに反復的な稽古が可能な学習環境を実現しました．",
        paper: {
          authors: "Anna Yokokubo, Yuji Kato, Itiro Siio",
          year: 2020,
          venue: "HCII",
          url: "https://doi.org/10.1007/978-3-030-60117-1_25",
        },
        award: "総務省 異能vation ノミネート",
      },
      {
        title: "CADo",
        image: { src: asset("/images/research/cado.jpg"), width: 712, height: 534 },
        description:
          "タブレット端末で撮影した花材の画像を用いて，いけばなの型に基づく花材の配置を自動的にシミュレーションする創作支援システムを開発しました．初心者を対象とした評価を通じて，個々の花材への観察を促し，茎の長さを意識した構成の検討を支援する可能性を示しました．",
        paper: {
          authors: "Anna Yokokubo, Kirsti Sääskilahti, Riitta Kangaskorte, Mika Luimula, Itiro Siio",
          year: 2012,
          venue: "AVI",
          url: "https://doi.org/10.1145/2254556.2254567",
        },
        award: "経済産業省 未踏ユース（2010年度）",
      },
      {
        title: "eGenjiko",
        image: {
          src: asset("/images/research/egenjiko.jpg"),
          width: 341,
          height: 265,
        },
        description:
          "コンピュータ制御による香炉とタブレット端末を組み合わせ，香道における組香の一種である「源氏香」の体験を模したシステムとして再構成しました．香りの提示と回答操作を統合することで，伝統的な遊びにおける嗅覚を介したインタラクションの可能性を探究しました．",
        paper: {
          authors: "Anna Yokokubo, Mudmee Chaichirawiwat, Guillaume Lopez, Yasushi Matoba, Miku Ohno, Itiro Siio",
          year: 2019,
          venue: "CHI PLAY",
          url: "https://doi.org/10.1145/3341215.3356259",
        },
      },
    ],
  },
  {
    id: "urban-well-being",
    number: "02",
    en: "Urban Well-being Technology",
    ja: "都市と幸福",
    description:
      "都市で暮らす人々のウェルビーイングを支えるテクノロジーを研究しています．都市データの活用や人とAIの共創を通じて，一人ひとりの多様なニーズに寄り添い，暮らしを豊かにする技術のあり方と使い方を探ります．",
    tags: [
      "データ連携基盤",
      "都市データの活用",
      "アーバンウェルビーイング",
      "HCI・HAI",
      "人とAIの共創",
    ],
    icon: asset("/images/top/icon-urban-wellbeing.svg"),
    projects: [
      {
        title: "Happiness Finder",
        image: {
          src: asset("/images/research/happiness-finder.jpg"),
          width: 1440,
          height: 810,
        },
        description:
          "画像認識AIとの協働を通じて，肉眼では発見が困難な四つ葉のクローバーの探索を支援するシステムを開発しました．ユーザ評価の結果，AIとの協働によって探索時間が延長する一方で，探索活動への没入感が高まることが示されました．",
        paper: {
          authors: "Anna Yokokubo, Takeo Hamada, Tatsuya Ishizuka, Hiroaki Mori, Noboru Koshizuka",
          year: 2025,
          venue: "AHs",
          url: "https://doi.org/10.1145/3745900.3747283",
        },
        award: "Honorable Mention Poster",
      },
    ],
  },
];

/** 共同研究先。企業名はあいうえお順、海外の機関は最後 */
export const partners = [
  "沖電気工業 様",
  "ソフトバンク 様",
  "大和ハウス工業 様",
  "日立東大ラボ 様",
  "富士通 様",
  "The Big Data for Smart Society Institute (GATE), Bulgaria",
] as const;
