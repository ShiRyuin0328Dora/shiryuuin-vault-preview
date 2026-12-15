# 模擬召喚札モジュール単体検証
2026-12-15
対象 blob: ec6aed488ece1ccea56a1d2f55c2295a85817dd3
取得したJSのexport宣言を除去し、JavaScript実行環境でtransitionを実行。固定抽選関数を注入。
9/9正常: stored→ready、ready→stored、ready→redeemed、再使用時の抽選回数不変、元配列の状態保持、不正遷移拒否、不正宝石拒否、未知ID無変更、JSON往復後の宝石保持。
未検証: randomGem実行、ブラウザ統合、永続ストレージ、並行操作、実機、Firebase。本番変更なし。
