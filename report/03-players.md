# 開発者向け仕様書　サッカー選手管理

## データ構造

入口は `/players`。選手名、所属チーム、ポジション、背番号を一覧と詳細に表示する。

| データ項目 | 型 | 新規登録時の入力条件 |
|---|---|---|
| `id` | 数値 | 登録時の配列の長さ ＋ 1 |
| `name` | 文字列 | 選手名。必須 |
| `team` | 文字列 | 所属チーム。必須 |
| `position` | 文字列 | ポジション。必須 |
| `number` | 文字列 | 背番号。必須 |

## 画面と処理

[report.js](../report.js) の配列 `players` でデータを管理する。`{number}` は0から始まる配列の位置。最初の登録後は `/players/0` で詳細を表示できる。

| 操作 | メソッド | URL | 結果 |
|---|---|---|---|
| 一覧 | GET | `/players` | 一覧を表示 |
| 詳細 | GET | `/players/{number}` | 指定したデータの詳細を表示 |
| 新規登録画面 | GET | `/players/create` | `/public/players_new.html` に移動 |
| 登録 | POST | `/players` | 配列に追加し、一覧を表示 |
| 編集画面 | GET | `/players/edit/{number}` | 現在の値を入れたフォームを表示 |
| 更新 | POST | `/players/update/{number}` | 配列の該当データを更新し、一覧へ戻る |
| 削除 | GET | `/players/delete/{number}` | 配列から該当データを削除し、一覧へ戻る |

- [一覧](../views/players.ejs)で選手名をクリックすると[詳細](../views/players_detail.ejs)を表示する。
- 「新規登録」から[登録フォーム](../report-public/players_new.html)を開く。「登録」で入力内容を追加する。
- 詳細から[編集画面](../views/players_edit.ejs)を開き、例えば所属チームや背番号を変更する。「更新」で保存し、「一覧へ戻る」では変更を破棄する。
- 詳細の「削除」を押すと、確認画面を挟まずに対象の選手を削除する。

## 登録・更新・削除の仕組み

登録時に `players.length + 1` をIDとし、フォームの4項目と一緒に `push()` で配列に追加する。登録と更新の際には配列をターミナルに出力する。登録後は `res.render()` で一覧を表示する。削除後に追加するとIDが重複することがある。

更新では `players[req.params.number]` の各項目に `req.body` の値を直接代入する。削除では `players.splice(req.params.number, 1)` で1件取り除く。更新・削除後は `res.redirect()` で一覧に戻る。

第10回19ページと同じく、一覧の先頭から順にリンクの番号を付ける。詳細と編集では `req.params.number` を配列の添字に使う。削除すると後ろの行が前に詰まるため、番号は一覧を表示するたびに付け直す。

## 共通のページ遷移図

第5回4ページと第8回28ページの書き方で、3つのアプリに共通する操作を示す。図の `{resource}` は、サッカー選手管理では `players`、課題管理では `tasks`、好きな曲管理では `songs` を表す。`{number}` は0から始まる配列の位置。

```mermaid
stateDiagram-v2
    [*] --> L
    L : 一覧画面 GET /{resource}
    D : 詳細画面 GET /{resource}/{number}
    E : 編集画面 GET /{resource}/edit/{number}
    U : 更新処理 POST /{resource}/update/{number}
    C : 新規登録へ移動 GET /{resource}/create
    F : 新規登録画面 GET /public/{resource}_new.html
    S : 登録処理 POST /{resource}
    X : 削除処理 GET /{resource}/delete/{number}

    L --> D : 選手名・課題名・曲名をクリック
    D --> E : 編集
    E --> U : 更新
    U --> L : 一覧へ移動
    E --> L : 一覧へ戻る
    D --> L : 一覧へ戻る
    L --> C : 新規登録
    C --> F : 登録画面へ移動
    F --> S : 登録
    S --> L : 一覧を表示
    D --> X : 削除
    X --> L : 一覧へ移動
```

## 3システム共通の実装と設計理由

第10回18ページの図で削除の実行元は指定されていないため、内容を確認できる詳細画面に削除リンクを置いた。

第10回15・17ページで画面に渡す `id` は配列の位置を表す。途中の行を削除すると表示用IDから1を引いた値と配列の位置がずれるため、更新フォームの送信先にもこの `id` を使う。

---

ソースコードのURL　<https://github.com/Mochi17-bot/webpro_06>

[仕様書一覧](../README.md)
