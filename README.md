# notelib

Vue 3 + TSX 后台管理组件库，配套 VitePress 文档站。

## 目录结构

```text
notelib/                pnpm workspace 根目录
├─ admin-ui/            组件库本体（对外发布的部分）
├─ notelib-test/        本地测试页
└─ docs/                VitePress 文档站
```

## 安装

```bash
pnpm install
```

## 构建组件库

```bash
cd admin-ui
npx vite build
```

产物输出到 `admin-ui/dist/`：

- `components.js` / `utils.js` / `router.js`：三个入口
- `admin-ui.css`：全量样式
- `types/`：类型声明

## 文档站

```bash
pnpm exec vitepress dev docs      # 本地预览
pnpm exec vitepress build docs    # 构建静态站
```

## 使用

### 1. 安装依赖

以下四个包是 peerDependencies，需要宿主项目自行安装：

```bash
pnpm add vue vue-router element-plus axios
```

### 2. 引入样式

```js
import "admin-ui/dist/admin-ui.css";
```

### 3. 三个入口

| 入口 | 内容 |
|---|---|
| `admin-ui/components` | 全部组件 |
| `admin-ui/utils` | HttpRequest / httpRequestInstall / check |
| `admin-ui/router` | addRouteInstall |

### 4. 组件清单

| 分类 | 组件 |
|---|---|
| 页面骨架 | `NIPageView` `NIPageList` `NIScrollList` |
| 表单 | `NIItem` `NIText` `NITextarea` `NISelect` `NIRadio` `NICheckbox` `NISwitch` `NIUpload` |
| 其他 | `NITest` |

### 5. 工具

- `HttpRequest`：axios 封装的单例请求类
- `httpRequestInstall`：挂载到 `app.config.globalProperties`
- `check`：校验规则，内置 `phone` / `require` / `number`

### 6. 路由

```js
import { addRouteInstall } from "admin-ui/router";

addRouteInstall(router);
```

注册 `/:pathMatch(.*)*` 兜底路由，指向内置 404 页，自动带 `meta.hidden = true`。

## License

ISC
