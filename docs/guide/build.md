# 构建与发布

## 构建

在 `admin-ui` 目录下执行：

```bash
npx vite build
```

package.json 里没配 scripts，只能直接调 vite。

## 产物

全部生成在 `admin-ui/dist/`：

```
dist/
├── admin-ui.css       样式（components/utils/router 三个 js 都会引它）
├── components.js      组件
├── utils.js           工具
├── router.js          路由安装
└── types/             d.ts 类型声明
```

三个 js 都是 ESM 格式，对应 package.json 里的 `exports` 字段。

## 样式

`admin-ui.css` 是单独产物，**不会自动注入**，宿主项目必须手动引一次：

```js
import "admin-ui/dist/admin-ui.css"
```

样式源文件是 `components/style/` 下的 less，`reset.css` 也在里面，会一起打进去。

## 依赖处理

`vue`、`vue-router`、`element-plus`、`axios` 都配了 external，不打进产物。它们由宿主项目的 `node_modules` 提供。

好处是包体积小、不会出现两份 Vue 实例。代价是宿主项目必须自己装这四个。

版本对应关系在 `package.json` 的 `peerDependencies` 里，改的时候别漏。

## 本地联调

两个消费项目用 file 协议指过来：

```json
{
  "dependencies": {
    "admin-ui": "file:../../notelib/admin-ui"
  }
}
```

`node_modules/admin-ui` 是指向源码目录的软链（junction），所以：

- 改了源码 → 必须重新 `vite build`
- dist 更新后 → 消费项目要重启 dev server 才认新文件

## 发版

改 `admin-ui/package.json` 的 `version`，在仓库根目录打 tag：

```bash
git tag v1.0.0
git push origin v1.0.0
```

`dist/` 建议进 `.gitignore` 不入库，源码进库就行。只有用 git 地址装包时才需要提交 dist。