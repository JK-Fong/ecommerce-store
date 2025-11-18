# 电商自建站

一个现代化的电商自建站解决方案，包含完整的前端商城和后台管理系统。

## 项目特性

- **前端商城**：现代化的商品展示、购物车、订单管理
- **后台管理**：完整的商品、订单、用户管理系统
- **用户认证**：集成 Manus OAuth 认证系统
- **响应式设计**：完美支持移动端和桌面端
- **数据库**：MySQL/TiDB 数据持久化
- **API**：基于 tRPC 的类型安全 API

## 技术栈

- **前端**：React 19 + Tailwind CSS 4 + TypeScript
- **后端**：Express 4 + tRPC 11 + Node.js
- **数据库**：MySQL/TiDB + Drizzle ORM
- **认证**：Manus OAuth
- **UI 组件**：shadcn/ui

## 项目结构

```
ecommerce-store/
├── client/                 # 前端应用
│   ├── src/
│   │   ├── pages/         # 页面组件
│   │   ├── components/    # 可复用组件
│   │   ├── lib/           # 工具库
│   │   └── App.tsx        # 主应用
│   └── public/            # 静态资源
├── server/                # 后端应用
│   ├── routers.ts         # tRPC 路由
│   ├── db.ts              # 数据库查询
│   └── _core/             # 核心功能
├── drizzle/               # 数据库架构
│   └── schema.ts          # 数据库表定义
└── shared/                # 共享代码
```

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 数据库迁移

```bash
pnpm db:push
```

### 启动开发服务器

```bash
pnpm dev
```

开发服务器将在 `http://localhost:3000` 启动。

## 功能模块

### 前端页面

- **首页**：商品列表展示、搜索功能、用户登录
- **商品详情**：商品信息、价格、库存、加入购物车
- **购物车**：查看购物车商品、订单汇总
- **后台管理**：仅限管理员访问的管理系统

### 后台管理

- **概览**：销售数据、订单统计、用户统计
- **商品管理**：商品列表、添加商品、编辑商品、删除商品
- **订单管理**：订单列表、订单详情、订单状态管理
- **用户管理**：用户列表、用户信息、权限管理

## 数据库表

- `users`：用户表
- `products`：商品表
- `cartItems`：购物车项目表
- `orders`：订单表
- `orderItems`：订单项目表

## API 接口

### 商品相关

- `GET /api/trpc/products.list` - 获取商品列表
- `GET /api/trpc/products.getById` - 获取商品详情

### 购物车相关

- `GET /api/trpc/cart.getCart` - 获取用户购物车

### 订单相关

- `GET /api/trpc/orders.list` - 获取用户订单列表
- `GET /api/trpc/orders.getById` - 获取订单详情
- `GET /api/trpc/orders.getItems` - 获取订单项目

## 环境变量

项目使用以下环境变量（由系统自动注入）：

- `DATABASE_URL` - 数据库连接字符串
- `JWT_SECRET` - JWT 签名密钥
- `VITE_APP_ID` - OAuth 应用 ID
- `OAUTH_SERVER_URL` - OAuth 服务器地址
- `VITE_OAUTH_PORTAL_URL` - OAuth 门户地址

## 开发指南

### 添加新页面

1. 在 `client/src/pages/` 创建新页面组件
2. 在 `client/src/App.tsx` 中添加路由
3. 使用 `trpc` hooks 调用 API

### 添加新 API

1. 在 `server/db.ts` 中添加查询函数
2. 在 `server/routers.ts` 中添加 tRPC 过程
3. 在前端使用 `trpc.*.useQuery/useMutation` 调用

### 修改数据库架构

1. 编辑 `drizzle/schema.ts`
2. 运行 `pnpm db:push` 进行迁移

## 部署

项目可以部署到任何支持 Node.js 的平台：

- Vercel
- Netlify
- AWS
- 自建服务器

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

## 支持

如有问题，请提交 Issue 或联系开发团队。
