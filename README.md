# 海外工程师实战沙盘 · SinoPower Global Engineer Academy (Ch 1–3)

面向理工科大二学生的《海外工程英语》第 1–3 章实景互动教学平台，支持 **GitHub Pages** 一键静态部署。

## 核心功能
- **学生端（学号 + 姓名登录/注册）**：支持白名单准入，自动记录学习轨迹、错题/不会的题目、练习时长与本地存档。
- **教师端（工号 + 姓名多教师独立登录）**：可自由浏览全部学生端内容用于课堂演示，并进入 **👩‍🏫 教师后台** 批量导入学生名单、下载 Excel/CSV 导入模板、查看全班学情/高频错题/练习时长并导出成绩表。
- **交互式全球项目进程地图**：从中国北京出发，完成章节逐站自动点亮沙特吉达 2.6 GW 光伏园区、利雅得 GHEDC、印尼雅加达高铁走廊。
- **英音 (UK) / 美音 (US) 真人级神经语音**：210 条 MP3 高保真配音 + 5 场角色扮演开口跟读剧场。

## 发布到 GitHub Pages（3 步上线）
1. 在 GitHub 新建一个公开仓库（例如 `overseas-engineer-academy`）。
2. 将本项目文件夹（包含 `index.html`、`styles.css`、`app.js`、`auth-analytics.js`、`.nojekyll`、`data/`、`assets/`）上传/推送到仓库 `main` 分支根目录。
3. 打开仓库 **Settings → Pages → Source**，选择 `Deploy from a branch` → `main` → `/ (root)` → 点击 **Save**，约 1 分钟即可获得公开访问网址 `https://<你的GitHub用户名>.github.io/<仓库名>/`。

## 批量导入全班学生名单
- 模板文件位于 [`data/student_roster_template.csv`](data/student_roster_template.csv)（也可以在教师后台一键下载）。
- 若希望所有学生通过 GitHub Pages 访问时自动共享统一白名单，只需将整理好的名单覆盖仓库中的 [`data/roster.csv`](data/roster.csv) 即可。
