# 请求封装 HttpRequest

把 axios 包了一层，管住三件事：重复请求、401 跳登录、统一错误提示。

## 注册

```js
import { httpRequestInstall } from "admin-ui/utils"

httpRequestInstall(app, {
  baseUrl: "http://zb-api.test",
  uploadPath: "/admin/upload/image",
  loginPath: "/login"
})
```

注册后往 app 注入三个值，组件里 `inject` 就能拿到：

| 注入 key | 值 |
| --- | --- |
| `http` | `HttpRequest` 实例 |
| `BASE_URL` | `options.baseUrl` |
| `UPLOAD_PATH` | `options.uploadPath` |

## 配置项

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `baseUrl` | `string` | 接口根地址 |
| `uploadPath` | `string` | 上传接口路径，拼在 `baseUrl` 后面 |
| `loginPath` | `string` | 登录页 hash 路径，401 时跳这里 |

固定配置：`withCredentials: true`（带 cookie）、`timeout: 15000`（15 秒超时）。

## 跨域注意

`withCredentials: true` 是**写死的**，改不了，所以请求一定会带 cookie。这带来一条硬约束：

后端 CORS 响应头**不能用 `*`**，必须返回具体来源，并且要允许凭证。

```http
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Credentials: true
```

写成 `*` 浏览器会直接拦掉，报这个错：

> The value of the 'Access-Control-Allow-Origin' header in the response must not be the wildcard '*' when the request's credentials mode is 'include'.

另外 `POST` 发 JSON 会先发一次 `OPTIONS` 预检，后端得放行 `OPTIONS` 方法并允许 `Content-Type` 头，否则真实请求根本发不出去。

### 什么时候会遇到

只在**前后端不同源**时才有，也就是本地开发阶段（前端跑 5173，接口在 `xxx.test`）。

生产环境如果是 Nginx 同域反代（前端和接口都是 `know.sdzxtc.com`），压根不存在跨域，这一节可以忽略。

### 不想动后端就配代理

vite 里把接口转成同源，跨域问题直接消失：

```js
// vite.config.js
server: {
  proxy: {
    "/admin": {
      target: "http://zb-knowledge.test",
      changeOrigin: true
    }
  }
}
```

然后把 `baseUrl` 传空字符串，请求就走同源代理。cookie 照样带，同源不受限制。

## 用法

```js
export default {
  inject: ["http"],
  methods: {
    async load() {
      const res = await this.http.get("/admin/article/list", {
        params: { page: 1 }
      })
      this.list = res.data.list
    },

    async save(data) {
      const res = await this.http.post("/admin/article/add", data)
      return res
    }
  }
}
```

两个方法签名：

```ts
get<T>(url: string, config?: AxiosRequestConfig): Promise<T>
post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
```

## 返回值约定

只有 `code === 0` 才会 resolve，其余一律 reject。所以 `await` 之后不用再判 `code`：

```js
try {
  const res = await http.post("/admin/save", data)
  // 走到这说明 code === 0
  console.log(res.data)
} catch (e) {
  // code 非 0、超时、断网、重复请求都会进这里
}
```

## 拦截规则

**请求前**：把 `方法 + url + params + data` 拼成一个 key，key 已存在就取消这次请求，直接 reject `{ success: false, message: "重复发起请求" }`。

这意味着**按钮连点不会发两次**，但也意味着同一个接口同一份参数并发调用时，第二个必然失败。

**响应后**：

| 情况 | 处理 |
| --- | --- |
| `code === 0` | resolve |
| `code === 401` | 跳登录页，reject |
| 其他 code | `ElMessage` 弹错误，reject |
| 返回体没有 `code` 字段 | 弹"服务异常，请稍后重试"，reject |
| HTTP 状态 401 | 跳登录页，reject |

## 401 跳转细节

跳到 `{当前地址}#{loginPath}?redirect={当前hash路径}`。

加了 1 秒防重锁：多个接口同时 401，只跳一次，不会来回刷。

已经在登录页了就不再跳，避免死循环。

## 单独用类

不想走注入，也可以自己 new：

```js
import { HttpRequest } from "admin-ui/utils"

const http = new HttpRequest({
  baseUrl: "http://zb-api.test",
  uploadPath: "/admin/upload/image",
  loginPath: "/login"
})
```

`admin-ui/utils` 一共导出三个：`HttpRequest`、`httpRequestInstall`、`check`。