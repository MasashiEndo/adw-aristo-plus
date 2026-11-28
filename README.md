html-template

## 必要条件

- NodeJS ( < v15)

## Setup

開発する際は、最初に下記コマンドを実行して必要なモジュールをインストールしてください

```
$ npm install
```

## ディレクトリ構造について

```
[ root ]
　┣ gulpfile.js ... gulpの設定ファイル
　┣ package-lock.json... インストールしたパッケージ情報ファイル
　┣ package.json... プロジェクト情報ファイル
　┣ [ node_modules ] ... モジュール一式
　┣ [ dist ] ... 納品時のパッケージ内容 
　┣ [ _imagemin ] ... 圧縮後の画像一式
　┗ [ src ] ... 開発中のソースコード
```

- ローカルサーバの立ち上げはphpも可。
- 納品フォルダは/dist/フォルダに圧縮した画像ファイルを差し替える必要がある。
- /dist/の編集は行わない。


## コマンドについて

```
npx gulp sass -> Sassのコンパイルタスク
npx gulp sass -> pugのコンパイルタスク
npx gulp imagemin -> 画像の圧縮・webpへの変換タスク
npx gulp browser -> ローカルサーバの起動タスク
npx gulp watch -> フォルダに変更があった時にブラウザを自動更新するタスク
npx gulp clean -> /dist/フォルダを削除するタスク
npx gulp copy-> /src/のファイルを/dist/にコピーするタスク
npx gulp clean-dist -> pugやsassなど納品時の不要ファイルの削除タスク
npx gulp ftp -> 納品フォルダ作成タスク
npx gulp -> ‘browser’, ‘pug’, ‘sass’’, ‘watch’をまとめて実行するタスク
```

