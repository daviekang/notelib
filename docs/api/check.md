# 校验 check

一个极简的表单校验函数，够用就行。

## 签名

```ts
check(
  value: string | number | null | undefined,
  exprStr: RuleKey | RuleKey[],
  msg = "验证失败",
  isToast = false
): string
```

返回空字符串表示通过，返回 `msg` 表示不通过。

## 内置规则

目前只有三条：

| 规则名 | 判断逻辑 | 说明 |
| --- | --- | --- |
| `require` | `value != null && value !== ""` | 必填，注意 `0` 算通过 |
| `phone` | `/^1[3-9]\d{9}$/` | 11 位手机号 |
| `number` | `/^\d+(\.\d+)?$/` | 正数，可带小数，不允许负数 |

## 基本用法

```js
import { check } from "admin-ui/utils"

const error = ref("")

const save = () => {
  error.value = check(form.phone, "phone", "手机号格式不对")
  if (error.value) return
  // 通过，继续提交
}
```

配合表单组件的 `error`：

```vue
<NIText v-model="form.phone" label="手机号" :error="phoneError" />
```

## 多规则

传数组，按顺序校验，**碰到第一个不通过就返回**，后面的不再判：

```js
const error = check(form.phone, ["require", "phone"], "手机号不合法")
```

## 弹提示

第四个参数传 `true`，失败时直接弹个错误消息，省得自己写：

```js
check(form.phone, "phone", "手机号格式不对", true)
```

内部用的是 element-plus 的 `ElMessage`，所以宿主项目必须装了 element-plus。

## 局限

就三条规则，写死的，没法定制。需要别的规则自己写正则：

```js
const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "" : "邮箱格式不对"
```