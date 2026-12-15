# GATE-6: 結合完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 入力記録（段階 3） | `docs/03-ui/inputs.md` | 6c216259026b8f87345c9f228444b9166952d794 |
| 入力記録（段階 6） | `docs/06-integration/inputs.md` | 6c216259026b8f87345c9f228444b9166952d794 |
| API の型 | `src/api/schema.d.ts` | 6c216259026b8f87345c9f228444b9166952d794 |
| E2E 結果 | `docs/06-integration/e2e-results.md` | 6c216259026b8f87345c9f228444b9166952d794 |
| E2E のステップの定義 | `e2e/steps/` | 6c216259026b8f87345c9f228444b9166952d794 |
| 接続済み FE | `src/` | 6c216259026b8f87345c9f228444b9166952d794 |

## 機械チェック結果

- 実行日時: 2026-12-15T07:29:38.263Z
- ツール: gate-checker 0.1.0
- 結果: 不合格
- 生データ: `gates/gate-6.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 3-2 入力記録 | 合格 | なし |
| 6-1 入力記録 | 合格 | なし |
| 6-3 API の型 | 不合格 | `src/api/schema.d.ts` の生成元「`k3-ccsdd-ecosystem/todo2-be 5e6ef1f08f25cd5c966f6d71c70baf2d415d2fb0 docs/04-api/openapi.yaml`」が、入力記録の「4-5 openapi.yaml」の行「`k3-ccsdd-ecosystem/todo2-be ee0848b87e2ad031c1d866e4ad829e095fb50a6c docs/04-api/openapi.yaml`」と違う。生成物を作り直す |
| 6-4 E2E 結果 | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全 MVP 受け入れ条件に E2E | 合格 | なし |

### AI レビューの所見

- 重大度: 低
  - 場所: `docs/06-integration/e2e-results.md`（結果の表、23〜31 行）
  - 反する規則・入力・影響: 判定と次の段階への影響はなし（体裁のみ）。ID の形式・重複・参照の機械チェックには反しない
  - 場所で確かめた事実: 結果の表の `ID` 列が `E2E-1, E2E-2, E2E-3, E2E-4, E2E-9, E2E-5, E2E-6, E2E-7, E2E-8` の順で、`E2E-9`（US-2-AC3）が `E2E-4` と `E2E-5` の間に置かれている。受け入れ条件（US 順）で並べたため ID が前後しているが、重複・欠番はなく、各 ID の定義は 1 行

## 人の判定

- 判定: {{Go / 条件付き Go / 保留 / No-Go}}
- 判定者: {{GitHub アカウント}}
- 日付: {{YYYY-MM-DD}}
- 条件: {{条件付き Go の条件、なければ「なし」}}
- 理由: {{判定の理由}}

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| ローカルで動く FE + BE（fe の実装済みコード） | `.` | 段階 7 |
| 入力記録（段階 6。結合した be のコミット） | `docs/06-integration/inputs.md` | 段階 7 |
| E2E 結果 | `docs/06-integration/e2e-results.md` | 段階 10 |
