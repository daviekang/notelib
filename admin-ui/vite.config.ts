import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { resolve } from "node:path";
import { fileURLToPath, URL } from "node:url";
import dts from "vite-plugin-dts";

export default defineConfig({
    build: {
        lib: {
            /**
             * 把相对路径转成当前文件所在目录下的绝对路径
             * cjs规范
             * entry: resolve(__dirname, "./components/index.ts")
             * resolve()
             * __dirname:当前文件所在的目录的绝对路径与脚本从哪个目录、用什么方式运行无关
             * esm规范
             * import.meta.url等效于cjs规范的__dirname
             * fileURLToPath等效于cjs规范的path.resolve
             * newURL('要找的文件','参考点')
             * 
             * 多出口
             * 按功能区别分包打包
             */
            entry: {
                components: "./components.ts",
                utils: "./utils.ts",
                router: "./router.ts"
            },
            name: "NoteLibAdminUI",
            fileName: (format, entryName) => `${entryName}.js`,
            formats: ['es'],// 打包后js的模块化规范

        },
        rollupOptions: {
            external: ["vue", "axios", "element-plus", "vue-router"]// 不打包vue源码
        }
    },
    plugins: [
        vue(),
        vueJsx(),
        dts({
            include: ['components', 'utils', "router", 'types', 'components.ts', 'utils.ts', 'router.ts'],
            outDirs: "dist/types"
        })
    ]
});