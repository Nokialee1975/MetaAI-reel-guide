# 生成AIインスタリール作成ガイド - Vercelデプロイ用

初心者向け・無課金|画像・動画生成から編集まで|生成AIインスタリール作成ガイド(モバイル専用)
MetaAI × Editsで作る「ないけどありそうな夏」

## 含まれているもの
- `standalone-build.html` : 12MBの自己完結型ビルド（そのままVercelにドラッグ＆ドロップでも動きます）
- `src/App.tsx` : Reactソース（Vite用）
- `public/images/` : サムネ24枚（女性12・男性12）衣装反映済み
- Vite + Tailwind構成

## Vercelにデプロイする方法（GitHub経由）

### 1. GitHubにプッシュ
1. GitHubで新規リポジトリ作成（例: ai-reel-guide）
2. このフォルダの全ファイルをコミット＆プッシュ
```bash
git init
git add .
git commit -m "initial"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-reel-guide.git
git push -u origin main
```

### 2. Vercelでインポート
1. https://vercel.com/new にアクセス
2. 作成したGitHubリポジトリをImport
3. Framework Preset: Vite を選択（自動検出されます）
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy

### 3. もっと簡単な方法（ドラッグ＆ドロップ）
- Vercelダッシュボードで `standalone-build.html` を `index.html` にリネームして、そのまま静的サイトとしてデプロイも可能です。

## ローカル開発
```bash
npm install
npm run dev
```

## 注意
- 本人または権利を持つ以外の画像は使用しないでください
- 画像は `public/images` に配置、App.tsxでは `/images/...` で参照
- プロンプト作成ボタンの挙動は仕様通り `preventDefault/stopPropagation` でstateのみ更新

## 構成
- 進捗バー（sticky、紫/緑/グレー）
- アコーディオン（デフォルト全閉じ）
- ①画像を作る：アカウント名、性別トグルでサムネ切替、12択カード、店名The Alobys、衣装自動更新、髪型、象徴アイテム、プロンプト10個生成＆コピーで進捗更新
- ②動画にする：インスタDM強調、JSでリンク組み立て
- ③編集して完成：Edits手順、ランダム秒数ボタン
- ④キャプション：店名タグ切替、ハッシュタグ自動
- ⑤作者フォロー：nokia_lee_, okdr201, okdr203
- ⑥お友達のアカウント：10アカウント＋準備中
