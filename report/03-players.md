# 開発者向け仕様書　サッカー選手管理

## 概要

選手ごとに所属チーム、ポジション、背番号を記録し、移籍や背番号の変更を反映する。一覧の入口は `/players` で、選手名から1件ずつ詳細を開く。追加・編集・削除の手順は3システムで共通とする。

## データ構造

[report.js](../report.js) の配列 `players` に1件ずつオブジェクトを格納する。起動時は空の配列で、サーバーを停止すると内容は消える。

| データ項目 | 型 | 新規登録時の入力条件 |
|---|---|---|
| `id` | 数値 | 登録時の配列の長さ ＋ 1 |
| `name` | 文字列 | 選手名。必須 |
| `team` | 文字列 | 所属チーム。必須 |
| `position` | 文字列 | ポジション。必須 |
| `number` | 文字列 | 背番号。必須 |

入力項目の `number` は背番号を表す文字列で、URLに使う配列の位置とは別に扱う。表の必須・任意は新規登録フォームの条件で、編集フォームには必須入力の指定がない。

## ページ構造

| 画面 | ファイル | 操作 |
|---|---|---|
| 一覧 | [players.ejs](../views/players.ejs) | 選手名で詳細を開く。「追加」で追加画面を開く。 |
| 詳細 | [players_detail.ejs](../views/players_detail.ejs) | 「編集」「削除」「選手一覧に戻る」を選ぶ。 |
| 新規登録 | [players_new.html](../report-public/players_new.html) | 4項目の入力欄があり、「登録」で追加する。 |
| 編集 | [players_edit.ejs](../views/players_edit.ejs) | 「登録」で変更を保存する。「選手一覧に戻る」で変更を破棄する。 |

## 共通のページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 選手名・課題名・曲名をクリック
    一覧表示 --> 新規登録画面: 追加
    新規登録画面 --> 登録処理: 登録
    登録処理 --> 一覧表示: 追加後の一覧を表示
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 登録
    更新処理 --> 一覧表示: 一覧へ移動
    詳細表示 --> 削除処理: 削除
    削除処理 --> 一覧表示: 一覧へ移動
    詳細表示 --> 一覧表示: 一覧に戻る
    編集画面 --> 一覧表示: 一覧に戻る
```

## HTTPメソッドとリソース名一覧

`{number}` は0から始まる配列の位置を表す。最初の1件の表示用IDは1で、詳細のURLは `/players/0` となる。

| 操作 | HTTPメソッド | リソース名 |
|---|---|---|
| 一覧表示 | GET | `/players` |
| 詳細表示 | GET | `/players/{number}` |
| 新規登録への移動 | GET | `/players/create` |
| 新規登録画面の表示 | GET | `/public/players_new.html` |
| 登録 | POST | `/players` |
| 編集画面の表示 | GET | `/players/edit/{number}` |
| 更新 | POST | `/players/update/{number}` |
| 削除 | GET | `/players/delete/{number}` |

## リソース名ごとの機能の詳細

### 一覧表示と詳細表示

`GET /players` は配列の順に表示用ID、所属チーム、選手名を表に並べる。選手名のリンクには先頭から0、1、2の順で番号を付ける。`GET /players/{number}` は `players[req.params.number]` を詳細画面に渡し、選手名、所属チーム、ポジション、背番号を表示する。

### 新規登録

`GET /players/create` は `/public/players_new.html` に転送する。ブラウザは転送先をGETで取得し、空のフォームを表示する。入力欄の右に、上から順に「選手名」「所属チーム」「ポジション」「背番号」と表示する。

`POST /players` は `players.length + 1` を表示用IDとし、`req.body` から受け取った4項目と一緒に `push()` で配列の末尾に追加する。`res.render()` で追加後の一覧を表示するため、フォームを再送信すると同じ内容が再び登録される。

### 編集と更新

`GET /players/edit/{number}` は指定位置のデータをフォームの初期値にする。`POST /players/update/{number}` は `players[req.params.number]` の4項目に `req.body` の値を直接代入する。表示用IDは変更せず、`res.redirect()` で `/players` に戻り、更新後の一覧を表示する。登録時と更新時には配列をターミナルに出力する。

### 削除

`GET /players/delete/{number}` は `players.splice(req.params.number, 1)` で1件を取り除く。`res.redirect()` で `/players` に戻り、削除後の一覧を表示する。

## 表示用IDと配列の位置

途中のデータを削除してから追加すると、件数から決める表示用IDが重複することがある。詳細画面と編集画面に渡す `id` には配列の位置を使い、編集・更新・削除のURLを組み立てる。削除すると後ろのデータの位置が変わるので、古い画面から操作すると別のデータを変更・削除するおそれがある。

---

ソースコードのURL　<https://github.com/Mochi17-bot/webpro_06>

[仕様書一覧](../README.md)
