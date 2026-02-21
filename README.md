# Luhn 卡号生成器

基于 Luhn 算法的测试信用卡号生成工具，支持多种卡组织、批量生成、算法可视化。

> 仅供测试和学习使用，生成的卡号并非真实卡号。

## 功能

- **多卡类型** — Visa、Mastercard、American Express、Discover、UnionPay、Diners Club、JCB
- **批量生成** — 一次生成 1-10 张，含卡号、持卡人姓名、有效期、CVV
- **Luhn 校验可视化** — 输入任意卡号，展示逐步计算过程
- **3D 卡片预览** — CSS 实现信用卡外观，悬停 3D 倾斜效果
- **推荐卡头** — 从外部配置文件加载，数据与代码分离（见下方说明）
- **生成历史** — localStorage 持久化，最近 100 条记录
- **API 令牌管理** — 生成 Bearer Token，通过 REST API 调用
- **亮色/暗色主题** — 跟随系统或手动切换

## 技术栈

- Next.js 15 (App Router + Turbopack)
- TypeScript
- Tailwind CSS v4
- next-themes
- lucide-react

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build && npm start
```

访问 http://localhost:3000

## 推荐卡头配置

卡头数据通过 `bins.json` 加载，该文件不包含在仓库中。

1. 复制示例文件：
```bash
cp bins.example.json bins.json
```

2. 按格式添加卡头：
```json
[
  {
    "bin": "400000",
    "cardType": "visa",
    "label": "Visa",
    "issuer": "示例银行",
    "featured": true
  }
]
```

支持的 `cardType`：`visa`、`mastercard`、`amex`、`discover`、`unionpay`、`diners`、`jcb`

不配置 `bins.json` 时推荐卡头区域自动隐藏，不影响其他功能。

## API

```bash
# 生成卡号
curl -X POST http://localhost:3000/api/generate \
  -H "Authorization: Bearer lhn_<your-token>" \
  -H "Content-Type: application/json" \
  -d '{"cardType":"visa","count":3}'
```

响应：
```json
{
  "success": true,
  "cards": [
    {
      "cardNumber": "4567996082511615",
      "cardType": "visa",
      "cardHolder": "Jessica Lopez",
      "expiryMonth": "05",
      "expiryYear": "30",
      "cvv": "134"
    }
  ]
}
```

Token 在页面的「API 令牌管理」面板中生成。

## 部署

```bash
npm install
npm run build

# 使用 pm2 守护进程
pm2 start npm --name "card" -- start
```

Nginx 反代示例：
```nginx
server {
    listen 80;
    server_name your-domain.com;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 许可证

MIT
