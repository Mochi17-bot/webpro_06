# レポート用アプリの設計案

## 共通の方針

一覧から詳細を見られるアプリを3つ作る。各アプリでデータの一覧・詳細表示、追加、変更、削除を行う。データは変数に記録する。JavaScriptファイルの先頭には `"use strict";` を付ける。

### 共通のURLと操作

サッカー選手管理は `/players`、課題管理は `/tasks`、好きな曲管理は `/songs` を使う。3つのアプリでURLの形をそろえ、登録・更新・削除はPOSTで送信する。

| 操作 | メソッド | URL |
|---|---|---|
| 一覧を表示 | GET | `/{resource}` |
| 詳細を表示 | GET | `/{resource}/{number}` |
| 追加画面を表示 | GET | `/{resource}/create` |
| 登録 | POST | `/{resource}` |
| 変更画面を表示 | GET | `/{resource}/edit/{number}` |
| 更新 | POST | `/{resource}/update/{number}` |
| 削除 | POST | `/{resource}/delete/{number}` |

`{resource}` は `players`、`tasks`、`songs` のいずれか。登録・更新・削除の後は一覧へリダイレクトする。

URLには0から始まる配列の位置を使う。更新・削除はフォームから送ったIDとその位置にあるデータのIDが一致するときだけ行う。起動時は各アプリの配列を空にし、次のIDを1に設定する。IDは登録するたびに1増やす。削除しても残りのIDは変わらず、起動中は削除したIDを再利用しない。

### 3つのアプリ共通のページ遷移図

図の `{resource}` は、サッカー選手管理では `players`、課題管理では `tasks`、好きな曲管理では `songs` を表す。`{number}` は0から始まる配列の位置。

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
    X : 削除処理 POST /{resource}/delete/{number}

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

## 1. サッカー選手管理

選手を登録し、所属チームやポジションを一覧・詳細で確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | アプリごとに自動採番。削除後も再利用しない |
| name | 文字列 | 選手名 |
| team | 文字列 | 所属チーム |
| position | 文字列 | ポジション |
| number | 文字列 | 背番号 |

## 2. 課題管理

授業の課題を登録し、期限と進捗を一覧・詳細で確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | アプリごとに自動採番。削除後も再利用しない |
| title | 文字列 | 課題名 |
| subject | 文字列 | 授業名 |
| dueDate | 文字列 | 提出期限（例：12月10日） |
| status | 文字列 | 進捗（例：完了） |

## 3. 好きな曲管理

好きな曲を登録し、アーティストやアルバムを一覧・詳細で確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | アプリごとに自動採番。削除後も再利用しない |
| title | 文字列 | 曲名 |
| artist | 文字列 | アーティスト名 |
| album | 文字列 | アルバム名 |
| genre | 文字列 | ジャンル |
