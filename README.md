# todo2-fe

簡易 ToDo アプリ（個人の利用者が、タスクの追加・完了・削除・一覧の 4 機能で自分 1 人分のタスクをブラウザから管理する）の fe リポジトリ。CCSDD エコシステム（Claude Code を前提にしたスペック駆動開発）の段階 3（UI 設計・モック）と段階 6（FE 接続・結合）の成果物、判定記録、コードを置く。[template-fe](https://github.com/k3-ccsdd-ecosystem/template-fe) から作り、[core](https://github.com/k3-ccsdd-ecosystem/core) の配布物（`.ccsdd/`、`.claude/`、`core.lock`）を持つ。入力の spec リポジトリは [todo2-spec](https://github.com/k3-ccsdd-ecosystem/todo2-spec)。

この README の構成:

1. 依存の導入、起動、段階の進め方
2. ディレクトリとファイル
3. CI と ruleset
4. core への追従
5. ライセンス

段階の進め方と判定は `.ccsdd/docs/` にある（段階ごとの小項目は [`stages/`](./.ccsdd/docs/stages/)、判定の流れと完了条件は [`gates.md`](./.ccsdd/docs/gates.md)、ID は [`ids.md`](./.ccsdd/docs/ids.md)）。コードの置き場、書き方、コマンド、BE と組み合わせる起動の形は [CLAUDE.md](./CLAUDE.md)（構成規約）。雛形で置いた暫定の決定（TF 系）は template-fe の [docs/decisions-local.md](https://github.com/k3-ccsdd-ecosystem/template-fe/blob/main/docs/decisions-local.md)。

## 1. 依存の導入、起動、段階の進め方

前提は git、gh（認証済み）、Node.js 24（24.15 以上）、Claude Code。

1. 依存と、E2E に使うブラウザ（Chromium）を入れる:

   ```bash
   npm ci
   npx playwright install chromium
   ```

2. ローカルで起動する。BE と組み合わせる形は [CLAUDE.md](./CLAUDE.md) の 6 節:

   ```bash
   npm run dev   # http://localhost:5173
   ```

3. 段階を進める。起動の前にローカルの main を最新にする:

   ```bash
   git switch main
   git pull --ff-only origin main
   bash .ccsdd/scripts/run-stage.sh 3 3-2 "k3-ccsdd-ecosystem/todo2-spec"
   ```

- 1: ブラウザは利用者ごとの置き場（Windows は `%LOCALAPPDATA%\ms-playwright`）に入る。Linux では、ブラウザが要るライブラリも `npx playwright install --with-deps chromium` で入れる（管理者の権限が要る）
- 3: 小項目の順序と引数は [`.ccsdd/docs/stages/stage-03.md`](./.ccsdd/docs/stages/stage-03.md#2-作業の進め方) の 2 節。`run-stage.sh` は作業ツリーの `.claude/` の設定と skill で起動する

## 2. ディレクトリとファイル

配置の意味は [core の README の「構成」](https://github.com/k3-ccsdd-ecosystem/core#構成)と、`CLAUDE.md` の 2 節にある。この表は変更のしかたを示す。

| パス | 中身 | 変更のしかた |
|---|---|---|
| `index.html`、`src/` | アプリのコード | 実装ループが足す |
| `e2e/steps/` | E2E のステップの定義 | 小項目 6-4 が作る |
| `docs/03-ui/`（`screens/`、`mock-data/` を含む） | 段階 3 の成果物 | skill が作る |
| `docs/06-integration/` | 段階 6 の成果物 | skill が作る |
| `gates/` | 判定記録と機械チェックの結果 | skill と判定者 |
| `.ccsdd/` | core の配布物、実行記録（`runs/`）、入力の取り出し先（`inputs/`） | 手で変えない |
| `.claude/` | AI 設定 | 手で変えない |
| `core.lock` | 配布元の core のコミットとファイルの hash | 手で変えない |
| `CLAUDE.md` | 構成規約 | 雛形に合わせる |
| `package.json`、`package-lock.json`、`tsconfig.json`、`biome.json`、`vite.config.ts`、`playwright.config.ts` | 依存とビルド・試験・lint の設定 | 雛形に合わせる |
| `scripts/` | E2E と API の型の生成のコマンド | 雛形に合わせる |
| `.github/workflows/` | CI | 雛形に合わせる |
| `.github/rulesets/` | ruleset の定義 | 雛形に合わせる |

- `.ccsdd/`、`.claude/`、`core.lock` は core から配る。CI が手の変更を検出する（3 節）。直したい点は core へ Issue か PR を出す
- `src/` の骨組みは、空の画面（`App.tsx`）、設定値（`config.ts`）、モックデータの状態の選択（`mock/`）
- `.gitignore` で、依存とビルド・E2E の出力、入力の取り出し先（`.ccsdd/inputs/`）、実行記録（`.ccsdd/runs/`）、秘密情報（`.env` 系）をコミットから外す
- 各ディレクトリの `.gitkeep` は、空のディレクトリを git に残すための空ファイル

## 3. CI と ruleset

| 名前 | 種類 | 内容 |
|---|---|---|
| `core-lock` | CI の job | 配布物と `core.lock` の一致 |
| `gate-check` | CI の job | 成果物と判定記録の検査 |
| `stage-issues` | CI の job | 段階の実装の Issue がすべて閉じている |
| `pr-body` | CI の job | 実装の PR の本文の検査 |
| `code-check` | CI の job | lint、型検査、単体試験、ビルド |
| `e2e` | CI の job | E2E |
| `close-issues` | CI の job | 既定のブランチ以外へマージした PR の、本文の `Closes #<番号>` の Issue を閉じる |
| `main` | ruleset | 削除・force push の禁止、PR 必須、必須チェック |
| `stage` | ruleset | `stage-*` と `issue-*` の force push の禁止 |

PR の種類（[`gates.md`](./.ccsdd/docs/gates.md) の 1 節）ごとに動く job:

| job | 実装の PR | 判定の PR | その他の PR | main への push |
|---|---|---|---|---|
| `core-lock` | ○ | ○ | ○ | ○ |
| `gate-check` | 判定記録がある段階 | 判定記録がある段階と n | 判定記録がある段階 | 判定記録がある段階 |
| `stage-issues` | — | ○ | — | — |
| `pr-body` | ○ | — | — | — |
| `code-check` | ○ | ○ | ○ | ○ |
| `e2e` | ○ | ○ | ○ | ○ |

- PR の種類: 実装の PR は `issue-<番号>` から、判定の PR は `stage-<n>` から、その他の PR（初期化の `init/todo2-fe`、core への追従など）はそれ以外のブランチから出る
- `core-lock`: `core.lock` の `commit` の core を取得し、その `scripts/sync-core.sh --check --type fe` で、`.ccsdd/` と `.claude/` の配布物（`runs/` と `inputs/` を除く）を `core.lock` と照合する
- `gate-check`: 判定記録 `gates/gate-<n>.md` がある段階と、判定の PR ならその段階 n で、`node .ccsdd/gate-checker/dist/gate-check.mjs --stage <n> --root . --record --no-write` を実行する。どちらも無ければ検査しない。入力記録の固定先は、認証情報なしで `https://github.com/<リポジトリ>.git` から取得する（TF19）
- `stage-issues`: ラベル `stage-<n>` の開いている Issue が 0 件であることを確かめる
- `pr-body`: Issue（`issue-<番号>` の番号）を `gh issue view` で読み、Issue のラベル `stage-<n>` の段階で `gate-check --pr-body --issue` を実行する。workflow `pr-body` にあり、PR の本文を編集したときも動く（TF20）
- `code-check`: `npm ci` の後に `npm run lint`、`npm run typecheck`、`npm test`、`npm run build` を実行する
- `e2e`: `docs/06-integration/inputs.md` と `e2e/steps/` のステップの定義（`.ts`）がそろうと、Chromium を入れて `npm run e2e` を実行する。そろうまでは実行せずに合格になる。`npm run e2e` は入力記録の固定先を取り出し、取り出せなければ、または MVP のストーリーの `.feature` か be が無ければ不合格になる（TF10、TF22）
- `close-issues`: 実装の PR（`issue-<n>` → `stage-<n>`）のマージで、本文の closing keywords（`Closes #<番号>` など）の Issue を閉じる。GitHub は既定のブランチ以外へのマージでは closing keywords で Issue を閉じない（TF13）
- 判定の PR（`stage-<n>` → main）は、判定者が判定記録の「人の判定」を書くまで `gate-check` が不合格になる。書いて CI が合格したら、判定者がマージする
- ruleset `main` の必須チェックは、PR で動く job のすべて（`core-lock`、`gate-check`、`stage-issues`、`pr-body`、`code-check`、`e2e`）。条件に当たらずに動かなかった job（skipped）は、GitHub が合格として扱う。承認の件数は 0（TF14）
- `stage-<n>` への実装の PR には必須チェックを置かない（作業ブランチには skill が直接 push する）。人が CI の合格を確かめてからマージし、判定の PR で同じ検査が必須になる
- `stage-<n>` と `issue-<n>` はマージ後に GitHub の自動削除（`delete_branch_on_merge`）で消える。ruleset `stage` は削除を禁止しない

## 4. core への追従

core を更新したら、このリポジトリに配り直す。手順は [template-fe の README の「core への追従」](https://github.com/k3-ccsdd-ecosystem/template-fe#4-core-への追従)。

## 5. ライセンス

LICENSE を置かない（全権利保留）。

