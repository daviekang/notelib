# NIUpload

图片上传组件，支持选本地文件上传，也支持从素材库挑已有图片。

## Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string[]` | `[]` | 图片完整 URL 数组，`v-model` 绑这个 |
| `label` | `string` | `图片上传` | 左侧标签 |
| `multiple` | `boolean` | `false` | 是否允许多选文件 |
| `accept` | `string` | `""` | 原生 accept，如 `image/*` |
| `maxCount` | `number` | `0` | 最多几张，**0 表示不限** |
| `error` | `string` | `""` | 错误提示文字 |
| `required` | `boolean` | `false` | 显示红色星号 |
| `readonly` | `boolean` | `false` | 只读 |

## 基本用法

```vue
<NIUpload v-model="form.cover" label="封面图" :max-count="1" accept="image/*" />
```

```vue
<NIUpload v-model="form.images" label="详情图" multiple :max-count="9" />
```

## 上传流程

1. 选文件只是记到 input 里，**不会自动上传**
2. 点「上传」按钮才真发请求
3. 请求地址是 `UPLOAD_PATH`，用 `POST`，`FormData` 字段名固定叫 `file`
4. 后端返回 `{ code: 0, data: { url: "/uploads/xxx.jpg" } }`
5. 组件把 `BASE_URL + url` 拼成完整地址，塞进 `modelValue`

所以 `httpRequestInstall` 里的 `uploadPath` 和 `baseUrl` 两个都必须给对，少一个上传就废。

## maxCount 的区别

这个参数行为不对称，注意：

| 值 | 含义 |
| --- | --- |
| `0` | 不限数量，一直往后追加 |
| `1` | **覆盖**。选新的会把旧的替换掉，不是追加 |
| `> 1` | 追加，到上限就不让勾了 |

## 从素材库选择

点「从素材库选择」会弹窗，请求 `/admin/upload/list` 拿素材列表。**这个路径写死在组件里**，后端没这个接口就会一直空列表。

弹窗用的是 element-plus 的 `el-dialog`，组件内部没 import，靠宿主项目全局注册的 element-plus 提供。

素材列表项字段约定：

```ts
{
  name: string
  url: string
  width: number
  height: number
}
```

## 删除

每张图上有个 `x`，点了直接从 `modelValue` 里剔除。只删前端引用，不删服务器文件。