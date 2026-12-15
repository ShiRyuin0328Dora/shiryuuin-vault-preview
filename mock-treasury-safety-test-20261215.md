# 模擬召喚・安全性テスト 2026-12-15

取得した mock-summon.js の transition と mock-hatch-ui.js の read を使用し、模擬 localStorage と抽選関数で保存処理を再現した。実ブラウザではない。

- 正常な召喚: PASS
- 二重使用（逐次）: PASS
- 保存後の再読込: PASS
- 保存失敗: PASS
- 破損 JSON: PASS
- 重複 ID: PASS
- 預け直し済み札の使用拒否: PASS

7/7。Web Locks の実際の同時実行、演出中のページ終了、連打、通信障害、サーバー認証は未検証。本番変更なし。
