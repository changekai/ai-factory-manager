const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

// 啟用 CORS
app.use(cors());

// 設定靜態檔案目錄
app.use(express.static(path.join(__dirname)));

// 設定特殊的 MIME 類型
app.use((req, res, next) => {
  if (req.path.endsWith('.glb')) {
    res.type('model/gltf-binary');
  } else if (req.path.endsWith('.gltf')) {
    res.type('model/gltf+json');
  }
  next();
});

// 路由設定
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ai-factory-manager-interface.html'));
});

app.get('/3d', (req, res) => {
  res.sendFile(path.join(__dirname, 'three.html'));
});

app.get('/japanese', (req, res) => {
  res.sendFile(path.join(__dirname, 'ai-factory-manager-japanese.html'));
});

app.get('/avatar', (req, res) => {
  res.sendFile(path.join(__dirname, 'ai-factory-manager-with-avatar.html'));
});

app.get('/3d-avatar', (req, res) => {
  res.sendFile(path.join(__dirname, 'ai-factory-manager-3d-avatar.html'));
});

app.get('/lighting-control', (req, res) => {
  res.sendFile(path.join(__dirname, '3d-model-ctl.html'));
});

// 確保 assets 資料夾可以被正確訪問
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 AI智慧廠長展示系統啟動成功！`);
  console.log(`🌐 主要介面: http://localhost:${PORT}`);
  console.log(`🎯 3D展示: http://localhost:${PORT}/3d`);
  console.log(`🇯🇵 日文版: http://localhost:${PORT}/japanese`);
  console.log(`👤 頭像版: http://localhost:${PORT}/avatar`);
  console.log(`🤖 3D互動版: http://localhost:${PORT}/3d-avatar`);
  console.log(`💡 燈光控制台: http://localhost:${PORT}/lighting-control`);
  console.log(`📁 Assets: http://localhost:${PORT}/assets/`);
  console.log(`\n按 Ctrl+C 停止服務器`);
});

// 優雅關閉
process.on('SIGINT', () => {
  console.log('\n👋 服務器已關閉');
  process.exit(0);
});