---
name: publish-site
description: 横窪研究室サイトの変更をコミットして公開（プレビューサイトに反映）する。お知らせ・メンバーなどを更新したあとに「公開して」「反映して」「プレビューに出して」と言われたときに使う。
---

# サイトの公開

## 大事なこと

- **`origin`（ankorobee/yokokubo-lab.github.io）の `main` には push しない。** 本番 www.yokokubo-lab.com がすぐ上書きされる。本番への公開の手順はリリースのときに決める（決まったらこのスキルを書き換える）。
- 今の公開先はプレビューサイトだけ：https://maasa323.github.io/yokokubo-lab-preview/ （remote 名 `preview`、検索エンジンには出ない）。
- 公開は、頼んだ人が「公開して」などと言ったときだけ。

## 手順

1. `git status` と `git diff --stat` で、変わっているのが今回頼まれたファイルだけか確かめる。関係のない変更が混ざっていたら、公開する前に聞く。
2. `npx tsc --noEmit` と `npx eslint <変えたファイル>` が通ること。
3. 今のブランチ（リリースまでは `renewal`）にコミットする。メッセージは日本語で、何を変えたか1行で（例：「お知らせ：IASDR 2025の発表を追加」）。
4. プレビューに push する：
   ```bash
   git push preview renewal:main
   ```
5. デプロイが終わるのを待つ（1〜2分）：
   ```bash
   gh run list --repo maasa323/yokokubo-lab-preview --limit 1
   gh run watch <run-id> --repo maasa323/yokokubo-lab-preview --exit-status
   ```
   失敗したら、ログ（`gh run view <run-id> --repo maasa323/yokokubo-lab-preview --log-failed`）を見て原因を伝える。失敗している間も、サイトは前の内容のまま。
6. 公開されたページ（例：`https://maasa323.github.io/yokokubo-lab-preview/news`）を開くか `curl` して、変えた文が出ていることを確かめる。
7. 確かめたページのURLを伝える。

## 取り消す

「さっきのを取り消して」と言われたら、そのコミットを `git revert <sha>` で打ち消し、手順 4〜7 を同じように行う。履歴を書き換える操作（`reset`・`push --force`）はしない。
