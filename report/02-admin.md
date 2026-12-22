# 管理者向け仕様書　3システム共通

## 起動方法

Node.js と npm を用意し、リポジトリのフォルダで次を実行する。

```sh
npm install
node report.js
```

提出用の [report.js](../report.js) を起動すると、3つのアプリを利用できる。登録画面のHTMLは `report-public/`、一覧・詳細・編集画面のEJSは `views/` にある。

授業用の [app5.js](../app5.js) もポート8080を使う。切り替えるときは起動中のサーバーを Control+C で停止してから、提出用は `node report.js`、授業用は `node app5.js` で起動する。

## 動作確認と停止

提出用サーバーは起動メッセージを表示しない。ブラウザで次のURLを開き、空の一覧と「新規登録」のリンクが表示されることを確認する。

- [サッカー選手管理](http://localhost:8080/players)
- [課題管理](http://localhost:8080/tasks)
- [好きな曲管理](http://localhost:8080/songs)

サーバーは起動したターミナルで Control+C を押すと停止する。

## データの管理

3つのアプリは1つのサーバーで動作する。データはアプリごとの配列に保存される。再起動すると全ての配列が空になり、各アプリのIDは1から始まる。授業用のローカル利用を想定しており、3つのアプリは同じ手順で操作でき、ログインは不要。

---

ソースコードのURL　<https://github.com/Mochi17-bot/webpro_06>

[仕様書一覧](../README.md)
