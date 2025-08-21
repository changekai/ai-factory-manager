# AI智慧廠長 - 數位製造管理系統

Manufacturing World Osaka 2025 | Taiwan Pavilion Demo

## 🚀 快速開始

### 方法一：使用Node.js Express服務器（推薦）

1. 安裝相依套件：
```bash
npm install
```

2. 啟動服務器：
```bash
npm start
```

3. 開啟瀏覽器訪問：
   - 主要介面: http://localhost:8000
   - 3D展示: http://localhost:8000/3d
   - 日文版: http://localhost:8000/japanese
   - 頭像版: http://localhost:8000/avatar

### 方法二：使用Python HTTP服務器

```bash
npm run serve
```

### 在VSCode中運行

1. 開啟專案資料夾
2. 按 `F5` 或前往「執行和偵錯」面板
3. 選擇「啟動AI廠長展示系統」
4. 點擊執行按鈕

## 📁 專案結構

```
ai-factory-manager/
├── ai-factory-manager-interface.html    # 主要管理介面
├── three.html                          # 3D互動展示
├── ai-factory-manager-japanese.html    # 日文版介面
├── ai-factory-manager-with-avatar.html # 帶頭像版本
├── assets/                             # 資源檔案
│   ├── ai-foreman.glb                  # 3D模型（GLB格式）
│   ├── ai-foreman.obj                  # 3D模型（OBJ格式）
│   ├── ai-foreman.mtl                  # 材質檔案
│   └── ai-foreman.jpg                  # 貼圖檔案
├── server.js                           # Express服務器
├── package.json                        # Node.js專案設定
└── .vscode/                            # VSCode設定
    ├── launch.json                     # 偵錯設定
    └── tasks.json                      # 任務設定
```

## 🎯 主要功能

- **智能對話系統** - AI廠長即時對話互動
- **3D模型展示** - Three.js 3D模型互動展示
- **即時監控面板** - 生產數據即時顯示
- **多語言支援** - 繁體中文與日文版本
- **響應式設計** - 支援各種螢幕尺寸

## 🛠️ 技術棧

- **前端**: HTML5, CSS3, JavaScript ES6+
- **3D引擎**: Three.js
- **後端**: Node.js + Express
- **模型格式**: GLB/OBJ

## 📊 展示特色

1. **生產效率分析** - 即時監控OEE指標
2. **設備預測維護** - AI預測設備維護需求
3. **品質管控建議** - 智能品質改善建議
4. **成本優化方案** - 製造成本優化分析

## 🌐 部署說明

此專案適用於展覽現場部署，支援本地執行和遠端存取。

---

**開發單位**: 財團法人資訊工業策進會 (III)  
**展覽**: Manufacturing World Osaka 2025  
**展館**: 5G Taiwan館