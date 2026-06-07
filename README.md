# 午饭搭子 Lunch Buddy 网页原型

这是一个可直接部署的静态网页原型，包含：首页偏好选择、系统推荐、地图搜寻、门店卡片、邀约确认、聊天页、午餐人设与评价沉淀。

## 文件结构

```text
lunch-buddy-prototype/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── avatar-girl.png
    ├── avatar-boy.png
    ├── store-chaofa.png
    ├── store-wagas.png
    └── map.png
```

## GitHub Pages 部署

1. 新建 GitHub 仓库。
2. 上传本文件夹内全部文件，不要只上传 zip。
3. 进入仓库 Settings → Pages。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 1-3 分钟，即可获得访问链接。

## Vercel 部署

1. 将本文件夹上传到 GitHub 仓库。
2. 在 Vercel 中选择 `Add New Project`。
3. 导入该 GitHub 仓库。
4. Framework Preset 选择 `Other` 或保持默认。
5. Build Command 留空，Output Directory 留空。
6. 点击 Deploy。
