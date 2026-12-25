# レポート用アプリの設計案

## 共通の方針

一覧から詳細を見られるアプリを3つ作る。各アプリでデータの一覧・詳細表示、追加、変更、削除を行う。データは変数に記録する。JavaScriptファイルの先頭には `"use strict";` を付ける。

### 共通のURLと操作

サッカー選手管理は `/players`、課題管理は `/tasks`、好きな曲管理は `/songs` を使う。3つのアプリでURLの形をそろえ、登録・更新はPOST、削除はGETで行う。

| 操作 | メソッド | URL |
|---|---|---|
| 一覧を表示 | GET | `/{resource}` |
| 詳細を表示 | GET | `/{resource}/{number}` |
| 追加画面を表示 | GET | `/{resource}/create` |
| 登録 | POST | `/{resource}` |
| 変更画面を表示 | GET | `/{resource}/edit/{number}` |
| 更新 | POST | `/{resource}/update/{number}` |
| 削除 | GET | `/{resource}/delete/{number}` |

`{resource}` は `players`、`tasks`、`songs` のいずれか。登録・更新・削除の後は一覧を表示する。

URLには0から始まる配列の位置を使う。登録時のIDは配列の長さに1を足した値とする。削除後にIDが重複することがある。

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
    X : 削除処理 GET /{resource}/delete/{number}

    L --> D : 選手名・課題名・曲名をクリック
    D --> E : 編集
    E --> U : 登録
    U --> L : 一覧へ移動
    E --> L : 選手一覧に戻る／課題一覧に戻る／曲一覧に戻る
    D --> L : 選手一覧に戻る／課題一覧に戻る／曲一覧に戻る
    L --> C : 追加
    C --> F : 登録画面へ移動
    F --> S : 登録
    S --> L : 一覧を表示
    D --> X : 削除
    X --> L : 一覧へ移動
```

## 1. サッカー選手管理

選手を登録し、一覧で所属チームと選手名を、詳細でポジションや背番号を確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | 登録時の配列の長さ ＋ 1 |
| name | 文字列 | 選手名 |
| team | 文字列 | 所属チーム |
| position | 文字列 | ポジション |
| number | 文字列 | 背番号 |

## 2. 課題管理

授業の課題を登録し、一覧で授業名と課題名を、詳細で期限や進捗を確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | 登録時の配列の長さ ＋ 1 |
| title | 文字列 | 課題名 |
| subject | 文字列 | 授業名 |
| dueDate | 文字列 | 提出期限（例：12月10日） |
| status | 文字列 | 進捗（例：完了） |

## 3. 好きな曲管理

好きな曲を登録し、一覧でアーティスト名と曲名を、詳細でアルバム名やジャンルを確認する。

### データ項目

| 項目 | 型 | 内容 |
|---|---|---|
| id | 数値 | 登録時の配列の長さ ＋ 1 |
| title | 文字列 | 曲名 |
| artist | 文字列 | アーティスト名 |
| album | 文字列 | アルバム名 |
| genre | 文字列 | ジャンル |
