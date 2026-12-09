# ShigersMahjong

React と C++ で開発するオンライン麻雀ゲームです。基本ルールはセガNET麻雀 MJ準拠を目指し、三麻・四麻と4種類の特殊モードを提供します。

## 開発状況

- `web/`: 対戦モードと卓設定を選ぶフロントエンドの初期実装
- `engine/`: ルール処理を担う C++ コアの初期実装
- `docs/rules.md`: 決定済みの仕様と、暫定採用したルール

オンライン対戦、Cloudflare へのデプロイ、実際の局進行は今後の実装です。現段階の画面はローカルの卓設定プレビューで、対局サーバーには接続しません。

## 開発

```sh
cd web
npm install
npm run dev
npm test
```

C++ コアのテスト:

```sh
make -C engine test
```
