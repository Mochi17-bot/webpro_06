# 開発者向け仕様書　サッカー選手管理

## データ構造

入口は `/players`。選手名、所属チーム、ポジション、背番号を一覧と詳細に表示する。

| データ項目 | 型 | 入力条件 |
|---|---|---|
| `id` | 数値 | 自動採番。起動中は削除後も再利用しない |
| `name` | 文字列 | 選手名。必須 |
| `team` | 文字列 | 所属チーム。必須 |
| `position` | 文字列 | ポジション。必須 |
| `number` | 文字列 | 背番号。必須 |

## 画面と処理

[report.js](../report.js) の配列 `players` でデータを管理する。`{id}` は一覧に表示する選手のID。最初の登録後は `/players/1` で詳細を表示できる。

| 操作 | メソッド | URL | 結果 |
|---|---|---|---|
| 一覧 | GET | `/players` | 一覧を表示 |
| 詳細 | GET | `/players/{id}` | 指定したデータの詳細を表示 |
| 新規登録画面 | GET | `/players/create` | `/public/players_new.html` に移動 |
| 登録 | POST | `/players` | 配列に追加し、一覧へリダイレクト |
| 編集画面 | GET | `/players/edit/{id}` | 現在の値を入れたフォームを表示 |
| 更新 | POST | `/players/update/{id}` | 配列の該当データを更新し、一覧へ戻る |
| 削除 | POST | `/players/delete/{id}` | 配列から該当データを削除し、一覧へ戻る |

- [一覧](../views/players.ejs)で選手名をクリックすると[詳細](../views/players_detail.ejs)を表示する。
- 「新規登録」から[登録フォーム](../report-public/players_new.html)を開く。「登録」で入力内容を追加し、「一覧へ戻る」では登録せずに戻る。
- 詳細から[編集画面](../views/players_edit.ejs)を開き、例えば所属チームや背番号を変更する。「更新」で保存し、「詳細に戻る」では変更を破棄する。
- 詳細の「削除」を押すと、確認画面を挟まずに対象の選手を削除する。

## 登録・更新・削除の仕組み

起動時は配列 `players` を空にし、`nextPlayerId` を1に設定する。登録時はこのIDと `req.body` の各項目を `push()` で追加し、`nextPlayerId` を1増やす。削除しても起動中はIDを再利用しない。必須入力はフォームの `required` で指定する。

京葉線の `keiyo2` と同様に、`findRows(players, req.params.id)` で対象の位置を調べる。関数はURLのIDを `Number()` で数値に変換し、IDが一致した行の位置を配列 `matches` に入れて返す。

一致する行が1件のとき、詳細画面と編集画面には `players[matches[0]]` を渡す。更新では `number` に `matches[0]` を代入し、`players[number].name = req.body.name` のように4項目を直接書き換える。削除では `players.splice(matches[0], 1)` で1件取り除く。一致する行が1件でない場合は何も変更せず一覧に戻る。

## 共通のページ遷移図

第5回4ページと第8回28ページの書き方で、3つのアプリに共通する操作を示す。図の `{resource}` は、サッカー選手管理では `players`、課題管理では `tasks`、好きな曲管理では `songs` を表す。`{id}` は一覧に表示するID。

```mermaid
stateDiagram-v2
    [*] --> L
    L : 一覧画面 GET /{resource}
    D : 詳細画面 GET /{resource}/{id}
    E : 編集画面 GET /{resource}/edit/{id}
    U : 更新処理 POST /{resource}/update/{id}
    C : 新規登録へ移動 GET /{resource}/create
    F : 新規登録画面 GET /public/{resource}_new.html
    S : 登録処理 POST /{resource}
    X : 削除処理 POST /{resource}/delete/{id}

    L --> D : 選手名・課題名・曲名をクリック
    D --> E : 編集
    E --> U : 更新
    U --> L : 一覧へ移動
    E --> D : 詳細に戻る
    D --> L : 一覧へ戻る
    L --> C : 新規登録
    C --> F : 登録画面へ移動
    F --> S : 登録
    F --> L : 一覧へ戻る
    S --> L : 一覧へリダイレクト
    D --> X : 削除
    X --> L : 一覧へ移動
```

## 3システム共通の実装と設計理由

削除で配列の位置が変わっても同じデータを編集できるよう、詳細・編集・更新・削除のURLには各データのIDを使う。削除は対象を確認できる詳細画面から行い、URLを開くだけで削除されないようPOSTで送信する。

登録・更新・削除の後は `res.redirect()` で一覧に戻る。登録後に一覧を再読み込みしても、同じ内容は再登録されない。

---

ソースコードのURL　<https://github.com/Mochi17-bot/webpro_06>

[仕様書一覧](../README.md)
