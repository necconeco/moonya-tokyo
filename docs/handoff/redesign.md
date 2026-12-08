# 引き継ぎ：redesign（サイト改修）

- 2026-12-08 にわこ：claude.ai で作った改修版（ブランチ moonya-redesign は 403 で push できず失われていた）を、プレビューのアーティファクト（https://claude.ai/artifact/32u1mAuMPTdPYP6QSAvK7F）の 7 ファイルから取り戻した。
- プレビュー用の止め（記録の return・帯）を外し、GA タグ（G-LHPDLNTX6K）と canonical を入れ直した。
- 足したもの：robots.txt、sitemap.xml、wrangler.jsonc（静的配信。出さないファイルは .assetsignore）。
- 確認：390px・1280px で診断→結果まで表示、JS エラーなし、GA とスプレッドシート送信が動く。
- 未：main への統合と本番反映（ごまの OK）、Cloudflare への移行。
