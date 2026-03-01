# 七云菜馆智能点餐系统

基于 **uni-app** + **uniCloud** 的微信小程序点餐系统，包含客户端小程序和后台管理系统。

## 项目结构

```
├── wechat menu order mini-program/   # 微信小程序（客户端）
│   ├── pages/
│   │   ├── index/          # 首页（Banner、堂食/外卖入口、扫码入座）
│   │   ├── menu/           # 点餐页（分类菜单、购物车）
│   │   ├── order/          # 订单列表
│   │   └── my/             # 个人中心
│   ├── subPack/
│   │   ├── index/          # 确认订单、支付成功
│   │   └── order/          # 订单详情
│   ├── common/menu.js      # 菜品数据
│   └── uniCloud-aliyun/    # 云函数 & 数据库
│
└── supervior_onboard/               # 后台管理系统（uni-admin）
    ├── pages/table_num/     # 桌号二维码管理（新增/编辑/列表）
    └── uniCloud-aliyun/     # 云函数 & 数据库
```

## 技术栈

- **前端框架**: uni-app (Vue 2)
- **UI 组件库**: uView UI
- **云服务**: uniCloud (阿里云)
- **数据库**: uniCloud 云数据库
- **云存储**: uniCloud 云存储（小程序码图片）

## 功能特性

### 客户端小程序
- 首页 Banner 轮播、堂食/外卖入口
- 扫描桌号小程序码自动入座
- 分类菜单浏览与点餐
- 购物车管理（加减、清空）
- 订单确认（用餐人数/配送时间/留言）
- 订单历史与详情查看

### 后台管理系统
- 桌号管理（增删改查）
- 一键生成桌号小程序码
- 小程序码图片云存储
- 列表页图片预览

## 快速开始

### 前置要求
- [HBuilderX](https://www.dcloud.io/hbuilderx.html)
- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- uniCloud 阿里云服务空间

### 配置

1. **微信小程序 AppID**

   在以下文件中将 `YOUR_WX_APPID` 替换为你的小程序 AppID：
   - `wechat menu order mini-program/manifest.json` → `mp-weixin.appid`
   - `supervior_onboard/manifest.json` → `mp-weixin.appid`

2. **云函数配置**

   在以下文件中配置微信开发者凭证：
   - `wechat menu order mini-program/uniCloud-aliyun/cloudfunctions/table_counts/index.obj.js`
   - `supervior_onboard/uniCloud-aliyun/cloudfunctions/table_counts/index.obj.js`

   将 `YOUR_WX_APPID` 和 `YOUR_WX_SECRET` 替换为实际值，或通过环境变量 `WX_APPID` / `WX_SECRET` 配置。

3. **关联云服务空间**

   在 HBuilderX 中右键 `uniCloud-aliyun` 目录 → 关联云服务空间（两个项目需关联同一空间）。

4. **上传云函数 & Schema**
   - 右键 `cloudfunctions/table_counts` → 上传部署
   - 右键 `database/table_num.schema.json` → 上传 DB Schema

### 运行

- **小程序**: HBuilderX → 运行 → 运行到小程序模拟器 → 微信开发者工具
- **H5 预览**: HBuilderX → 运行 → 运行到浏览器
- **后台管理**: HBuilderX 打开 `supervior_onboard` → 运行到浏览器

## 菜单分类

| 分类 | 菜品数量 | 示例 |
|------|---------|------|
| 特色推荐 | 4 | 宫保鸡丁、水煮鱼、红烧排骨 |
| 川味麻辣风 | 4 | 干煸芸豆、麻婆豆腐、鱼香肉丝 |
| 家常小炒 | 4 | 糖醋里脊、京酱肉丝、回锅肉 |
| 时蔬素菜 | 5 | 酸辣土豆丝、凉拌黄瓜、皮蛋豆腐 |
| 凉菜拼盘 | 3 | 蒜泥白肉、拍黄瓜、凉拌木耳 |
| 汤品主食 | 4 | 米饭、馒头、酸辣汤、疙瘩汤 |
| 饮品 | 3 | 酸梅汤、柠檬蜂蜜水、现磨豆浆 |

## License

MIT
