/**
 * 研究の写真・図をサイト用に整える。切り抜きはしない（カードの側で 592:384 に合わせる）。
 * 横幅が 1440px を超えるものは縮め、撮影日時・カメラ・位置情報などのメタデータは書き出さない（sharp の既定）。
 *
 * - 写真（jpg・heic・webp など）→ <name>.jpg
 * - 図（png）→ <name>.png（透明な部分を残す）
 * - 動く画像（gif）→ そのままコピー（縮めると動きが崩れるため）
 *
 * 使い方（リポジトリのルートで）：
 *   node .claude/skills/update-research/prepare-image.mjs <元の画像> <name>
 *   → public/images/research/<name>.<拡張子>。最後に lib/research.ts に書く image の行を出す
 */

import { copyFileSync, existsSync, statSync } from "fs";
import { dirname, extname, join, resolve } from "path";
import { fileURLToPath } from "url";

const [src, name] = process.argv.slice(2);
if (!src || !name) {
  console.error("使い方: node .claude/skills/update-research/prepare-image.mjs <元の画像> <name>");
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(name)) {
  console.error(`name は英小文字・数字・ハイフンだけにしてください: ${name}`);
  process.exit(1);
}
if (!existsSync(src)) {
  console.error(`画像が見つかりません: ${src}`);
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
const dir = join(root, "public/images/research");
const ext = extname(src).toLowerCase();
const MAX_WIDTH = 1440;

let outExt;
let width;
let height;
if (ext === ".gif") {
  outExt = ".gif";
  const out = join(dir, `${name}${outExt}`);
  copyFileSync(src, out);
  ({ width, height } = await sharp(src).metadata());
} else {
  outExt = ext === ".png" ? ".png" : ".jpg";
  const out = join(dir, `${name}${outExt}`);
  let img = sharp(src)
    .rotate() // スマホ写真の向き（EXIF）を反映する
    .resize({ width: MAX_WIDTH, withoutEnlargement: true });
  img =
    outExt === ".png"
      ? img.png({ compressionLevel: 9 })
      : img.flatten({ background: "#ffffff" }).jpeg({ quality: 85, mozjpeg: true });
  ({ width, height } = await img.toFile(out));
}

const file = `public/images/research/${name}${outExt}`;
const kb = Math.round(statSync(join(root, file)).size / 1024);
console.log(`保存しました: ${file}（${width}×${height}、${kb}KB）`);
if (kb > 1024) console.log("※ 1MB を超えています。ページが重くなるので、小さい画像がないか聞いてください。");
console.log(`image: { src: asset("/images/research/${name}${outExt}"), width: ${width}, height: ${height} },`);
