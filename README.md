# note with chokudai

ページの右上にchokudaiのAAと、ユーザーが自由に設定できるメモを表示するユーザースクリプトです。

## Features

- **chokudai AA**: ページの右上にchokudaiのアスキーアートを表示します。
- **カスタムメモ**: AAのすぐ下に、ユーザーが設定したメモを表示できます。
- **簡単な設定**: chokudaiのアスキーアートをクリックするとメモが変更できます。

## Preview

![Preview](./docs/image/preview.png)

## Installation

1. Tampermonkeyなどのユーザースクリプトマネージャをインストール
2. [このリンク](https://raw.githubusercontent.com/Fe2O3-Tpa/note-with-chokudai/built/note-with-chokudai.user.js)を開く
3. スクリプトをインストール

## Usage

1. chokudaiのアスキーアートをクリックすると設定が表示される
2. 出現した入力欄にメモを入力する
3. submitをクリック

設定したメモは、chokudaiのAAのすぐ下に表示されます。

## Configuration

| 項目 | 説明 |
|---|---|
| メモ | 再読込みしても保存されます |

## Supported Sites

`atcoder.jp/*`にマッチするURLで起動します。

## Development

```bash
git clone https://github.com/Fe2O3-Tpa/note-with-chokudai.git
cd ./note-with-chokudai
npm install
npm run dev
```

## ChangeLog
- 1.2.1: ファイルサイズが大きすぎる問題を解決。
- 1.2.0: Markdown対応。
- 1.1.1: ホバーしたときの見た目を変更。
- 1.1.0: 複数行に渡るメモを保存できるようになった。
- 1.0.0: 公開。

## Credit
- https://github.com/lisonge/vite-plugin-monkey
- https://github.com/vitejs/vite
- https://github.com/cure53/DOMPurify
- https://github.com/markedjs/marked
- https://github.com/UziTech/marked-katex-extension
- TypeScript
- アスキーアート：[AI補助付きAtCoder](https://greasyfork.org/ja/scripts/539951)

## License

MIT
