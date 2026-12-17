# Mintwyz.github.io

王宇哲（Yuzhe Wang）的个人学术主页源码，采用极简学术风格与纯静态零构建架构（HTML + CSS + Vanilla JS），支持中英双语切换、浅/深色主题、论文架构图点击放大（Lightbox）及一键复制 BibTeX。

## 首次部署到 GitHub Pages（3 步上线）

1. 在 GitHub（`Mintwyz` 账号下）新建一个**公开（Public）仓库**，仓库名必须精确为：
   `Mintwyz.github.io`
2. 在本目录执行推送：
   ```bash
   git remote add origin https://github.com/Mintwyz/Mintwyz.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. 等待约 30–60 秒，访问 `https://mintwyz.github.io/` 即可生效（如需检查状态，可在仓库 `Settings -> Pages` 中确认 Source 为 `Deploy from a branch` / `main` / `/ (root)`）。

## 日常维护

- **新增论文 / 修改动态 / 调整顺序**：只需编辑 `assets/js/data.js`，无需修改 HTML。
- **更新公开版简历 PDF**：替换 `assets/files/Yuzhe_Wang_CV.pdf` 即可。
- **切换默认语言链接**：对外分享时可用 `https://mintwyz.github.io/?lang=en`（默认英文）或 `https://mintwyz.github.io/?lang=zh`（直达中文）。
- **本地预览**：在本目录运行 `python -m http.server 8000` 后浏览器访问 `http://127.0.0.1:8000`。
