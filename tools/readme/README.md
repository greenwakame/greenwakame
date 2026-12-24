# プロフィールREADMEの画像を作り直す

プロフィールのREADMEは、一枚のページを絵として描き、リンクごとに切り分けて並べたものです。文字も画像の中にあるので、書き換えるときは画像を作り直します。

## 更新履歴を1行足す

1. [`content.js`](content.js) の `history` の先頭に1行足します。`"new": true` にすると「NEW!」が付きます。
2. 次を実行します。`README.md` と `assets/readme/` がまとめて書き換わります。

```bash
python3 tools/readme/build.py
```

先に見た目だけ確かめたいときは、別の場所に書き出せます。

```bash
python3 tools/readme/build.py --out /tmp/readme-preview
```

`README.md` は自動で作られます。直接書き換えると、次に作り直したときに消えます。

## 必要なもの

- macOS（標準で入っている日本語の書体を使います）
- Google Chrome
- Python 3.10以上と Pillow

## ファイル

| ファイル | 中身 |
|---|---|
| `content.js` | 更新履歴、作品、管理人の文章とリンク |
| `page.html` | ページ全体の並びと枠。あいさつ、メニュー、クレジットの文章もここ |
| `parts.html` | 表紙、ボタン、作品のバナー、閲覧者数の絵 |
| `draw.js`、`ai.js` | 絵を描くための部品 |
| `art/` | アイの立ち絵と、背景の写真 |
| `build.py` | 上のファイルから画像と `README.md` を作る |

作品を足すときは、`content.js` の `works` に加えて、`parts.html` に `b-<名前>` のバナーを描きます。あいさつなど `page.html` の文章を変えたときは、`build.py` の中にある読み上げ用の文章も同じように直します。

## 素材

- 人物「アイ」はオリジナルです。画像生成AI（Animagine XL 4.0）で描き、手を加えました。`ai.js` は、同じ人物をコードだけで描いた版です。
- 背景写真（加工して使用）：[Epic Sunset](https://commons.wikimedia.org/wiki/File:Epic_Sunset._(Unsplash).jpg) by Andre Benz（CC0）
