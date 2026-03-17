# 1PassPrint

1Password Web UI のオーバーフローメニューに「印刷」を追加し、
表示中のアイテムだけをきれいに 1 ページで印刷できる Chrome 拡張機能です。

## 機能

- オーバーフローメニュー（︙）に **印刷** メニューを自動追加
- アイテム詳細のみを抽出し、ヘッダー・サイドバーを除いた 1 ページ印刷
- パスワードが非表示（●●●）のまま印刷しようとすると警告ダイアログを表示
- 日本語 / 英語の自動切り替え（1Password の UI 言語を検出）

## インストール

### Chrome Web Store から（公開後）

> ストア公開後にリンクを追加予定

### 開発者向けローカルインストール

1. このリポジトリをクローン

```bash
git clone https://github.com/<your-username>/1PassPrint.git
```

2. Chrome で `chrome://extensions/` を開く
3. 右上の **デベロッパーモード** を有効にする
4. **パッケージ化されていない拡張機能を読み込む** をクリック
5. クローンしたフォルダを選択

## 使い方

1. [my.1password.com](https://my.1password.com) でアイテムを開く
2. 右上の **︙**（その他のオプション）をクリック
3. メニュー末尾の **印刷** をクリック
4. ブラウザの印刷ダイアログが表示されるので、印刷または PDF 保存

> パスワードを印刷結果に含めたい場合は、先にパスワードの目のアイコンを
> クリックして表示状態にしてください。

## 開発

### 前提条件

- Node.js 18+

### セットアップ

```bash
npm install
```

### テスト

```bash
npm test
```

## ファイル構成

```
1PassPrint/
├── manifest.json          # Chrome 拡張マニフェスト (Manifest V3)
├── src/
│   ├── selectors.js       # DOM セレクタ定義・検索
│   ├── i18n.js            # 日英多言語対応
│   ├── passwordCheck.js   # パスワード表示チェック・警告ダイアログ
│   ├── printAction.js     # 印刷実行ロジック
│   ├── menuInjector.js    # メニューアイテム挿入・ホバー効果
│   ├── observer.js        # MutationObserver でメニュー出現を検知
│   ├── main.js            # エントリーポイント
│   └── print.css          # 印刷用スタイルシート
├── test/                  # Jest ユニットテスト
├── icons/                 # 拡張機能アイコン (16/48/128px)
├── store/                 # Chrome Web Store 申請用リソース
└── LICENSE
```

## ライセンス

[MIT](LICENSE)
