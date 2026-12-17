import type { Metadata } from "next";
import {
  AreaBlock,
  AreaSummary,
  JointLabLink,
  Keywords,
  Partners,
  XipfCard,
} from "@/components/Blocks";
import { Body, Lead, Row, Section } from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import TextLink, { LinkArrow } from "@/components/TextLink";
import { areas, type Project } from "@/lib/research";

export const metadata: Metadata = {
  title: "研究",
  description:
    "文化と都市。2つの領域で、人と社会の幸福を育むテクノロジーを研究しています。文化コンピューティング、都市と幸福、共同研究。",
};

/**
 * 個別の研究のカード（Figma: 335:2721）。画像・タイトル・著者・説明・Publication（会議と年）・Award（受賞）の順。
 * カード全体が論文（DOI など）へのリンク。新しいタブで開き、見出しの最後に外部リンクの矢印を付ける。
 * Publication と Award はキーワードと同じ見た目で、見出しと中身を横に並べる。
 * 横に並んだカードで画像・見出し・説明・Publication の位置がそろうよう、
 * カードは親のグリッドの4行分を subgrid で共有する（行の高さは並んだカードの中でいちばん高いものに合う）
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { paper } = project;
  return (
    <article
      data-reveal
      className="row-span-4 grid grid-rows-subgrid gap-y-4"
      // 横に並んだカードは、右に行くほど少し遅らせる
      style={
        { "--reveal-delay": `${(index % 3) * 0.12}s` } as React.CSSProperties
      }
    >
      <a
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group row-span-4 grid grid-rows-subgrid gap-y-4"
      >
        {project.image ? (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image.src}
              alt=""
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              className={`block aspect-[592/384] w-full ${project.image.fit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`}
            />
            {project.image.inset && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.image.inset.src}
                alt=""
                width={project.image.inset.width}
                height={project.image.inset.height}
                loading="lazy"
                className="absolute right-2 bottom-2 block h-auto w-[28%]"
              />
            )}
          </div>
        ) : (
          <Placeholder label="写真" className="aspect-[592/384] w-full" />
        )}
        <div className="flex flex-col gap-2">
          <h3 className="font-mincho text-[22px] leading-[1.4] font-extrabold tracking-[0.04em] decoration-1 underline-offset-4 group-hover:underline md:text-[24px]">
            {project.title}
            <span className="ml-2 inline-block align-middle">
              <LinkArrow external />
            </span>
            <span className="sr-only">（論文、新しいタブで開く）</span>
          </h3>
          <p className="font-mincho text-[14px] leading-[1.7] tracking-[0.04em]">
            {paper.authors}
          </p>
        </div>
        <Body>{project.description}</Body>
        {/*
          Publication と Award は、間に線を引かずひとつの罫線の枠にまとめる。
          枠は行の高さいっぱいに伸ばし、横に並んだカードで上下の線の位置をそろえる（受賞のないカードは下が空く）
        */}
        <div className="flex flex-col gap-4 border-y border-black/15 py-6">
          <Keywords label="Publication" tags={[`${paper.venue}（${paper.year}）`]} nowrap={false} row bare />
          {project.award && (
            <Keywords label="Award" tags={[project.award]} nowrap={false} row bare />
          )}
        </div>
      </a>
    </article>
  );
}

export default function ResearchPage() {
  return (
    <>
      <PageHeader title="研究" />

      {/* 上段：リードの下に、2つの領域へのリンクをアイコンつきで並べる（Figma: 325:339） */}
      <Section tight>
        <div data-reveal className="flex flex-col gap-6">
          <Lead>
            文化と都市。2つの領域で、
            <br className="hidden sm:block" />
            人と社会の幸福を育むテクノロジーを研究しています。
          </Lead>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {areas.map((area) => (
              <AreaSummary key={area.id} area={area} />
            ))}
          </div>
        </div>
      </Section>

      {areas.map((area) => (
        <Section
          key={area.id}
          id={area.id}
          className="flex flex-col gap-20 md:gap-[120px]"
        >
          <AreaBlock area={area} />
          {/* 個別の研究は3列（Figma: 335:2291） */}
          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-20">
            {area.projects.map((p, j) => (
              <ProjectCard key={p.title} project={p} index={j} />
            ))}
          </div>
          <div>
            <TextLink href="/publications" size="lg">業績一覧</TextLink>
          </div>
        </Section>
      ))}

      <Section id="collaboration">
        <Row left={<SectionHeading>共同研究</SectionHeading>}>
          <div className="flex flex-col gap-16 md:gap-24">
            <p className="font-mincho text-[20px] leading-[1.7] font-semibold tracking-[0.03em] md:text-[24px]">
              <JointLabLink />
              の一員として、企業や研究機関と一緒に、研究を暮らしや都市で使われる形にしています。
            </p>
            <XipfCard />
            <div className="flex flex-col gap-6">
              <h3 className="font-mincho text-[20px] font-extrabold tracking-[0.04em]">
                社会連携講座
              </h3>
              <Placeholder
                label="名称・説明（仮）／12月にリンク"
                className="h-24 w-full"
              />
            </div>
            <Partners />
            <div className="flex flex-col gap-6">
              <h3 className="font-mincho text-[20px] font-extrabold tracking-[0.04em]">
                過去の共同研究
              </h3>
              <Placeholder
                label="相手先・期間・テーマの一覧（仮）"
                className="h-24 w-full"
              />
              <Body>
                Turku University of Applied
                Sciences（フィンランド）：CADoの評価実験（AVI
                2012）、VRドッジボール（2020）（仮）
              </Body>
            </div>
          </div>
        </Row>
      </Section>
    </>
  );
}
