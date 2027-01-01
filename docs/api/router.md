# 路由 addRouteInstall

把通用路由一次性装到路由器上。目前只装 404，以后有别的通用路由也往这里加。

## 用法

```js
import { createRouter, createWebHashHistory } from "vue-router"
import { addRouteInstall } from "admin-ui/router"

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: Home }
  ]
})

addRouteInstall(router)

export default router
```

必须在 `createRouter` 之后调用，因为内部用的是 `router.addRoute()`。

## 装了什么

```ts
router.addRoute({
  path: "/:pathMatch(.*)*",
  component: NI404,
  meta: { hidden: true }
})
```

- 路径 `/:pathMatch(.*)*` 是 catch-all，匹配所有没命中的地址
- `meta.hidden = true` 给菜单生成用，避免 404 出现在侧边栏菜单里

## 注意

**项目里别自己再写 catch-all**。vue-router 后加的会覆盖前面的，两边都写容易互相顶掉，导致页面直接白屏。统一走 `addRouteInstall` 就不会冲突。

404 页面样式已经用 px 写死（不依赖 `html` 的 `font-size`），空状态图也内联进构建产物了，不额外依赖图片文件。

## 顺序

`addRouteInstall` 放最后，等业务路由都注册完再加 catch-all，逻辑上更清楚。虽然 catch-all 排在哪都能兜住，但放在最后不容易看错。