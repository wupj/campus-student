# 校园助手 App

基于 Taro + React + NutUI + Tailwind CSS 的校园应用项目

## 设计特点

- 采用 NutUI 组件库构建 UI
- 使用 Tailwind CSS 进行样式设计
- 渐变色主题设计（紫色渐变）
- 现代化卡片式布局
- 支持自定义 TabBar

## 主要功能

### 首页
- 顶部渐变搜索栏
- 快捷功能入口（9个网格）
- 标签页导航
- 热门推荐列表

### 宝库
- 宝库入口列表
- 活动日历
- 签到记录
- 队伍管理

### 发布
- 多种发布类型选择
- 最近发布记录

### 消息
- 系统通知
- 活动提醒
- 校园公告

### 我的
- 用户信息展示
- 数据统计
- 功能菜单

## 技术栈

- Taro 4.2.0
- React 18
- NutUI React Taro 2.6.14
- Tailwind CSS 3.4.19
- TypeScript

## 开发命令

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
# 微信小程序
pnpm dev:weapp

# H5
pnpm dev:h5

# 支付宝小程序
pnpm dev:alipay
```

### 构建生产版本
```bash
pnpm build:weapp
pnpm build:h5
pnpm build:alipay
```

## 代码规范

### 格式化
```bash
pnpm format
```

### 代码检查
```bash
pnpm lint
```

## 设计规范

### 颜色主题
- 主色：`#FF6B6B`（红色）
- 渐变色：`#667eea` → `#764ba2`（紫色渐变）
- 背景色：`#f5f5f5`

### 圆角
- 大圆角：32rpx
- 中圆角：24rpx
- 小圆角：16rpx

### 间距
- 基础间距：8rpx
- 常用间距：16rpx、24rpx、32rpx
