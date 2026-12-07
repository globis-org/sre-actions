# Changelog

## [v1.5.1](https://github.com/globis-org/sre-actions/compare/v1.5.0...v1.5.1) - 2026-12-07

- chore(deps): update jdx/mise-action action to v5.2.4 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/181
- chore(deps): update jdx/mise-action action to v5.2.5 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/184
- feat(pr-context): レビューを待たずにマージされる PR かを auto-merge として出力する by @yukin01 in https://github.com/globis-org/sre-actions/pull/187
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/185
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/180
- fix(deps): update dependency minimatch to v11 [security] by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/188

## [v1.5.0](https://github.com/globis-org/sre-actions/compare/v1.4.1...v1.5.0) - 2026-11-02

- modify(pr-context): forget を一覧に載せ、解釈できない変更は incomplete にし、コメントできる行の一覧を書き出す by @yukin01 in https://github.com/globis-org/sre-actions/pull/173
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/168
- chore(deps): update dependency @types/node to v26 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/176
- fix(skill-frontmatter-linter): README の TOML 例を oxfmt 0.74 の整形に合わせる by @yukin01 in https://github.com/globis-org/sre-actions/pull/177
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/169

## [v1.4.1](https://github.com/globis-org/sre-actions/compare/v1.4.0...v1.4.1) - 2026-10-20

- feat(pr-context): plan の詳細ファイルを plan-details.md にそろえ、HCP Terraform でも属性の差分を出す by @yukin01 in https://github.com/globis-org/sre-actions/pull/171

## [v1.4.0](https://github.com/globis-org/sre-actions/compare/v1.3.0...v1.4.0) - 2026-10-19

- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/165
- fix(wait-for-commit-statuses, pr-context): 同じ commit で Atlantis の plan が重なったときに途中で完了と判定しない by @yukin01 in https://github.com/globis-org/sre-actions/pull/166
- feat(pr-context): HCP Terraform の plan 結果を収集できるようにした by @yukin01 in https://github.com/globis-org/sre-actions/pull/170

## [v1.3.0](https://github.com/globis-org/sre-actions/compare/v1.2.3...v1.3.0) - 2026-10-14

- fix(pr-context): plan 失敗の理由を Terraform の診断行から取る by @yukin01 in https://github.com/globis-org/sre-actions/pull/161
- feat(pr-context): plan コメントの原文の代わりに project ごとの最新の plan を書き出す by @yukin01 in https://github.com/globis-org/sre-actions/pull/162
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/163

## [v1.2.3](https://github.com/globis-org/sre-actions/compare/v1.2.2...v1.2.3) - 2026-10-13

- chore(deps): update songmu/tagpr action to v1.21.0 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/155
- chore(deps): update songmu/tagpr action to v1.21.1 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/157
- feat(pr-context): AI レビュー向けに PR 情報と Terraform plan の結果を決定的に集める action を追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/159
- chore(deps): update jdx/mise-action action to v5 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/158
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/154

## [v1.2.2](https://github.com/globis-org/sre-actions/compare/v1.2.1...v1.2.2) - 2026-09-15

- modify(hcp-terraform-plan): 対応イベントを明確にし、merge_group と判定に影響しない review を扱う by @yukin01 in https://github.com/globis-org/sre-actions/pull/152
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/146

## [v1.2.1](https://github.com/globis-org/sre-actions/compare/v1.2...v1.2.1) - 2026-09-14

- chore(hcp-terraform-plan): dist を追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/150

## [v1.2.0](https://github.com/globis-org/sre-actions/compare/v1.1.1...v1.2.0) - 2026-09-14

- feat(hcp-terraform-plan): HCP Terraform の speculative plan を PR に集約する action を追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/147
- chore(deps): update pnpm/action-setup action to v6.1.0 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/148

## [v1.1.1](https://github.com/globis-org/sre-actions/compare/v1.1...v1.1.1) - 2026-09-11

- chore: disable e2e deployment tracking and add explicit minimumReleaseAge by @yukin01 in https://github.com/globis-org/sre-actions/pull/137
- bugfix(codeowners-validator): オーナー承認の判定をファイル単位に修正 by @reiichii in https://github.com/globis-org/sre-actions/pull/140
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/133
- chore(deps): update pnpm to v12 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/139
- bugfix(codeowners-validator): 承認判定の fail-open と API の取りこぼしを修正 by @yukin01 in https://github.com/globis-org/sre-actions/pull/143
- chore(deps): update songmu/tagpr action to v1.20.3 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/144
- refactor: テストランナーを vitest に、YAML パーサーを yaml に移行 by @yukin01 in https://github.com/globis-org/sre-actions/pull/145
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/134

## [v1.1.0](https://github.com/globis-org/sre-actions/compare/v1.0.4...v1.1.0) - 2026-08-10

- chore(deps): update dorny/paths-filter action to v4.0.2 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/120
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/124
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/121
- chore(deps): update jdx/mise-action action to v4.2.3 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/128
- chore(deps): update jdx/mise-action action to v4.2.4 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/131
- feat: skill-frontmatter-linter を追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/130
- chore(deps): update actions/setup-node action to v7 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/125
- chore(deps): merge Renovate PRs #126, #127, #129 by @yukin01 in https://github.com/globis-org/sre-actions/pull/132

## [v1.0.4](https://github.com/globis-org/sre-actions/compare/v1.0.3...v1.0.4) - 2026-07-09

- chore: TypeScript 7・oxlint・oxfmt へ移行 by @yukin01 in https://github.com/globis-org/sre-actions/pull/117
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/104
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/102
- chore(deps): update github-actions (major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/111
- chore: 依存パッケージの一括更新と codeowners-validator テスト追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/119

## [v1.0.3](https://github.com/globis-org/sre-actions/compare/v1.0.2...v1.0.3) - 2026-01-14
- docs: update README and improve Renovate configuration by @yukin01 in https://github.com/globis-org/sre-actions/pull/87
- fix(deps): update npm dependencies (non-major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/91
- chore(deps): update dependency globals to v17 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/92
- fix(deps): update dependency @actions/core to v2 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/93
- fix(deps): update dependency @actions/exec to v2 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/94
- fix(deps): update dependency @actions/github to v6 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/95
- fix(deps): update dependency @slack/web-api to v7 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/96
- fix(deps): update dependency js-yaml to v4.1.1 [security] by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/89
- fix(deps): update dependency zod to v3.22.3 [security] by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/90
- fix(deps): update dependency zod to v3.25.76 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/97
- fix(deps): update dependency zod to v4 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/99
- chore(renovate): pin dependency versions and add GitHub App auth to tagpr by @yukin01 in https://github.com/globis-org/sre-actions/pull/100
- fix(deps): pin dependencies by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/101
- chore: engines.node の Renovate 自動更新を無効化 by @yukin01 in https://github.com/globis-org/sre-actions/pull/103

## [v1.0.2](https://github.com/globis-org/sre-actions/compare/v1.0.1...v1.0.2) - 2026-01-13
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/82
- feat: tagpr PR作成時にactionsをビルドする by @yukin01 in https://github.com/globis-org/sre-actions/pull/81
- 不要なワークフローの削除と依存関係の更新 by @yukin01 in https://github.com/globis-org/sre-actions/pull/84
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/85
- tagprをv1.11.1にアップデートして.github/release.yamlの認識問題を修正 by @yukin01 in https://github.com/globis-org/sre-actions/pull/86

## [v1.0.1](https://github.com/globis-org/sre-actions/compare/v1.0.0...v1.0.1) - 2026-01-09
- feat: migrate node20 to node24 by @yukin01 in https://github.com/globis-org/sre-actions/pull/78
- feat: add tagpr action by @yukin01 in https://github.com/globis-org/sre-actions/pull/79

## [v1.0.0](https://github.com/globis-org/sre-actions/commits/v1.0.0) - 2026-01-07
- Develop by @yukin01 in https://github.com/globis-org/sre-actions/pull/2
- Create LICENSE by @yukin01 in https://github.com/globis-org/sre-actions/pull/3
- feat: migrate deploybot action from private repo by @yukin01 in https://github.com/globis-org/sre-actions/pull/4
- feat: add docker-image-tag action by @yukin01 in https://github.com/globis-org/sre-actions/pull/5
- Add run-codebuild composite action by @yukin01 in https://github.com/globis-org/sre-actions/pull/6
- docker build 用の composite action 追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/7
- fix: update expression to evaluate job status by @yukin01 in https://github.com/globis-org/sre-actions/pull/8
- chore(deploybot): change default input by @yukin01 in https://github.com/globis-org/sre-actions/pull/9
- refactor: prepare for empty parameter by @yukin01 in https://github.com/globis-org/sre-actions/pull/10
- feat: add aws-ssm-parameter action by @yukin01 in https://github.com/globis-org/sre-actions/pull/11
- Update deploybot (Deprecated 対応) by @chroju in https://github.com/globis-org/sre-actions/pull/12
- Update docker-image-tag action by @yukin01 in https://github.com/globis-org/sre-actions/pull/13
- feat: add release workflow by @yukin01 in https://github.com/globis-org/sre-actions/pull/14
- chore: udpate ci by @yukin01 in https://github.com/globis-org/sre-actions/pull/15
- refactor: README.md 整備と使っていない action の削除 by @yukin01 in https://github.com/globis-org/sre-actions/pull/16
- refactor: CI 上でビルド結果をコミットする by @yukin01 in https://github.com/globis-org/sre-actions/pull/17
- GitHub Actions を自動更新する by @yukin01 in https://github.com/globis-org/sre-actions/pull/18
- Configure Renovate - abandoned by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/1
- chore(deps): pin dependencies by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/22
- chore(deps): update actions/checkout action to v3.5.2 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/23
- feat: add lint-manifests action by @yukin01 in https://github.com/globis-org/sre-actions/pull/24
- chore(deps): pin dependencies by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/26
- feat: update kube-score options by @yukin01 in https://github.com/globis-org/sre-actions/pull/27
- refactor: lint の結果を job summary で通知するように変更 by @yukin01 in https://github.com/globis-org/sre-actions/pull/29
- lint-manifests アクションで pluto を実行する by @yukin01 in https://github.com/globis-org/sre-actions/pull/30
- chore(deps): update asdf-vm/actions action to v2.2.0 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/31
- feat: add manifest-analyzer action by @yukin01 in https://github.com/globis-org/sre-actions/pull/34
- del: 使わなくなった action を削除する by @yukin01 in https://github.com/globis-org/sre-actions/pull/35
- chore(deps): update github-actions (major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/33
- chore: manifest-analyzer に関するドキュメントを追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/36
- deprecatedになってたのでnode versionを上げる by @imaharu in https://github.com/globis-org/sre-actions/pull/38
- chore: コミットハッシュで指定を促すようにREADME修正 by @imaharu in https://github.com/globis-org/sre-actions/pull/39
- chore: update tool versions by @yukin01 in https://github.com/globis-org/sre-actions/pull/40
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/37
- feat(workflow): add new reusable workflow for terraform lock file by @yukin01 in https://github.com/globis-org/sre-actions/pull/42
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/41
- feat: add terraform-lockfile-checker action by @yukin01 in https://github.com/globis-org/sre-actions/pull/43
- fix: grep を使って除外パターンを可変にする by @yukin01 in https://github.com/globis-org/sre-actions/pull/44
- refactor: paths-filter を tj-action/changed-files に置き換える by @yukin01 in https://github.com/globis-org/sre-actions/pull/45
- feat: add codeowners validator action by @yukin01 in https://github.com/globis-org/sre-actions/pull/47
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/46
- chore(deps): update tj-actions/changed-files action to v45.0.4 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/48
- chore(deps): update tj-actions/changed-files action to v45.0.5 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/50
- chore(deps): update tj-actions/changed-files action to v45.0.6 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/51
- Update README.md by @yukin01 in https://github.com/globis-org/sre-actions/pull/54
- chore(deps): update tj-actions/changed-files action to v46 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/53
- chore(deps): update actions/setup-node action to v4.4.0 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/52
- feat: eslint v9 の flat config に移行する by @yukin01 in https://github.com/globis-org/sre-actions/pull/55
- feat: manifest-analyzerの解析結果をartifactに保存する機能を追加 by @yukin01 in https://github.com/globis-org/sre-actions/pull/58
- feat: Add GitHub Pull Request template and standardize action files by @yukin01 in https://github.com/globis-org/sre-actions/pull/59
- chore(deps): update actions/upload-artifact digest to ea165f8 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/60
- feat: manifest-analyzerをasdfからmiseに移行し外部設定ファイルを使用 by @yukin01 in https://github.com/globis-org/sre-actions/pull/61
- chore(deps): pin jdx/mise-action action to 5cb1df6 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/63
- chore(deps): update jdx/mise-action action to v2.4.0 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/64
- chore(deps): update jdx/mise-action action to v2.4.2 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/65
- chore(deps): update jdx/mise-action action to v2.4.4 by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/66
- feat: wait-for-atlantis action を composite action として追加する by @yukin01 in https://github.com/globis-org/sre-actions/pull/69
- fix: core.getOutput を変数による状態管理に修正 by @yukin01 in https://github.com/globis-org/sre-actions/pull/70
- feat: add wait-for-commit-statuses action by @yukin01 in https://github.com/globis-org/sre-actions/pull/71
- fix: テンプレートリテラルを使って複数行の input に対応する by @yukin01 in https://github.com/globis-org/sre-actions/pull/72
- feat: CODEOWNERS Validatorでレビューをページネーション対応 by @matchan26 in https://github.com/globis-org/sre-actions/pull/73
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/67
- fix(aws-ssm-parameters): batch GetParameters requests to handle >10 params by @reiichii in https://github.com/globis-org/sre-actions/pull/75
- refactor: yarn から pnpm に移行 by @yukin01 in https://github.com/globis-org/sre-actions/pull/76
- chore(deps): update github-actions by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/74
- chore(deps): update github-actions (major) by @renovate[bot] in https://github.com/globis-org/sre-actions/pull/68
- refactor: バンドルツールを ncc から esbuild に移行 by @yukin01 in https://github.com/globis-org/sre-actions/pull/77
