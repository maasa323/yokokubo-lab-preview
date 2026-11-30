import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Body, Row, Section } from "@/components/Layout";
import MemberProfile, { MemberPhoto } from "@/components/MemberProfile";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { LinkArrow } from "@/components/TextLink";
import { faculty, GROUP_LABEL, students, type Member } from "@/lib/members";
import { SHOW_MEMBERS } from "@/lib/site";

export const metadata: Metadata = {
  title: "メンバー",
  description: "横窪研究室のメンバーです。",
};

/**
 * 学生のカード。写真・名前。カード全体が個人ページ（/members/[slug]、業績が見られる）へのリンク。
 * 研究ページのカードと同じく、ホバーで名前に下線、矢印の色が変わる
 */
function StudentCard({ member, index }: { member: Member; index: number }) {
  return (
    <li
      data-reveal
      // 横に並んだカードは、右に行くほど少し遅らせる
      style={{ "--reveal-delay": `${(index % 3) * 0.12}s` } as React.CSSProperties}
    >
      <Link href={`/members/${member.slug}`} className="group flex flex-col gap-4">
        <MemberPhoto member={member} />
        <div className="flex flex-col gap-2">
          {member.role && <p className="text-[14px] tracking-[0.06em]">{member.role}</p>}
          <h3 className="font-mincho text-[20px] leading-[1.4] font-extrabold tracking-[0.08em] decoration-1 underline-offset-4 group-hover:underline md:text-[22px]">
            {member.name}
            <span className="ml-2 inline-block align-middle">
              <LinkArrow />
            </span>
          </h3>
          <p className="font-display text-[16px] tracking-[0.02em]">{member.nameEn}</p>
        </div>
      </Link>
    </li>
  );
}

export default function MembersPage() {
  // 出さない設定のときは 404（lib/site.ts の SHOW_MEMBERS）
  if (!SHOW_MEMBERS) notFound();

  return (
    <>
      <PageHeader title="メンバー" />

      {/* 教員：プロフィールをそのまま出す */}
      <Section tight>
        <Row left={<SectionHeading>{GROUP_LABEL.faculty}</SectionHeading>}>
          <div className="flex flex-col gap-24">
            {faculty.map((m) => (
              <MemberProfile key={m.slug} member={m} />
            ))}
          </div>
        </Row>
      </Section>

      {/* 学生：写真と名前のカードを並べ、個人ページへ */}
      <Section>
        <Row left={<SectionHeading>{GROUP_LABEL.student}</SectionHeading>}>
          {students.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 md:gap-x-8">
              {students.map((m, i) => (
                <StudentCard key={m.slug} member={m} index={i} />
              ))}
            </ul>
          ) : (
            <Body>2027年から学生が加わります。（仮）</Body>
          )}
        </Row>
      </Section>
    </>
  );
}
