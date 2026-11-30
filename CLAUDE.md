@AGENTS.md

## サイトの更新（運用）

- お知らせ・メンバーの更新と公開は `.claude/skills/` のスキル（`update-news`・`update-members`・`publish-site`）の手順で行う。
- `origin`（ankorobee/yokokubo-lab.github.io）の `main` には push しない。本番 www.yokokubo-lab.com がすぐ上書きされる。今の公開先はプレビュー（`git push preview renewal:main`）だけ。
