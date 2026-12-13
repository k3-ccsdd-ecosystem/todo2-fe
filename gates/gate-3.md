# GATE-3: モック承認

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 入力記録（段階 3） | `docs/03-ui/inputs.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| デザイン指示書 | `docs/03-ui/design-brief.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| 画面仕様 | `docs/03-ui/screens/SCR-1.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| デザイン方針 | `docs/03-ui/design.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| デザイントークン | `docs/03-ui/design.dtcg.json` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| コンポーネント一覧 | `docs/03-ui/components.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| モックデータ | `docs/03-ui/mock-data/SCR-1.json` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| 評価結果 | `docs/03-ui/evaluation.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| データ要求一覧 | `docs/03-ui/data-requirements.md` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |
| 動くモック | `.` | bf4971fe054c62fd4d37570b1c72ec8864fa3af4 |

## 機械チェック結果

- 実行日時: 2026-12-13T19:23:31.550Z
- ツール: gate-checker 0.1.0
- 結果: 合格
- 生データ: `gates/gate-3.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 3-2 入力記録 | 合格 | なし |
| 3-3 デザイン指示書 | 合格 | なし |
| 3-3 画面仕様 | 合格 | なし |
| 3-3 デザイン方針 | 合格 | なし |
| 3-3 デザイントークン | 合格 | なし |
| 3-4 コンポーネント一覧 | 合格 | なし |
| 3-6 モックデータ | 合格 | なし |
| 3-8 評価結果 | 合格 | 警告 1 件（`docs/03-ui/evaluation.md:73`）: 見送った修正点「チェックボックスにチェックをつけて完了にした後に、元に戻せるようにしてください。完了のまま戻せないのであれば削除ボタンと役割がかぶるままです。」、Issue `https://github.com/k3-ccsdd-ecosystem/todo2-spec/issues/12` |
| 3-9 データ要求一覧 | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全 MVP 画面に画面仕様 | 合格 | なし |
| 全 MVP 受け入れ条件が画面仕様にある | 合格 | なし |
| 全 MVP 画面にコンポーネント | 合格 | なし |
| 全 MVP 画面にモックデータ | 合格 | なし |
| 全 MVP 受け入れ条件を評価 | 合格 | なし |
| 全 MVP 画面にデータ要求 | 合格 | なし |

### AI レビューの所見

指摘なし

## 人の判定

- 判定: Go
- 判定者: Claude の Fable セッション（所有者 kokko333 の事前承認（2026-12-13）にもとづく代行。所有者本人の判定ではない）
- 日付: 2026-12-14
- 条件: なし
- 理由: CST-5 の変更（https://github.com/k3-ccsdd-ecosystem/todo2-spec/issues/16）を届ける再判定。成果物の変更はなし（入力記録の更新だけ）。機械チェックは合格（警告 1 件は前回からの見送った修正点）、AI レビューの所見なし、PR の e2e は合格。Claude の Fable セッションが、所有者 kokko333 の事前承認（2026-12-13）にもとづいて代行した

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| 画面仕様 | `docs/03-ui/screens/` | 4-2 入力の固定 |
| データ要求一覧 | `docs/03-ui/data-requirements.md` | 4-2 入力の固定 |
| 入力記録（段階 3） | `docs/03-ui/inputs.md` | 4-2 入力の固定、6-4 E2E 試験 |
| 動くモック | `.` | 6-2 接続タスクの分解 |
