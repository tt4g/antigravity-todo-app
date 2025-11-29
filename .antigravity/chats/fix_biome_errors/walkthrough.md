# Biomeエラー修正の確認

## 修正内容
`npx biome check .` 実行時に発生していた "Found an unknown key `organizeImports`" エラーを修正しました。

### 設定ファイルの変更
`biome.json` から、Biome v2.0 で非推奨/削除された `organizeImports` キーを削除しました。

```json
// 修正前
"organizeImports": {
  "enabled": true
},

// 修正後
// (削除)
```

## 検証結果
`npx biome check .` および `npx biome check --write .` を実行し、エラーが解消されることを確認しました。
