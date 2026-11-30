import type { Metadata } from "next";
import { Row, Section } from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import PublicationList from "@/components/PublicationList";
import SectionHeading from "@/components/SectionHeading";
import TextLink from "@/components/TextLink";
import { awards, getPublicationsByYear } from "@/lib/publications";
import { SCHOLAR_PROFILE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "業績",
  description: "横窪研究室の論文・発表・受賞の一覧です。論文・発表はGoogle Scholarから取得しています。",
};

export default function PublicationsPage() {
  const byYear = getPublicationsByYear();

  return (
    <>
      <PageHeader title="業績" />

      <Section className="md:!pt-24">
        <Row stickyLeft left={<SectionHeading>論文・発表</SectionHeading>}>
          <div className="flex flex-col gap-16">
            <PublicationList byYear={byYear} />
            <div className="flex flex-col gap-4">
              <p className="text-[14px] tracking-[0.04em] text-ink-muted">
                Google Scholarから新しい順に最大100件を表示しています。
              </p>
              <div>
                <TextLink href={SCHOLAR_PROFILE_URL} external>
                  それより前の業績：Google Scholar
                </TextLink>
              </div>
            </div>
          </div>
        </Row>
      </Section>

      <Section>
        <Row left={<SectionHeading>受賞</SectionHeading>}>
          <ul className="flex flex-col">
            {awards.map((a) => (
              <li
                key={a}
                className="border-t border-line py-6 font-mincho text-[16px] leading-[1.7] font-semibold tracking-[0.03em] first:border-t-0 first:pt-0 md:text-[18px]"
              >
                {a}
              </li>
            ))}
          </ul>
        </Row>
      </Section>
    </>
  );
}
