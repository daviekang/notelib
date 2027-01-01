# 表单组件

表单组件统一结构：左边 label，右边控件，下面挂错误提示。全部走 `v-model`。

## 通用 props

每个表单组件都有这四项：

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | 看各自 | — | `v-model` 绑的值 |
| `label` | `string` | — | 左侧标签文字 |
| `error` | `string` | — | 有值时控件下方显示红字 |
| `required` | `boolean` | `false` | 标签后加红色星号 |
| `readonly` | `boolean` | `false` | 只读，星号同时隐藏 |

`error` 由你自己管，组件只负责显示，不负责判断。搭配 `check` 用：

```js
const error = ref("")
const save = () => {
  error.value = check(form.name, "require", "名称不能为空")
  if (error.value) return
  // 提交
}
```

## NIText

单行输入框。

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | `text` | 原生 input 的 type，可写 `password`、`number` 等 |

```vue
<NIText v-model="form.name" label="名称" required :error="nameError" />
```

占位文字**固定是"请输入"**，组件里写死了，外部传 `placeholder` 会被覆盖掉，改不了。

## NITextarea

多行文本。

没有专属 props，`rows`、`placeholder` 这些原生属性直接写上去就生效。

```vue
<NITextarea v-model="form.desc" label="简介" :rows="5" />
```

## NISelect

下拉选择。

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `array` | `[]` | 选项数组 |
| `labelKey` | `string` | `label` | 显示文字的字段名 |
| `valueKey` | `string` | `value` | 值的字段名 |

后端返回的字段不叫 `label`/`value` 时，用这两个改：

```vue
<!-- [{ id: 1, name: "科技" }] -->
<NISelect
  v-model="form.cateId"
  label="分类"
  :options="cateList"
  label-key="name"
  value-key="id"
/>
```

## NIRadio

单选框组。选项格式固定是 `{ label, value }`，不支持改字段名。

```vue
<NIRadio v-model="form.status" label="状态" :options="[
  { label: '启用', value: 1 },
  { label: '停用', value: 0 }
]" />
```

## NICheckbox

多选框组。`modelValue` 必须是**数组**，选项格式同上。

```vue
<NICheckbox v-model="form.tags" label="标签" :options="[
  { label: '热门', value: 'hot' },
  { label: '推荐', value: 'rec' }
]" />
```

勾选逻辑是往数组里 push，取消是 splice 掉，注意绑的数组别是只读的。

## NISwitch

开关。只有一个 prop：`modelValue`，类型 `boolean`。

没有 label，要标签就套 `NIItem`：

```vue
<NIItem label="是否上架">
  <NISwitch v-model="form.online" />
</NIItem>
```

## NIItem

万能容器，把 label 和任意内容摆成一行。自己写控件时用它对齐。

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | — | 左侧标签 |
| `required` | `boolean` | `false` | 显示星号 |
| `readonly` | `boolean` | `false` | 隐藏星号 |

```vue
<NIItem label="自定义">
  <el-date-picker v-model="form.date" />
</NIItem>
```