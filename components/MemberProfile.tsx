import { Body, Label } from "@/components/Layout";
import Placeholder from "@/components/Placeholder";
import type { Member } from "@/lib/members";

/** メンバーの写真（3:4）。写真がまだない人は仮の枠を出す */
export function MemberPhoto({ member, className = "" }: { member: Member; className?: string }) {
  if (!member.photo) {
    return <Placeholder label="写真" className={`aspect-[3/4] w-full ${className}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={member.photo.src}
      alt={member.name}
      width={member.photo.width}
      height={member.photo.height}
      className={`block aspect-[3/4] w-full object-cover ${className}`}
    />
  );
}

/**
 * メンバーのプロフィール（写真・役職・名前・所属・専門・経歴・著書）。
 * メンバーページの「教員」と、学生の個人ページで使う
 */
export default function MemberProfile({ member }: { member: Member }) {
  return (
    <div className="flex flex-col gap-10">
      <MemberPhoto member={member} className="max-w-[240px] shrink-0 self-start" />
      <div className="flex min-w-0 flex-1 flex-col gap-10">
        <div className="flex flex-col gap-3">
          {member.role && <p className="text-[14px] tracking-[0.06em]">{member.role}</p>}
          <h3 className="font-mincho text-[28px] leading-[1.4] font-extrabold tracking-[0.08em] md:text-[32px]">
            {member.name}
          </h3>
          <p className="font-serif text-[20px] font-medium">{member.nameEn}</p>
          {member.affiliation && (
            <p className="pt-2 text-[14px] leading-[1.7] tracking-[0.04em]">{member.affiliation}</p>
          )}
        </div>
        {member.specialty && <Body>専門：{member.specialty}</Body>}
        {member.career && (
          <div className="flex flex-col gap-4">
            <Label>Career 経歴</Label>
            <ul className="flex flex-col">
              {member.career.map((c) => (
                <li
                  key={c}
                  className="border-t border-line py-3 font-mincho text-[16px] leading-[1.7] font-medium tracking-[0.03em] first:border-t-0 first:pt-0"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
        {member.books && (
          <div className="flex flex-col gap-4">
            <Label>Books 主な著書</Label>
            {member.books.map((b) => (
              <p key={b} className="font-mincho text-[16px] leading-[1.7] font-medium tracking-[0.03em]">
                {b}
              </p>
            ))}
          </div>
        )}
        {member.group === "faculty" && (
          <Placeholder label="researchmap へのリンク（仮）" className="h-12 w-full max-w-[320px]" />
        )}
      </div>
    </div>
  );
}
