# 快速开始

## 依赖

组件库不打包 `vue`、`vue-router`、`element-plus`、`axios`，宿主项目必须自己装：

| 依赖 | 版本 |
| --- | --- |
| vue | ^3.2.0 |
| vue-router | ^4.3.0 |
| element-plus | ^2.9.1 |
| axios | ^1.7.9 |

## 安装

本地开发用 file 协议直接指过去：

```bash
pnpm add admin-ui@file:../../notelib/admin-ui
```

`admin-ui` 对外暴露三个入口：

| 入口 | 内容 |
| --- | --- |
| `admin-ui/components` | 全部组件 |
| `admin-ui/utils` | `HttpRequest`、`httpRequestInstall`、`check` |
| `admin-ui/router` | `addRouteInstall` |

样式单独引：

```js
import "admin-ui/dist/admin-ui.css"
```

## 注册 http

上传组件、分页列表都靠这个 `http` 实例发请求，必须先注册：

```js
import { createApp } from "vue"
import { httpRequestInstall } from "admin-ui/utils"

const app = createApp(App)

httpRequestInstall(app, {
  baseUrl: "http://zb-api.test",
  uploadPath: "/admin/upload/image",
  loginPath: "/login"
})
```

注册后组件里能拿到三个注入值：

- `http` —— `HttpRequest` 实例
- `BASE_URL` —— 就是 `baseUrl`
- `UPLOAD_PATH` —— 就是 `uploadPath`

## 挂 404 路由

```js
import { createRouter, createWebHashHistory } from "vue-router"
import { addRouteInstall } from "admin-ui/router"

const router = createRouter({
  history: createWebHashHistory(),
  routes: []
})

addRouteInstall(router)
```

## 用组件

组件是命名导出，按需引入：

```vue
<template>
  <NIPageView>
    <NIText v-model="form.name" label="名称" required />
  </NIPageView>
</template>

<script setup>
import { ref } from "vue"
import { NIPageView, NIText } from "admin-ui/components"

const form = ref({ name: "" })
</script>
```

想全局注册也行，自己遍历一遍挂上去：

```js
import * as UI from "admin-ui/components"

Object.entries(UI).forEach(([name, comp]) => {
  app.component(name, comp)
})
```