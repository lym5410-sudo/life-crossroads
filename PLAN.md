# 《人生十字路》開發計畫（PLAN.md）

## 專案定位
- 名稱：人生十字路（Life Crossroads）
- 類型：台灣在地寫實戲劇化 × 清新日系視覺小說（Visual Novel）
- 技術棧：Vite + React + TypeScript（純靜態輸出，支援 GitHub Pages）

## 任務清單
- [x] **Step 1**：初始化 Vite + React + TypeScript 專案與 `PLAN.md`
- [x] **Step 2**：設計核心型別與引擎（5 大屬性、技能／特質、關鍵物品、4 位夥伴好感度、負面制裁／前科旗標、二周目繼承）
- [x] **Step 3**：撰寫「出生到死亡」完整分支劇本（標準／快刷雙模式、校園偏差、8+9／宮廟／吸毒／偷竊與法律制裁、浪子回頭、10+ 種結局與成就）
- [x] **Step 4**：生成清新日系視覺小說場景背景與角色立繪（放入 `public/art/`）
- [x] **Step 5**：實作日系視覺小說 UI（標題與二周目天賦商店、對話框與打字機效果、角色狀態/技能/夥伴抽屜、結局圖鑑）
- [x] **Step 6**：執行 `npm run build` 與劇本節點／結局可達性自動化驗證（18/18 節點可達、11/11 結局可達）

## 驗收指令
```bash
cd /home/antigravity/life-crossroads && npm run build
```
