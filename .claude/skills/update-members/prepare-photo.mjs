/**
 * メンバーの写真をサイト用に整える：3:4 に中央で切り抜き、480×640 の JPEG にする。
 * 撮影日時・カメラ・位置情報などのメタデータは書き出さない（sharp の既定）。
 *
 * 使い方（リポジトリのルートで）：
 *   node .claude/skills/update-members/prepare-photo.mjs <元の写真> <slug>
 *   → public/images/members/<slug>.jpg
 */

import { existsSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";

const [src, slug] = process.argv.slice(2);
if (!src || !slug) {
  console.error("使い方: node .claude/skills/update-members/prepare-photo.mjs <元の写真> <slug>");
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error(`slug は英小文字・数字・ハイフンだけにしてください: ${slug}`);
  process.exit(1);
}
if (!existsSync(src)) {
  console.error(`写真が見つかりません: ${src}`);
  process.exit(1);
}

// sharp は next が使うもので、node_modules に入っている（npm install 済みであること）
let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp が読み込めません。リポジトリのルートで npm install してから実行してください。");
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const out = join(root, "public/images/members", `${slug}.jpg`);

const info = await sharp(src)
  .rotate() // スマホ写真の向き（EXIF）を反映してから切り抜く
  .resize(480, 640, { fit: "cover", position: "attention" }) // 顔などの目立つ所を残して 3:4 に
  .flatten({ background: "#ffffff" }) // 透過PNGの透明部分は白に（JPEGでは黒になってしまうため）
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(out);

console.log(`保存しました: public/images/members/${slug}.jpg（${info.width}×${info.height}、${Math.round(info.size / 1024)}KB）`);
