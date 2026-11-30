import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Body, Row, Section } from "@/components/Layout";
import MemberProfile from "@/components/MemberProfile";
import PageHeader from "@/components/PageHeader";
import PublicationList from "@/components/PublicationList";
import SectionHeading from "@/components/SectionHeading";
import TextLink from "@/components/TextLink";
import { getStudent, GROUP_LABEL, students } from "@/lib/members";
import { getPublicationsByYear } from "@/lib/publications";
import { SHOW_MEMBERS } from "@/lib/site";

/**
 * 静的書き出しなので、学生ごとのページをビルド時に作る。lib/members.ts にない slug は 404。
 * 学生がまだいないと空になり、静的書き出しのビルドが止まるので、そのときは中身のない 404 のページを1つだけ作る
 */
export function generateStaticParams() {
  return students.length > 0 ? students.map((m) => ({ slug: m.slug })) : [{ slug: "_" }];
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const member = getStudent((await params).slug);
  if (!member) return {};
  return {
    title: member.name,
    description: `横窪研究室 ${member.name}（${member.nameEn}）のプロフィールと業績です。`,
  };
}

/**
 * 学生の個人ページ。上にプロフィール（写真・名前など）、下に業績。
 * 業績は研究室の業績（Google Scholar）から、その人が著者に入っているものを出す（lib/members.ts の authorNames）。
 * 教員はメンバーページにプロフィールを出すので、個人ページは作らない
 */
export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  // 出さない設定のときは 404（lib/site.ts の SHOW_MEMBERS）
  if (!SHOW_MEMBERS) notFound();
  const member = getStudent((await params).slug);
  if (!member) notFound();

  // authorNames がない学生は、研究室の業績をそのまま出さない（全件が並ぶのを防ぐ）
  const byYear = member.authorNames ? getPublicationsByYear(member.authorNames) : [];

  return (
    <>
      <PageHeader title="メンバー" />

      <Section tight>
        <Row left={<SectionHeading>{GROUP_LABEL[member.group]}</SectionHeading>}>
          <MemberProfile member={member} />
        </Row>
      </Section>

      <Section className="md:!pt-0">
        <Row stickyLeft left={<SectionHeading>業績</SectionHeading>}>
          {byYear.length > 0 ? (
            <div className="flex flex-col gap-16">
              <PublicationList byYear={byYear} />
              <p className="text-[14px] tracking-[0.04em] text-ink-muted">
                研究室のGoogle Scholar（新しい順に最大100件）から表示しています。
              </p>
            </div>
          ) : (
            <Body>まだ業績はありません。</Body>
          )}
        </Row>
      </Section>

      <Section className="!pt-0">
        <div className="flex flex-wrap gap-x-10 gap-y-6">
          <TextLink href="/members" size="lg">
            メンバー一覧
          </TextLink>
        </div>
      </Section>
    </>
  );
}
