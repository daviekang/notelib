import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'notelib 组件库文档',
  description: 'admin-ui 后台管理端组件与工具封装',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/start' },
      { text: '组件', link: '/components/layout' },
      { text: '工具与路由', link: '/api/http' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/start' },
          { text: '构建与发布', link: '/guide/build' }
        ]
      },
      {
        text: '组件',
        items: [
          { text: '容器组件', link: '/components/layout' },
          { text: '表单组件', link: '/components/form' },
          { text: '上传组件', link: '/components/upload' }
        ]
      },
      {
        text: '工具与路由',
        items: [
          { text: '请求封装 HttpRequest', link: '/api/http' },
          { text: '校验 check', link: '/api/check' },
          { text: '路由 addRouteInstall', link: '/api/router' }
        ]
      }
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '菜单'
  }
})