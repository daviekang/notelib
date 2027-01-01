# 容器组件

三个容器都只做布局，没有 props，全部靠插槽往里塞内容。

## NIPageView

整页三段式：头部、主体、底部。

| 插槽 | 位置 | 说明 |
| --- | --- | --- |
| `header` | 顶部 | 页面标题、返回按钮，可不填 |
| `default` | 中间 | 主体内容 |
| `footer` | 底部 | 操作栏，可不填 |

```vue
<NIPageView>
  <template #header>
    <h2>文章管理</h2>
  </template>

  <div>主体内容</div>

  <template #footer>
    <button class="primary-btn">保存</button>
  </template>
</NIPageView>
```

## NIPageList

列表页容器，把筛选区和操作区分开摆。

| 插槽 | 位置 | 说明 |
| --- | --- | --- |
| `filter` | 上方 | 搜索条件区 |
| `operation` | 中间 | 新增、批量删除等按钮 |
| `default` | 下方 | 表格或列表 |

```vue
<NIPageList>
  <template #filter>
    <NIText v-model="keyword" label="关键词" />
  </template>

  <template #operation>
    <button class="primary-btn">新增</button>
  </template>

  <NIScrollList fetchpath="/admin/article/list" v-model:items="list">
    <table>...</table>
  </NIScrollList>
</NIPageList>
```

## NIScrollList

带分页的列表容器，自己发请求、自己管页码、自己显示空状态。

### Props

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `fetchpath` | `string` | 是 | 列表接口地址 |
| `fetchargs` | `object` | 否 | 附加查询参数，会合并进请求体 |
| `items` | `array` | 否 | 配合 `v-model:items` 收数据 |

### 事件

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| `update:items` | `list` | 请求成功后把列表数据抛出来 |

### 请求约定

组件用 `http.post(fetchpath, { page, pagesize, ...fetchargs })` 发请求，后端返回必须是这个形状：

```json
{
  "code": 0,
  "data": {
    "total": 128,
    "list": []
  }
}
```

`code` 不为 `0` 或者请求报错，都会清空列表并显示空状态图。

### 分页行为

- 每页条数默认 20，下拉可选 20 / 50 / 80
- 改每页条数会自动回到第 1 页
- 上一页、下一页到头自动置灰
- 跳页输入非法值（负数、小数、NaN）会自动修正

```vue
<NIScrollList
  fetchpath="/admin/article/list"
  :fetchargs="{ cate_id: cateId }"
  v-model:items="list"
>
  <div v-for="item in list" :key="item.id">{{ item.title }}</div>
</NIScrollList>
```

改 `fetchargs` 里的值会自动重新请求，不用手动调。