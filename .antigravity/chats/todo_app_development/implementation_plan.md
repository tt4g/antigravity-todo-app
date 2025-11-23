# TODOアプリ 実装計画

## ゴール
Vite, React, TypeScript, Tailwind CSS を使用して、モダンで高品質なTODOアプリケーションを開発します。
TODOの追加、編集、削除、およびローカルストレージを使用した永続化機能を実装します。

## 変更内容

### プロジェクト初期化
- Vite プロジェクトの初期化 (React + TypeScript)
- Tailwind CSS のインストールと設定
- Jotai のインストール (`npm install jotai`)
- Biome のインストールと設定 (`npm install --save-dev --save-exact @biomejs/biome`)
    - ESLint/Prettier の無効化または削除
- プロジェクト構成のセットアップ (components, hooks, types, store)

### コアコンポーネント
#### [NEW] src/store/todoStore.ts
- Jotai atoms の定義
- `atomWithStorage` を使用した永続化設定

#### [NEW] src/components/TodoApp.tsx
- メインコンテナコンポーネント
- Jotai atom から TODOリストの状態を取得・更新します

#### [NEW] src/components/TodoItem.tsx
- 個別のTODOアイテムコンポーネント
- 表示、編集モード、削除アクションを処理します

#### [NEW] src/components/TodoInput.tsx
- 新規TODO追加用の入力フィールド

### データ永続化
- Jotai の `atomWithStorage` を使用して `localStorage` との状態同期を行います

## 検証計画

### 自動テスト
- ビルド検証: `npm run build`
- Lint/Format検証: `npx biome check .`

### 手動検証
- 起動確認: `npm run dev`
- Tailwindのスタイル適用確認
- ブラウザでのTODO追加、編集、削除の動作確認
- ページリロードによる永続化の確認 (Jotai atomWithStorage)
