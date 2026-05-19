# 向往S7 车友知识库

> 专为向往S7微信群打造的车友使用技巧 & 配件分享小程序

## 📖 功能介绍

- ✅ **分类浏览**：使用技巧 / 配件推荐 分开展示
- ✅ **搜索功能**：支持按关键词搜索内容
- ✅ **标签筛选**：按标签快速找到你需要的内容
- ✅ **评分推荐**：车友评分告诉你什么值得买
- ✅ **响应式设计**：手机/平板/电脑都能完美显示
- ✅ **点击查看详情**：弹窗看完整内容，不用跳转页面

## 🚀 快速部署

### 方法一：部署到 Vercel (推荐，免费)

1. 将这个项目推送到你的 GitHub 仓库
2. 打开 [Vercel](https://vercel.com/)，导入你的仓库
3. 点击 Deploy，等待完成就可以访问了
4. 每次更新内容重新部署就行

### 方法二：部署到 Netlify (免费)

和 Vercel 类似，导入仓库点击部署就行

### 方法三：静态文件托管

1. 本地构建：
```bash
npm run build
```
2. 把 `dist` 目录下的文件上传到你的静态文件托管（比如阿里云OSS、腾讯云COS、七牛云等）

### 方法四：本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:5173 就能看到效果
```

## 📝 如何添加/更新内容

所有内容都在 `src/mock/data.ts` 文件里，你只需要按照格式添加新条目就可以了。

### 数据格式说明

```typescript
{
  id: '唯一ID，比如 11',
  title: '内容标题',
  content: '详细内容，支持换行',
  category: 'skill 代表使用技巧，accessory 代表配件推荐',
  tags: ['标签1', '标签2'],
  author: '贡献者昵称',
  createdAt: '创建日期 YYYY-MM-DD',
  updatedAt: '更新日期 YYYY-MM-DD',
  rating: 推荐评分 1-5星,
  image: '图片URL（可选）',
  link: '购买链接（可选）',
}
```

### 添加新内容示例

```typescript
// 在 mockItems 数组里添加
{
  id: '11',
  title: '放电功能使用技巧',
  content: '1. 外放电前确保电量在20%以上\n2. 露营的时候建议搭配移动插座使用\n3. 长时间放电注意查看车辆剩余电量\n4. 用完记得关闭外放电开关',
  category: 'skill',
  tags: ['放电', '露营', '外放电'],
  author: '露营达人',
  createdAt: '2024-03-01',
  updatedAt: '2024-03-01',
  rating: 5,
}
```

添加完成后，重新构建部署就可以了。

## 👥 如何在微信群使用

1. 部署好之后，得到你的访问链接
2. 把链接分享到微信群，可以放在群公告里固定起来
3. 车友点击链接就能直接在微信浏览器打开使用
4. 推荐把链接生成二维码，方便车友扫码访问

### 建议运营方式

- **车友投稿**：车友把自己的技巧/配件推荐发给管理员
- **定期更新**：管理员每周收集一次新内容，更新到网站上
- **持续积累**：随着内容越来越多，会成为非常有价值的知识库

## 🎨 自定义修改

### 修改主题色

在 `src/index.css` 里修改 `@theme` 部分的颜色值：

```css
@theme {
  --color-primary-50: #f0f9ff;
  --color-primary-500: #0ea5e9;  /* 主色调 */
  --color-primary-600: #0284c7;
  --color-primary-700: #0369a1;
}
```

### 修改标题和描述

在 `src/App.tsx` 里修改 Header 部分的文字。

## 📊 项目结构

```
src/
├── components/
│   ├── FilterBar.tsx    # 搜索筛选栏
│   ├── ItemCard.tsx     # 列表卡片
│   └── ItemModal.tsx    # 详情弹窗
├── mock/
│   └── data.ts          # 内容数据（在这里添加新内容）
├── types/
│   └── index.ts         # TypeScript 类型定义
├── utils/
│   └── cn.ts            # 工具函数
├── App.tsx              # 主应用
├── index.css            # 全局样式
└── main.tsx             # 入口文件
```

## 🛠 技术栈

- React 18 + TypeScript
- Vite 构建工具
- TailwindCSS v4
- Lucide React 图标

## 📄 许可

自由使用，欢迎 fork 修改。

---

向往S7车友群 ❤️
